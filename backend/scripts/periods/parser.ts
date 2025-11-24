import * as fs from 'fs';
import * as path from 'path';

import { getEnumKeyByValue } from '../../src/libs/helper.lib';

import { EPlanet } from '../../src/interfaces/interfaces/planet.enum';
import { EZodiacSign } from '../../src/interfaces/interfaces/zodiac-sign.enum';

const VenusData: [string, string][] = JSON.parse(
  fs.readFileSync('./results/Венера.json', 'utf-8'),
);

const KetuData: [string, string][] = JSON.parse(
  fs.readFileSync('./results/Кету.json', 'utf-8'),
);

const MoonData: [string, string][] = JSON.parse(
  fs.readFileSync('./results/Луна.json', 'utf-8'),
);

const MarsData: [string, string][] = JSON.parse(
  fs.readFileSync('./results/Марс.json', 'utf-8'),
);

const MercuryData: [string, string][] = JSON.parse(
  fs.readFileSync('./results/Меркурий.json', 'utf-8'),
);

const RahuData: [string, string][] = JSON.parse(
  fs.readFileSync('./results/Раху.json', 'utf-8'),
);

const SaturnData: [string, string][] = JSON.parse(
  fs.readFileSync('./results/Сатурн.json', 'utf-8'),
);

const SunData: [string, string][] = JSON.parse(
  fs.readFileSync('./results/Солнце.json', 'utf-8'),
);

const JupiterData: [string, string][] = JSON.parse(
  fs.readFileSync('./results/Юпитер.json', 'utf-8'),
);

const newData: [string, string, string][] = [];

let prev: string = VenusData[0][1];
for (let i = 1; i < VenusData.length; i += 1) {
  const current = VenusData[i];

  if (prev !== current[1]) {
    newData.push([current[0], EPlanet.VENUS, current[1]]);
    prev = current[1];
  }
}

prev = KetuData[0][1];
for (let i = 1; i < KetuData.length; i += 1) {
  const current = KetuData[i];

  if (prev !== current[1]) {
    newData.push([current[0], EPlanet.KETU, current[1]]);
    prev = current[1];
  }
}

// prev = MoonData[0][1];
// for (let i = 1; i < MoonData.length; i += 1) {
//   const current = MoonData[i];

//   if (prev !== current[1]) {
//     newData.push([current[0], EPlanet.MOON]);
//     prev = current[1];
//   }
// }

prev = MarsData[0][1];
for (let i = 1; i < MarsData.length; i += 1) {
  const current = MarsData[i];

  if (prev !== current[1]) {
    newData.push([current[0], EPlanet.MARS, current[1]]);
    prev = current[1];
  }
}

prev = MercuryData[0][1];
for (let i = 1; i < MercuryData.length; i += 1) {
  const current = MercuryData[i];

  if (prev !== current[1]) {
    newData.push([current[0], EPlanet.MERCURY, current[1]]);
    prev = current[1];
  }
}

prev = RahuData[0][1];
for (let i = 1; i < RahuData.length; i += 1) {
  const current = RahuData[i];

  if (prev !== current[1]) {
    newData.push([current[0], EPlanet.RAHU, current[1]]);
    prev = current[1];
  }
}

prev = SaturnData[0][1];
for (let i = 1; i < SaturnData.length; i += 1) {
  const current = SaturnData[i];

  if (prev !== current[1]) {
    newData.push([current[0], EPlanet.SATURN, current[1]]);
    prev = current[1];
  }
}

prev = SunData[0][1];
for (let i = 1; i < SunData.length; i += 1) {
  const current = SunData[i];

  if (prev !== current[1]) {
    newData.push([current[0], EPlanet.SUN, current[1]]);
    prev = current[1];
  }
}

prev = JupiterData[0][1];
for (let i = 1; i < JupiterData.length; i += 1) {
  const current = JupiterData[i];

  if (prev !== current[1]) {
    newData.push([current[0], EPlanet.JUPITER, current[1]]);
    prev = current[1];
  }
}

const sorted = newData.sort((a, b) =>
  new Date(a[0]) > new Date(b[0]) ? 1 : -1,
);

fs.writeFileSync('./results/report.json', JSON.stringify(sorted, null, 2));

console.log(sorted);
