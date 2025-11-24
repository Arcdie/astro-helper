import { Body, Controller, Get, Post } from '@nestjs/common';

import { isDefined } from 'src/libs/helper.lib';

import { D1ChartService } from 'src/services/d1-chart.service';
import { D9ChartService } from 'src/services/d9-chart.service';
import { PeriodsService } from 'src/services/self-periods.service';
import { AstroHelperService } from 'src/services/astro-helper.service';

import { EPlanet } from 'src/interfaces/interfaces/planet.enum';
import { GetAstoHelperDataDto } from './dto/get-astro-helper-data.dto';

@Controller('/astro-helper')
export class CommonController {
  constructor(
    private readonly d9ChartService: D9ChartService,
    private readonly periodsService: PeriodsService,
    private readonly rashiChartService: D1ChartService,
    private readonly astroHelperService: AstroHelperService,
  ) {}

  @Post('/calculate')
  async getAstroHelperData(@Body() dto: GetAstoHelperDataDto) {
    const moonChart = this.getMoonChartData(dto);
    const utcDate = this.getUTCDate(dto.birth_date, dto.birth_time, dto.utc);
    const moonDegree = moonChart[0].planets.find(
      (p) => p.planet === EPlanet.MOON,
    )!.degree;

    return {
      moon_chart: moonChart,
      d1_chart: this.getRashiChartData(dto),
      d9_chart: this.getNavamshaChartData(dto),
      periods: this.periodsService.calculatePeriods({
        birthDateUTC: utcDate,
        moonDegree,
      }),
    };
  }

  private getNavamshaChartData(dto: GetAstoHelperDataDto) {
    const utcDate = this.getUTCDate(dto.birth_date, dto.birth_time, dto.utc);

    const rashiAscendant = this.rashiChartService.getAscendant({
      birthDateUTC: utcDate,
      latitude: dto.latitude,
      longitude: dto.longitude,
    });

    const d9AscendantSign = this.d9ChartService.getAscendant(rashiAscendant);

    const planetsInSigns = Object.values(EPlanet)
      .map((planet) => {
        const rashiPlanetSign = this.rashiChartService.getPlanetSign({
          planet,
          birthDateUTC: utcDate,
        });

        if (!rashiPlanetSign) {
          return null;
        }

        const d9PlanetSign = this.d9ChartService.getPlanetSign(rashiPlanetSign);

        return {
          planet,
          sign: d9PlanetSign,
        };
      })
      .filter(isDefined);

    const housesSequence = this.rashiChartService.getHouses({
      ascendantSign: d9AscendantSign,
    });

    const aspects = this.rashiChartService.getAspects(planetsInSigns);

    return housesSequence.map((sign) => {
      return {
        sign,
        aspects: aspects.find((e) => e.sign === sign)?.aspects || [],
        planets: planetsInSigns.filter((e) => e.sign === sign) || [],
        ascendant: d9AscendantSign === sign ? d9AscendantSign : undefined,
      };
    });
  }

  private getMoonChartData(dto: GetAstoHelperDataDto) {
    const utcDate = this.getUTCDate(dto.birth_date, dto.birth_time, dto.utc);

    const ascendant = this.rashiChartService.getAscendant({
      birthDateUTC: utcDate,
      latitude: dto.latitude,
      longitude: dto.longitude,
    });

    const planetsInSigns = Object.values(EPlanet)
      .map((planet) => {
        const data = this.rashiChartService.getPlanetSign({
          planet,
          birthDateUTC: utcDate,
        });

        if (!data) {
          return null;
        }

        return {
          planet,
          ...data,
        };
      })
      .filter(isDefined);

    const moonSign = planetsInSigns.find((p) => p.planet === EPlanet.MOON)!;

    const housesSequence = this.rashiChartService.getHouses({
      ascendantSign: moonSign.sign,
    });

    const aspects = this.rashiChartService.getAspects(planetsInSigns);

    return housesSequence.map((sign) => {
      return {
        sign,
        aspects: aspects.find((e) => e.sign === sign)?.aspects || [],
        planets: planetsInSigns.filter((e) => e.sign === sign) || [],
        ascendant: ascendant.sign === sign ? ascendant : undefined,
      };
    });
  }

  private getRashiChartData(dto: GetAstoHelperDataDto) {
    const utcDate = this.getUTCDate(dto.birth_date, dto.birth_time, dto.utc);

    const ascendant = this.rashiChartService.getAscendant({
      birthDateUTC: utcDate,
      latitude: dto.latitude,
      longitude: dto.longitude,
    });

    const atmakaraka = this.rashiChartService.getAtmakaraka({
      birthDateUTC: utcDate,
    });

    const housesSequence = this.rashiChartService.getHouses({
      ascendantSign: ascendant.sign,
    });

    const planetsInSigns = Object.values(EPlanet)
      .map((planet) => {
        const data = this.rashiChartService.getPlanetSign({
          planet,
          birthDateUTC: utcDate,
        });

        if (!data) {
          return null;
        }

        return {
          planet,
          atmakaraka: atmakaraka === planet,
          ...data,
        };
      })
      .filter(isDefined);

    const aspects = this.rashiChartService.getAspects(planetsInSigns);

    return housesSequence.map((sign) => {
      return {
        sign,
        aspects: aspects.find((e) => e.sign === sign)?.aspects || [],
        planets: planetsInSigns.filter((e) => e.sign === sign) || [],
        ascendant: ascendant.sign === sign ? ascendant : undefined,
      };
    });
  }

  private getUTCDate(birthDate: string, birthTime: string, utc: string) {
    const [day, month, year] = birthDate.split('.');
    const [hour, minute, second] = birthTime.split(':');

    return this.astroHelperService.getUTCDate({
      day: Number(day),
      month: Number(month),
      year: Number(year),
      hour: Number(hour),
      minute: Number(minute),
      second: Number(second),
      utc,
    });
  }
}
