import moment from 'moment';

type StringOrDate = string | Date;

moment.updateLocale('en', {
  week: {
    dow: 1,
  },
});

export class DateLib {
  static time1mMs = 60 * 1000;
  static time1hMs = 3600 * 1000;
  static time1dMs = 86400 * 1000;

  static addSeconds(date: StringOrDate, numberSeconds: number, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC)
      .add(numberSeconds, 'seconds')
      .toISOString();
  }

  static addMinutes(date: StringOrDate, numberMinutes: number, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC)
      .add(numberMinutes, 'minutes')
      .toISOString();
  }

  static addHours(date: StringOrDate, numberMinutes: number, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC)
      .add(numberMinutes, 'hours')
      .toISOString();
  }

  static getStartOfMinute(date: StringOrDate, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC)
      .startOf('minute')
      .toISOString();
  }

  static getStartOfHour(date: StringOrDate, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC).startOf('hour').toISOString();
  }

  static getStartOfDay(date: StringOrDate, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC).startOf('day').toISOString();
  }

  static getStartOfWeek(date: StringOrDate, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC).startOf('week').toISOString();
  }

  static getStartOfMonth(date: StringOrDate, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC)
      .startOf('month')
      .toISOString();
  }

  static getEndOfHour(date: StringOrDate, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC).endOf('hour').toISOString();
  }

  static getEndOfDay(date: StringOrDate, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC).endOf('day').toISOString();
  }

  static getEndOfWeek(date: StringOrDate, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC).endOf('week').toISOString();
  }

  static getEndOfMonth(date: StringOrDate, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC).endOf('month').toISOString();
  }

  static toFormat(date: StringOrDate, format: string, isUTC = false) {
    return DateLib.getDateByZoneTime(date, isUTC).format(format);
  }

  static getNowUnix() {
    return parseInt((new Date().getTime() / 1000).toString(), 10);
  }

  static getUnix(date: StringOrDate) {
    return moment(date).unix();
  }

  static getMilliseconds(date: StringOrDate) {
    return new Date(date).getTime();
  }

  private static getDateByZoneTime(date: StringOrDate, isUTC: boolean) {
    return isUTC ? moment.utc(date) : moment(date);
  }
}
