import { Injectable } from '@nestjs/common';

import { SwissephLib } from '../libs/swisseph.lib';
import { AstroHelperService } from './astro-helper.service';

import { EZodiacSign } from 'src/interfaces/interfaces/zodiac-sign.enum';

@Injectable()
export class D9ChartService {
  constructor(
    private readonly swissephLib: SwissephLib,
    private readonly astroHelperService: AstroHelperService,
  ) {}

  getAscendant(d1AscendantSign: { sign: EZodiacSign; DMS: string }) {
    const degree = this.astroHelperService.DMSToDecimal(d1AscendantSign.DMS);
    const navamshaNumber = Math.floor(degree / 3.333) + 1;
    const navamshaList = this.getSignList(d1AscendantSign.sign)!;
    return navamshaList[navamshaNumber - 1];
  }

  getPlanetSign(d1PlanetSign: { sign: EZodiacSign; DMS: string }) {
    const degree = this.astroHelperService.DMSToDecimal(d1PlanetSign.DMS);
    const navamshaNumber = Math.floor(degree / 3.333) + 1;
    const navamshaList = this.getSignList(d1PlanetSign.sign)!;
    return navamshaList[navamshaNumber - 1];
  }

  private getSignList(d1PlanetSign: EZodiacSign) {
    let starSign: EZodiacSign | undefined;

    switch (d1PlanetSign) {
      case EZodiacSign.ARIES:
      case EZodiacSign.LEO:
      case EZodiacSign.SAGITTARIUS: {
        starSign = EZodiacSign.ARIES;
        break;
      }

      case EZodiacSign.TAURUS:
      case EZodiacSign.VIRGO:
      case EZodiacSign.CAPRICORN: {
        starSign = EZodiacSign.CAPRICORN;
        break;
      }

      case EZodiacSign.GEMINI:
      case EZodiacSign.LIBRA:
      case EZodiacSign.AQUARIUS: {
        starSign = EZodiacSign.LIBRA;
        break;
      }

      case EZodiacSign.GEMINI:
      case EZodiacSign.LIBRA:
      case EZodiacSign.AQUARIUS: {
        starSign = EZodiacSign.LIBRA;
        break;
      }

      case EZodiacSign.CANCER:
      case EZodiacSign.SCORPIO:
      case EZodiacSign.PISCES: {
        starSign = EZodiacSign.CANCER;
        break;
      }
    }

    if (!starSign) {
      return undefined;
    }

    const values = Object.values(EZodiacSign);
    const startIndex = values.indexOf(starSign)!;
    let index = startIndex;

    const list = [index];

    while (1) {
      index += 1;

      if (!values[index]) {
        index = 0;
      }

      if (index === startIndex) {
        break;
      }

      list.push(index);
    }

    return list.map((i) => values[i]);
  }
}
