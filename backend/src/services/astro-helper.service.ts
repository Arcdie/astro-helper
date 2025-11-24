import { DateTime } from 'luxon';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AstroHelperService {
  decimalToDMS(degree: number) {
    const deg = Math.floor(degree);
    const min = Math.floor((degree - deg) * 60);
    const sec = Math.round(((degree - deg) * 60 - min) * 60);

    return `${deg}°${min}'${sec}"`;
  }

  DMSToDecimal(dms: string) {
    const match = dms.match(/(\d+)°(\d+)'(\d+)"/)!;

    const degrees = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);
    const seconds = parseInt(match[3], 10);

    return degrees + minutes / 60 + seconds / 3600;
  }

  getUTCDate(data: {
    day: number;
    month: number;
    year: number;
    hour: number;
    minute: number;
    second: number;
    utc: string;
  }) {
    return DateTime.fromObject(
      {
        year: data.year,
        month: data.month,
        day: data.day,
        hour: data.hour,
        minute: data.minute,
        second: data.second,
      },
      {
        zone: `UTC${data.utc}`,
      },
    ).toJSDate();
  }
}
