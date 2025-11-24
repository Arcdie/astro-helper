import { EPlanet } from 'src/interfaces/planet.enum';
import { ENakshatra } from 'src/interfaces/nakshatra.enum';
import { EZodiacSign } from 'src/interfaces/zodiac-sign.enum';

interface IPeriod {
  planet: EPlanet;
  from: string;
  to: string;
  periods?: IPeriod[];
}

export interface GetAstroHelperDataDto {
  name: string;
  birth_date: string; // DD.MM.YYYY
  birth_time: string; // HH:mm:ss
  location: string;
  latitude: number; // широта
  longitude: number; // долгота
  utc: string;
}

export type GetAstroHelperDataResponse = {
  moon_chart: {
    sign: EZodiacSign;
    aspects: EPlanet[];

    planets: {
      planet: EPlanet;
      retrograde: boolean
      sign: EZodiacSign;
      DMS: string
      nakshatra: ENakshatra;
    }[];

    ascendant?: {
      sign: EZodiacSign;
      DMS: string
      nakshatra: ENakshatra;
    }
  }[];

  d1_chart: {
    sign: EZodiacSign;
    aspects: EPlanet[];

    planets: {
      planet: EPlanet;
      retrograde: boolean
      atmakaraka: boolean;
      sign: EZodiacSign;
      DMS: string
      nakshatra: ENakshatra;
    }[];

    ascendant?: {
      sign: EZodiacSign;
      DMS: string
      nakshatra: ENakshatra;
    }
  }[];

  d9_chart: {
    sign: EZodiacSign
    aspects: EPlanet[];

    planets: {
      planet: EPlanet;
      sign: EZodiacSign;
    }[];

    ascendant?: EZodiacSign;
  }[];

  periods: IPeriod[];
};
