import { Injectable } from '@nestjs/common';

import { DateLibNew } from 'src/libs/date-lib-new';

import { NakshatrasService } from './nakshatras.service';

import { EPlanet } from 'src/interfaces/interfaces/planet.enum';

export interface IPeriod {
  planet: EPlanet;
  from: Date;
  to: Date;
  periods?: IPeriod[];
}

@Injectable()
export class PeriodsService {
  private DAYS_PER_YEAR = 365.2425;

  constructor(private readonly nakshatrasService: NakshatrasService) {}

  calculatePeriods(data: { birthDateUTC: Date; moonDegree: number }) {
    const { index, nakshatra } = this.nakshatrasService.getNakshatra({
      degree: data.moonDegree,
    });

    const nakshatraOwner = this.nakshatrasService.getNakshatraOwner(nakshatra);

    const termInYears =
      this.nakshatrasService.getPlanetReignTermInYears(nakshatraOwner);

    const termInDays = termInYears * this.DAYS_PER_YEAR;

    const nakshatraSize = 360 / 27; // 13.333...°
    const startOfNakshatra = index * nakshatraSize;
    const positionInside = data.moonDegree - startOfNakshatra;
    const leftNakshantraPercent = 1 - positionInside / nakshatraSize;

    // todo: высокосные
    const leftOwnerDays = Math.round(termInDays * leftNakshantraPercent);
    const endDate = DateLibNew.addDays(data.birthDateUTC, leftOwnerDays);
    const startDate = DateLibNew.subtractYears(endDate, termInYears);

    const periods: IPeriod[] = [
      {
        planet: nakshatraOwner,
        from: startDate,
        to: endDate,
        periods: [],
      },
    ];

    const sequence = this.getPlanetsSequence(nakshatraOwner);

    // mahadasha
    for (let i = 1; i < sequence.length; i += 1) {
      const mahaYears = this.nakshatrasService.getPlanetReignTermInYears(
        sequence[i],
      );
      const startDate = periods.at(-1)!.to;
      const endDate = DateLibNew.addYears(startDate, mahaYears);

      periods.push({
        planet: sequence[i],
        from: startDate,
        to: endDate,
        periods: [],
      });
    }

    // antardasha
    periods.forEach((period) => {
      const mahaYears = this.nakshatrasService.getPlanetReignTermInYears(
        period.planet,
      );

      const sequence = this.getPlanetsSequence(period.planet);

      sequence.forEach((planet) => {
        const antardashaDays = Math.round(
          mahaYears *
            this.DAYS_PER_YEAR *
            (this.nakshatrasService.getPlanetReignTermInYears(planet) / 120),
        );

        const startDate = period.periods!.at(-1)?.to || period.from;
        const endDate = DateLibNew.addDays(startDate, antardashaDays);

        period.periods!.push({
          planet,
          from: startDate,
          to: endDate,
          periods: [],
        });
      });
    });

    // sub periods
    periods.forEach((_) => {
      const mahaYears = this.nakshatrasService.getPlanetReignTermInYears(
        _.planet,
      );

      _.periods!.forEach((period) => {
        const antardashaYears =
          (mahaYears *
            this.nakshatrasService.getPlanetReignTermInYears(period.planet)) /
          120;

        const sequence = this.getPlanetsSequence(period.planet);

        sequence.forEach((planet) => {
          const subPeriodsDays = Math.round(
            antardashaYears *
              this.DAYS_PER_YEAR *
              (this.nakshatrasService.getPlanetReignTermInYears(planet) / 120),
          );

          const startDate = period.periods!.at(-1)?.to || period.from;
          const endDate = DateLibNew.addDays(startDate, subPeriodsDays);

          period.periods!.push({
            planet,
            from: startDate,
            to: endDate,
          });
        });
      });
    });

    return periods;
  }

  getPlanetsSequence(currentOwner?: EPlanet) {
    const baseSequence = [
      EPlanet.KETU,
      EPlanet.VENUS,
      EPlanet.SUN,
      EPlanet.MOON,
      EPlanet.MARS,
      EPlanet.RAHU,
      EPlanet.JUPITER,
      EPlanet.SATURN,
      EPlanet.MERCURY,
    ];

    if (!currentOwner) {
      return baseSequence;
    }

    const sequence: EPlanet[] = [currentOwner];
    const index = baseSequence.indexOf(currentOwner);

    for (let i = index, j = 0; j < baseSequence.length - 1; j += 1) {
      i += 1;

      if (i >= baseSequence.length) {
        i = 0;
      }

      sequence.push(baseSequence[i]);
    }

    return sequence;
  }
}
