import { EPlanet } from 'src/interfaces/planet.enum';
import { EZodiacSign } from 'src/interfaces/zodiac-sign.enum';

export interface GetCommonPeriodsDto {}

export type GetCommonPeriodsResponse = [string, EPlanet, EZodiacSign][];
