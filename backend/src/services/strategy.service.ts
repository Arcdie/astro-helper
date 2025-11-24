import * as fs from 'fs';
import * as path from 'path';
import { Injectable } from '@nestjs/common';

import { D1ChartService } from './d1-chart.service';
import { PeriodsService } from './self-periods.service';

import { EPlanet } from 'src/interfaces/interfaces/planet.enum';
import { DateLibNew } from 'src/libs/date-lib-new';

// import { candles } from './BTCUSDT';

@Injectable()
export class StrategyService {
  constructor(
    private readonly periodsService: PeriodsService,
    private readonly rashiChartService: D1ChartService,
  ) {
    // this.onModuleInit();
  }

  private latitude = 33.26;
  private longitude = 112.04;

  _onModuleInit() {
    const candlesMapper = this.getCandles();

    const report: {
      date: string;
      score: number;
      planets: [EPlanet, [number, number]][];
    }[] = [];

    const dateNow = new Date();
    const startDate = new Date('2017-08-17T00:00:00Z');
    const endDate = new Date('2017-09-17T00:00:00Z');
    let targetDate = new Date(startDate);

    while (targetDate < endDate) {
      targetDate = new Date(targetDate.getTime() + 60 * 1000);

      const degree = this.getMoonDegree(targetDate);

      if (!degree) {
        console.log(targetDate.toISOString(), 'No degree');
        continue;
      }

      const periods = this.periodsService.calculatePeriods({
        birthDateUTC: startDate,
        moonDegree: degree,
      });

      const innerReport: Map<EPlanet, [number, number]> = new Map();

      Object.values(EPlanet).forEach((planet) => {
        innerReport.set(planet, [0, 0]);
      });

      periods.forEach((mahaPeriod) => {
        mahaPeriod.periods!.forEach((subPeriod) => {
          subPeriod.periods!.forEach((subSubPeriod) => {
            const from = DateLibNew.getStartOfDayUtc(subSubPeriod.from);
            const to = DateLibNew.getStartOfDayUtc(subSubPeriod.to);

            const startCandleClose = candlesMapper.get(from.toISOString());
            const endCandleClose = candlesMapper.get(to.toISOString());

            if (!startCandleClose || !endCandleClose) {
              // console.log(
              //   '!startCandleClose || !endCandleClose',
              //   from,
              //   to,
              //   targetDate,
              // );
              // process.exit(1);
              return;
            }

            const values = innerReport.get(subSubPeriod.planet)!;

            if (endCandleClose > startCandleClose) {
              values[0] += 1;
            } else {
              values[1] += 1;
            }

            innerReport.set(subSubPeriod.planet, values);
          });
        });
      });

      let score = 0;

      Object.values(EPlanet).forEach((planet) => {
        const [wins, loses] = innerReport.get(planet)!;

        if (wins > loses) {
          score += wins - loses;
        } else {
          score += loses - wins;
        }
      });

      report.push({
        date: targetDate.toISOString(),
        score,
        planets: Array.from(innerReport),
      });
    }

    fs.writeFileSync(
      './src/services/report.json',
      JSON.stringify(
        report.sort((a, b) => (a.score < b.score ? 1 : -1)),
        // null,
        // 2,
      ),
    );
  }

  getCandles() {
    // const data: {
    //   opened_at: string;
    //   data: [string, string, string, string];
    // }[] = JSON.parse(
    //   fs.readFileSync(path.join(__dirname, `./BTCUSDT.json`), 'utf-8'),
    // );

    const mapper = new Map<string, number>();

    // candles.forEach((e) => {
    //   mapper.set(e.opened_at, Number(e.data[1]));
    // });

    return mapper;
  }

  getMoonDegree(utcDate: Date) {
    const data = this.rashiChartService.getPlanetSign({
      planet: EPlanet.MOON,
      birthDateUTC: utcDate,
    });

    return data ? data.degree : false;
  }
}
