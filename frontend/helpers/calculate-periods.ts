const fs = require('fs');
const path = require('path');
const swisseph = require('swisseph');

swisseph.swe_set_ephe_path(path.join(__dirname, '../public/ephe'));

const zodiacSigns = [
  'Овен', 'Телец', 'Близнецы', 'Рак', 'Лев', 'Дева',
  'Весы', 'Скорпион', 'Стрелец', 'Козерог', 'Водолей', 'Рыбы'
];

const planets = [
  'Солнце',
  'Луна',
  'Марс',
  'Меркурий',
  'Юпитер',
  'Венера',
  'Сатурн',
  'Раху',
  'Кету',
];

const planetsData = [
  swisseph.SE_SUN,
  swisseph.SE_MOON,
  swisseph.SE_MARS,
  swisseph.SE_MERCURY,
  swisseph.SE_JUPITER,
  swisseph.SE_VENUS,
  swisseph.SE_SATURN,
  swisseph.SE_TRUE_NODE,
];

const flags = swisseph.SEFLG_SWIEPH | swisseph.SEFLG_SPEED | swisseph.SEFLG_SIDEREAL;
swisseph.swe_set_sid_mode(swisseph.SE_SIDM_LAHIRI, 0, 0);

const startDate = new Date(1577836800 * 1000); // 01.01.2020
const endDate = new Date(1893456000 * 1000); // 01.01.2030

const data = new Map();

let targetDate = new Date(startDate);

while (targetDate < endDate) {
  const jd = swisseph.swe_julday(
    targetDate.getFullYear(),
    targetDate.getMonth() + 1,
    targetDate.getDate(),
    0,
    swisseph.SE_GREG_CAL,
  );

  planetsData.forEach((planetData, i) => {
    const result = swisseph.swe_calc_ut(jd, planetData, flags);
    const signIndex = Math.floor(result.longitude / 30);

    const values = data.get(i) || [];
    values.push([targetDate.toISOString(), signIndex + 1]);
    // values.push([targetDate.toISOString(), zodiacSigns[signIndex]]);
    data.set(i, values);
  });

  const result = swisseph.swe_calc_ut(jd, planetsData.at(-1), flags);
  const ketuLongitude = (result.longitude + 180) % 360;
  const signIndex = Math.floor(ketuLongitude / 30);

  const values = data.get(planetsData.length) || [];
  values.push([targetDate.toISOString(), signIndex + 1]);
  // values.push([targetDate.toISOString(), zodiacSigns[signIndex]]);
  data.set(planetsData.length, values);

  targetDate = new Date(targetDate.getTime() + 86400 * 1000);
}

data.forEach((v, k) => {
  fs.writeFileSync(
    path.join(__dirname, `./pages/astro/results/${planets[k]}.json`),
    JSON.stringify(v, null, 2)
  );
  // fs.writeFileSync(`./results/${planets[k]}-${moment(startDate).format('YYYY.MM.DD')}-${moment(endDate).format('YYYY.MM.DD')}`, JSON.stringify(v, null, 2));
});

console.log('done');
