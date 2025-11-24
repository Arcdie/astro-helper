type TInputParam = Date | number | string;

export class DateLibNew {
  static getUnixTime(d: TInputParam) {
    const date = DateLibNew.valueToDate(d);
    return Math.floor(date.getTime() / 1000);
  }

  static addHours(d: TInputParam, numberHours: number) {
    const date = DateLibNew.valueToDate(d);
    return new Date(date.getTime() + numberHours * 60 * 60 * 1000);
  }

  static subtractHours(d: TInputParam, numberHours: number) {
    const date = DateLibNew.valueToDate(d);
    return new Date(date.getTime() - numberHours * 60 * 60 * 1000);
  }

  static addDays(d: TInputParam, numberDays: number) {
    const date = DateLibNew.valueToDate(d);
    return new Date(date.getTime() + numberDays * 24 * 60 * 60 * 1000);
  }

  static subtractDays(d: TInputParam, numberDays: number) {
    const date = DateLibNew.valueToDate(d);
    return new Date(date.getTime() - numberDays * 24 * 60 * 60 * 1000);
  }

  static getStartOfWeekUtc(d: TInputParam) {
    const date = DateLibNew.valueToDate(d);

    const utcDay = date.getUTCDay();
    const diff = utcDay === 0 ? -6 : 1 - utcDay;

    return new Date(
      Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate() + diff,
        0,
        0,
        0,
        0,
      ),
    );
  }

  static getEndOfWeekUtc(d: TInputParam) {
    const date = DateLibNew.valueToDate(d);
    const startOfWeek = DateLibNew.getStartOfWeekUtc(date);

    return new Date(
      Date.UTC(
        startOfWeek.getUTCFullYear(),
        startOfWeek.getUTCMonth(),
        startOfWeek.getUTCDate() + 6,
        23,
        59,
        59,
        999,
      ),
    );
  }

  static getPreviousMondayDate(d: TInputParam) {
    const date = DateLibNew.valueToDate(d);

    const day = date.getUTCDay();
    const diff = day === 1 ? 0 : (day + 6) % 7;

    const result = new Date(
      Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate(),
        0,
        0,
        0,
        0,
      ),
    );

    result.setUTCDate(result.getUTCDate() - diff);
    return result;
  }

  static getStartOfMonthUtc(d: TInputParam) {
    const date = DateLibNew.valueToDate(d);

    return new Date(
      Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1, 0, 0, 0, 0),
    );
  }

  static getEndOfMonthUtc(d: TInputParam) {
    const date = DateLibNew.valueToDate(d);

    const nextMonthStart = new Date(
      Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1, 0, 0, 0, 0),
    );

    return new Date(nextMonthStart.getTime() - 1);
  }

  static addMonths(d: TInputParam, numberMonths: number) {
    const date = DateLibNew.valueToDate(d);
    date.setUTCMonth(date.getUTCMonth() + numberMonths);
    return date;
  }

  static subtractMonths(d: TInputParam, numberMonths: number) {
    const date = DateLibNew.valueToDate(d);
    date.setUTCMonth(date.getUTCMonth() - numberMonths);
    return date;
  }

  static getStartOfDayUtc(d: TInputParam) {
    const date = DateLibNew.valueToDate(d);

    return new Date(
      Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate(),
        0,
        0,
        0,
        0,
      ),
    );
  }

  static getEndOfDayUtc(d: TInputParam) {
    const date = DateLibNew.valueToDate(d);

    return new Date(
      Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate(),
        23,
        59,
        59,
        999,
      ),
    );
  }

  static addYears(d: TInputParam, numberYears: number) {
    const date = DateLibNew.valueToDate(d);
    const newDate = new Date(date);
    newDate.setFullYear(newDate.getFullYear() + numberYears);
    return newDate;
  }

  static subtractYears(d: TInputParam, numberYears: number) {
    const date = DateLibNew.valueToDate(d);
    const newDate = new Date(date);
    newDate.setFullYear(newDate.getFullYear() - numberYears);
    return newDate;
  }

  static getStartOfYearUtc(d: TInputParam) {
    const date = DateLibNew.valueToDate(d);
    return new Date(date.getUTCFullYear(), 0, 1, 0, 0, 0, 0);
  }

  static getEndOfYearUtc(d: TInputParam) {
    const date = DateLibNew.valueToDate(d);
    return new Date(date.getUTCFullYear(), 11, 31, 23, 59, 59, 999);
  }

  static valueToDate(d: TInputParam) {
    return typeof d === 'object' ? d : new Date(d);
  }
}
