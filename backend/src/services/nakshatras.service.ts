import { Injectable } from '@nestjs/common';

import { EPlanet } from 'src/interfaces/interfaces/planet.enum';
import { ENakshatra } from 'src/interfaces/interfaces/nakshatra.enum';

@Injectable()
export class NakshatrasService {
  getNakshatra(data: { degree: number }) {
    const nakshatraSize = 360 / 27; // 13.333...°
    const index = Math.floor(data.degree / nakshatraSize);
    const values = Object.values(ENakshatra);

    return {
      nakshatra: values[index],
      index,
    };
  }

  getNakshatraOwner(nakshatra: ENakshatra) {
    let owner: EPlanet | undefined;

    switch (nakshatra) {
      case ENakshatra.ASHWINI:
      case ENakshatra.MAGHA:
      case ENakshatra.MULA: {
        owner = EPlanet.KETU;
        break;
      }

      case ENakshatra.BHARANI:
      case ENakshatra['PURVA PHALGUNI']:
      case ENakshatra['PURVA ASHADHA']: {
        owner = EPlanet.VENUS;
        break;
      }

      case ENakshatra.KRITTIKA:
      case ENakshatra['UTTARA PHALGUNI']:
      case ENakshatra['UTTARA ASHADHA']: {
        owner = EPlanet.SUN;
        break;
      }

      case ENakshatra.ROHINI:
      case ENakshatra.HASTA:
      case ENakshatra.SHRAVANA: {
        owner = EPlanet.MOON;
        break;
      }

      case ENakshatra.MRIGASHIRA:
      case ENakshatra.CHITRA:
      case ENakshatra.DHANISHTA: {
        owner = EPlanet.MARS;
        break;
      }

      case ENakshatra.ARDRA:
      case ENakshatra.SWATI:
      case ENakshatra.SHATABHISHA: {
        owner = EPlanet.RAHU;
        break;
      }

      case ENakshatra.PUNARVASU:
      case ENakshatra.VISHAKHA:
      case ENakshatra['PURVA BHADRAPADA']: {
        owner = EPlanet.JUPITER;
        break;
      }

      case ENakshatra.PUSHYA:
      case ENakshatra.ANURADHA:
      case ENakshatra['UTTARA BHADRAPADA']: {
        owner = EPlanet.SATURN;
        break;
      }

      case ENakshatra.ASHLESHA:
      case ENakshatra.JYESHTHA:
      case ENakshatra.REVATI: {
        owner = EPlanet.MERCURY;
        break;
      }
    }

    return owner;
  }

  getPlanetReignTermInYears(planet: EPlanet) {
    let term = 0;

    switch (planet) {
      case EPlanet.KETU: {
        term = 7;
        break;
      }

      case EPlanet.VENUS: {
        term = 20;
        break;
      }

      case EPlanet.SUN: {
        term = 6;
        break;
      }

      case EPlanet.MOON: {
        term = 10;
        break;
      }

      case EPlanet.MARS: {
        term = 7;
        break;
      }

      case EPlanet.RAHU: {
        term = 18;
        break;
      }

      case EPlanet.JUPITER: {
        term = 16;
        break;
      }

      case EPlanet.SATURN: {
        term = 19;
        break;
      }

      case EPlanet.MERCURY: {
        term = 17;
        break;
      }

      default: {
        const exhaustiveCheck: never = planet;
        return term;
      }
    }

    return term;
    // return term * 365;
  }
}
