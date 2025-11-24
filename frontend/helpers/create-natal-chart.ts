import swisseph from 'swisseph';
import { DateTime } from 'luxon';
import moment from 'moment-timezone';
import { fileURLToPath } from 'url';
import path, { dirname } from 'path';

const birthDate = {
  year: 1998,
  month: 3,
  day: 2,
  hour: 14,
  minute: 9,
  lat: 50.4501,
  lon: 30.5234,
};

// const birthDate = {
//   year: 2013,
//   month: 3,
//   day: 6,
//   hour: 17,
//   minute: 33,
//   lat: 50.4501,
//   lon: 30.5234,
// };

// ====================================================================================================================================

swisseph.swe_set_sid_mode(swisseph.SE_SIDM_LAHIRI, 0, 0);
swisseph.swe_set_ephe_path(path.join(dirname(fileURLToPath(import.meta.url)), '../public/ephe'));

const flags = swisseph.SEFLG_SIDEREAL | swisseph.SEFLG_SPEED;
const signs = ['Овен','Телец','Близнецы','Рак','Лев','Дева','Весы','Скорпион','Стрелец','Козерок','Водолей','Рыбы'];
const nakshatras = [
  'Ашвини', 'Бхарани', 'Криттика', 'Рохини', 'Мригашира', 'Ардра', 'Пунарвасу', 'Пушья', 'Ашлеша',
  'Мага', 'Пурва Фалгуни', 'Уттара Фалгуни', 'Хаста', 'Читра', 'Свати', 'Вишакха', 'Анурадха', 'Джьештха',
  'Мула', 'Пурва Ашадха', 'Уттара Ашадха', 'Шравана', 'Дханишта', 'Шатабхиша', 'Пурва Бхадрапада', 'Уттара Бхадрапада', 'Ревати'
];

const planets = [
  ['Солнце', swisseph.SE_SUN],
  ['Луна', swisseph.SE_MOON],
  ['Марс', swisseph.SE_MARS],
  ['Меркурий', swisseph.SE_MERCURY],
  ['Юпитер', swisseph.SE_JUPITER],
  ['Венера', swisseph.SE_VENUS],
  ['Сатурн', swisseph.SE_SATURN],
];

const birthDateUtc = DateTime.fromObject({
  year: birthDate.year,
  month: birthDate.month,
  day: birthDate.day,
  hour: birthDate.hour,
  minute: birthDate.minute
}, { zone: 'Europe/Kyiv' }).toUTC();

console.log(birthDateUtc.toJSDate().toISOString());

const utHour = birthDateUtc.hour + birthDateUtc.minute / 60 + birthDateUtc.second / 3600 + birthDateUtc.millisecond / 3600000;

const jdUt = swisseph.swe_julday(
  birthDateUtc.year,
  birthDateUtc.month,
  birthDateUtc.day,
  utHour,
  swisseph.SE_GREG_CAL
);

const getNakshatra = (decimalDegrees: number) => {
  const nakshatraSize = 360 / 27; // 13.333...°
  const index = Math.floor(decimalDegrees / nakshatraSize);
  const positionInNakshatra = (decimalDegrees % nakshatraSize) / nakshatraSize;
  return nakshatras[index];

  // return {
  //   nakshatra: nakshatras[index],
  //   position: positionInNakshatra // 0-1 (0% - 100%)
  // };
}

const getAtmakaraka = () => {
  let atma = '';
  let maxLongitude = 0;

  planets.forEach((p) => {
    const { longitude } = swisseph.swe_calc_ut(jdUt, p[1] as number, swisseph.SEFLG_SIDEREAL) as any;
    // console.log(p[0], longitude, longitude % 30);

    if (maxLongitude < longitude % 30) {
      maxLongitude = longitude % 30;
      atma = p[0] as string;
    }
  });

  return atma;
  // return { planet: atma, longitude: maxLong };
}

const ascendant = (() => {
  const result: any = swisseph.swe_houses_ex(jdUt, swisseph.SEFLG_SIDEREAL, birthDate.lat, birthDate.lon, 'W');
  console.log(result);
  const asc = result.ascendant;
  const signIndex = Math.floor((asc % 360) / 30);
  const degreeInSign = asc % 30;

  const deg = Math.floor(degreeInSign);
  const min = Math.floor((degreeInSign - deg) * 60);
  const sec = Math.round(((degreeInSign - deg) * 60 - min) * 60);

  console.log('Асцендент:', signs[signIndex], `${deg}°${min}'${sec} (Атмакарака: ${getAtmakaraka()}) (${getNakshatra(asc)})`);
  return signs[signIndex];
})();

planets.forEach((e) => {
  const { longitude, longitudeSpeed } = swisseph.swe_calc_ut(jdUt, e[1] as number, flags) as any;
  const isRetrograde = longitudeSpeed < 0;

  const signIndex = Math.floor(longitude / 30);
  const degreeInSign = longitude % 30;
  const deg = Math.floor(degreeInSign);
  const min = Math.floor((degreeInSign - deg) * 60);
  const sec = Math.round(((degreeInSign - deg) * 60 - min) * 60);

  console.log(`${e[0]}${isRetrograde ? ' (R)' : ''}: ${signs[signIndex]} ${deg}°${min}'${sec}, (${getNakshatra(longitude)})`);
});
