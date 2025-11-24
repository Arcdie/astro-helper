import { Injectable } from '@nestjs/common';

import { SwissephLib } from '../libs/swisseph.lib';
import { NakshatrasService } from './nakshatras.service';
import { AstroHelperService } from './astro-helper.service';

import { EPlanet } from 'src/interfaces/interfaces/planet.enum';
import { EZodiacSign } from 'src/interfaces/interfaces/zodiac-sign.enum';

@Injectable()
export class D1ChartService {
  constructor(
    private readonly swissephLib: SwissephLib,
    private readonly nakshatrasService: NakshatrasService,
    private readonly astroHelperService: AstroHelperService,
  ) {}

  getPlanetSign(data: { planet: EPlanet; birthDateUTC: Date }) {
    const result = this.swissephLib.calculatePlanetPosition(data);

    if (!result) {
      return false;
    }

    const { longitude, longitudeSpeed } = result;

    const isRetrograde = [EPlanet.RAHU, EPlanet.KETU].includes(data.planet)
      ? true
      : longitudeSpeed < 0;

    const signIndex = Math.floor(longitude / 30);
    const degreeInSign = longitude % 30;
    const values = Object.values(EZodiacSign);

    return {
      retrograde: isRetrograde,
      sign: values[signIndex],
      degree: longitude,
      DMS: this.astroHelperService.decimalToDMS(degreeInSign),
      nakshatra: this.nakshatrasService.getNakshatra({ degree: longitude }).nakshatra,
    };
  }

  getHouses(data: { ascendantSign: EZodiacSign }) {
    const values = Object.values(EZodiacSign);
    const startIndex = values.indexOf(data.ascendantSign)!;
    let index = startIndex;

    const houses = [index];

    while (1) {
      index += 1;

      if (!values[index]) {
        index = 0;
      }

      if (index === startIndex) {
        break;
      }

      houses.push(index);
    }

    return houses.map((i) => values[i]);
  }

  getAscendant(data: {
    birthDateUTC: Date;
    latitude: number; // широта
    longitude: number; // долгота
  }) {
    const ascendantDegree = this.swissephLib.calculateAscendantDegree(data);

    const signIndex = Math.floor((ascendantDegree % 360) / 30);
    const degreeInSign = ascendantDegree % 30;
    const values = Object.values(EZodiacSign);

    return {
      sign: values[signIndex],
      degree: ascendantDegree,
      DMS: this.astroHelperService.decimalToDMS(degreeInSign),
      nakshatra: this.nakshatrasService.getNakshatra({
        degree: ascendantDegree,
      }).nakshatra,
    };
  }

  getAtmakaraka(data: { birthDateUTC: Date }): EPlanet | false {
    let maxLongitude = 0;
    let atma: EPlanet | false = false;

    const values = Object.values(EPlanet);

    values.forEach((planet) => {
      const result = this.swissephLib.calculatePlanetPosition({
        planet,
        birthDateUTC: data.birthDateUTC,
      });

      if (!result) {
        return;
      }

      const { longitude } = result;

      if (maxLongitude < longitude % 30) {
        maxLongitude = longitude % 30;
        atma = planet;
      }
    });

    return atma;
  }

  getAspects(
    planetsInSigns: {
      sign: EZodiacSign;
      planet: EPlanet;
    }[],
  ) {
    const signs = Object.values(EZodiacSign);

    const aspectsInSigns: {
      sign: EZodiacSign;
      aspects: EPlanet[];
    }[] = signs.map((sign) => ({
      sign,
      aspects: [],
    }));

    planetsInSigns.forEach((e) => {
      const houses: number[] = [];
      const signIndex = signs.indexOf(e.sign)!;

      switch (e.planet) {
        case EPlanet.SUN: {
          houses.push(6);
          break;
        }

        case EPlanet.MOON: {
          houses.push(6);
          break;
        }

        case EPlanet.MARS: {
          houses.push(3, 6, 7);
          break;
        }

        case EPlanet.MERCURY: {
          houses.push(6);
          break;
        }

        case EPlanet.JUPITER: {
          houses.push(4, 6, 8);
          break;
        }

        case EPlanet.VENUS: {
          houses.push(6);
          break;
        }

        case EPlanet.SATURN: {
          houses.push(2, 6, 9);
          break;
        }

        case EPlanet.RAHU: {
          // houses.push(4, 6, 8);
          break;
        }

        case EPlanet.KETU: {
          break;
        }

        default:
          const exhaustiveCheck: never = e.planet;
          return undefined;
      }

      houses.forEach((value) => {
        let index = signIndex + value;

        if (index >= signs.length) {
          index = index - signs.length;
        }

        aspectsInSigns[index].aspects.push(e.planet);
      });
    });

    return aspectsInSigns;
  }
}
