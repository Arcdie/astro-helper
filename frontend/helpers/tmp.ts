import swe from 'swisseph';
import { DateTime } from 'luxon';
import moment from 'moment-timezone';
import { fileURLToPath } from 'url';
import path, { dirname } from 'path';

swe.swe_set_ephe_path(path.join(dirname(fileURLToPath(import.meta.url)), '../public/ephe'));

// 2️⃣ Данные рождения
const birth = {
  year: 1998,
  month: 3,
  day: 2,
  hour: 14,
  minute: 9,
  lat: 50.27,
  lon: 30.31,
  tzOffset: +2,
};

// 3️⃣ Переводим локальное время в UTC
const localDT = DateTime.fromObject({
  year: birth.year,
  month: birth.month,
  day: birth.day,
  hour: birth.hour,
  minute: birth.minute,
});

const utcDT = localDT.minus({ hours: birth.tzOffset });
const utHour = utcDT.hour + utcDT.minute / 60 + utcDT.second / 3600;

// 4️⃣ Вычисляем Юлианскую дату
const jdUt = swe.swe_julday(utcDT.year, utcDT.month, utcDT.day, utHour, swe.SE_GREG_CAL);

// 5️⃣ Включаем сидерический зодиак Lahiri
swe.swe_set_sid_mode(swe.SE_SIDM_LAHIRI, 0, 0);

// 6️⃣ Whole Sign Houses для Джйотиш
const houseSystem = 'W';

// 7️⃣ Вычисляем дома и Асцендент
swe.swe_houses(jdUt, birth.lat, birth.lon, houseSystem, (houses: any) => {
  const asc = houses.house[0]; // Асцендент в градусах

  // Переводим градусы в знак и градус внутри знака
  const signIndex = Math.floor((asc % 360) / 30);
  const signs = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
  const degreeInSign = asc % 30;

  console.log('Асцендент (градусы):', asc.toFixed(2));
  console.log('Асцендент (джйотиш):', signs[signIndex], degreeInSign.toFixed(2), '°');
});