import * as path from 'path';
import * as swisseph from 'swisseph';
import { Injectable } from '@nestjs/common';

import { EPlanet } from 'src/interfaces/interfaces/planet.enum';

@Injectable()
export class SwissephLib {
  constructor() {
    swisseph.swe_set_sid_mode(swisseph.SE_SIDM_LAHIRI, 0, 0);
    swisseph.swe_set_ephe_path(path.join(__dirname, '../../public/ephe'));
  }

  private getPlanetIndex(planet: EPlanet) {
    switch (planet) {
      case EPlanet.SUN:
        return swisseph.SE_SUN;
      case EPlanet.MOON:
        return swisseph.SE_MOON;
      case EPlanet.MARS:
        return swisseph.SE_MARS;
      case EPlanet.MERCURY:
        return swisseph.SE_MERCURY;
      case EPlanet.JUPITER:
        return swisseph.SE_JUPITER;
      case EPlanet.VENUS:
        return swisseph.SE_VENUS;
      case EPlanet.SATURN:
        return swisseph.SE_SATURN;
      case EPlanet.RAHU:
        return swisseph.SE_TRUE_NODE;
      case EPlanet.KETU:
        return swisseph.SE_TRUE_NODE; // todo

      default: {
        const exhaustiveCheck: never = planet;
        return undefined;
      }
    }
  }

  private calculateJulianDate(date: Date) {
    const yearUtc = date.getUTCFullYear();
    const monthUtc = date.getUTCMonth() + 1; // JS months start at 0
    const dayUtc = date.getUTCDate();

    const hour = date.getUTCHours();
    const minute = date.getUTCMinutes();
    const second = date.getUTCSeconds();
    const ms = date.getUTCMilliseconds();

    const utHour = hour + minute / 60 + second / 3600 + ms / 3600000;

    return swisseph.swe_julday(
      yearUtc,
      monthUtc,
      dayUtc,
      utHour,
      swisseph.SE_GREG_CAL,
    );
  }

  calculateAscendantDegree(data: {
    birthDateUTC: Date;
    latitude: number; // широта
    longitude: number; // долгота
  }) {
    const julianDate = this.calculateJulianDate(data.birthDateUTC);

    const result: any = swisseph.swe_houses_ex(
      julianDate,
      swisseph.SEFLG_SIDEREAL,
      data.latitude,
      data.longitude,
      'W',
    );

    return result.ascendant;
  }

  calculateHouses(data: {
    birthDateUTC: Date;
    latitude: number; // широта
    longitude: number; // долгота
  }): number[] {
    const julianDate = this.calculateJulianDate(data.birthDateUTC);

    const result: any = swisseph.swe_houses_ex(
      julianDate,
      swisseph.SEFLG_SIDEREAL,
      data.latitude,
      data.longitude,
      'W',
    );

    return result.house;
  }

  calculatePlanetPosition(data: { planet: EPlanet; birthDateUTC: Date }) {
    const julianDate = this.calculateJulianDate(data.birthDateUTC);
    const index = this.getPlanetIndex(data.planet);

    if (typeof index === 'undefined') {
      return false;
    }

    let { longitude, longitudeSpeed } = swisseph.swe_calc_ut(
      julianDate,
      index,
      swisseph.SEFLG_SIDEREAL,
    ) as any;

    if (data.planet === EPlanet.KETU) {
      longitude = (longitude + 180) % 360;
    }

    return {
      longitude,
      longitudeSpeed,
    };
  }
}
