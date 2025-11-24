import * as fs from 'fs';
import * as path from 'path';
import { Controller, Get } from '@nestjs/common';

@Controller('/common-periods')
export class CommonPeriodsController {
  @Get('/')
  async getCommonPeriods() {
    const data = JSON.parse(
      fs.readFileSync(
        path.join(__dirname, `../../public/common-periods.json`),
        'utf-8',
      ),
    );

    return data;
  }
}
