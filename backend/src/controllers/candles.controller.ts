import * as fs from 'fs';
import * as path from 'path';
import { Controller, Get, Query } from '@nestjs/common';

import { GetCandlesDto } from './dto/get-candles.dto';

@Controller('/candles')
export class CandlesController {
  @Get('/')
  async getCandles(@Query() dto: GetCandlesDto) {
    const data = JSON.parse(
      fs.readFileSync(
        path.join(__dirname, `../../public/candles/${dto.symbol}.json`),
        'utf-8',
      ),
    );

    return data;
  }
}
