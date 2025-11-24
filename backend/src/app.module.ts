import { Module } from '@nestjs/common';
import { ConfigModule as BaseConfigModule } from '@nestjs/config';

import appConfig from './config/app.config';

import { CommonController } from './controllers/common.controller';
import { CandlesController } from './controllers/candles.controller';
import { CommonPeriodsController } from './controllers/common-periods.controller';

import { SwissephLib } from './libs/swisseph.lib';
import { D9ChartService } from './services/d9-chart.service';
import { D1ChartService } from './services/d1-chart.service';
import { StrategyService } from './services/strategy.service';
import { PeriodsService } from './services/self-periods.service';
import { NakshatrasService } from './services/nakshatras.service';
import { AstroHelperService } from './services/astro-helper.service';

const libs = [SwissephLib];

@Module({
  imports: [
    BaseConfigModule.forRoot({
      expandVariables: true,
      load: [appConfig],
    }),
  ],

  providers: [
    D1ChartService,
    D9ChartService,
    PeriodsService,
    NakshatrasService,
    AstroHelperService,
    ...libs,

    StrategyService,
  ],

  controllers: [CommonController, CandlesController, CommonPeriodsController],
})
export class AppModule {}
