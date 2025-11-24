import { DateTime } from 'luxon';
import { JSX, useEffect, useRef, useState } from 'react';

import './trading-helper.scss';

import { useChangePageTitle } from 'src/hooks/use-change-page-title';

import { TradingChartComponent } from './trading-chart';

import { apiGetAstroHelperData, apiGetCommonPeriods } from 'src/features/astro-helper/astro-helper.api';

import { EPlanet } from 'src/interfaces/planet.enum';
import { GetAstroHelperDataResponse } from 'src/features/astro-helper/interfaces/get-astro-helper-data.dto';

const pageTitle = 'Astro Помощник';

const planetAbbreviationMapper = new Map([
  [EPlanet.SUN, 'Su'],
  [EPlanet.MOON, 'Mo'],
  [EPlanet.MARS, 'Ma'],
  [EPlanet.MERCURY, 'Me'],
  [EPlanet.JUPITER, 'Ju'],
  [EPlanet.VENUS, 'Ve'],
  [EPlanet.SATURN, 'Sa'],
  [EPlanet.RAHU, 'Ra'],
  [EPlanet.KETU, 'Ke'],
]);

const getUTCDate = (data: {
    birthDate: string;
    birthTime: string;
    utc: string;
  }) => {
    const [day, month, year] = data.birthDate.split('.');
    const [hour, minute, second] = data.birthTime.split(':');

    return DateTime.fromObject(
      {
        year: Number(year),
        month: Number(month),
        day: Number(day),
        hour: Number(hour),
        minute: Number(minute),
        second: Number(second),
      },
      {
        zone: `UTC${data.utc}`,
      },
    ).toJSDate();
  }

const SLIDER_LENGTH = 300;

const TradingHelperPage = () => {
  useChangePageTitle(pageTitle);

  const [selfPeriods, setSelfPeriods] = useState<{
    date: string;
    planet: EPlanet;
    width: number;
  }[]>([]);

  const [commonPeriods, setCommonPeriods] = useState<{
    date: string;
    planet: EPlanet;
    width: number;
    text: string;
  }[]>([]);

  const [value, setValue] = useState(SLIDER_LENGTH / 2);

  const [userData, _setUserData] = useState<{
    name?: string;
    birthDate?: string; // DD.MM.YYYY
    birthTime?: string; // HH:mm:ss
    location?: string;
    latitude?: number; // широта
    longitude?: number; // долгота
    utc?: string;
  }>({
    // name: 'APPLE',
    // birthDate: '01.04.1976',
    // birthTime: '00:00:00',
    // location: 'Phoenix',
    // latitude: 33.26,
    // longitude: -112.04,
    // utc: '+0',

    name: 'BTC',
    birthDate: '03.01.2009',
    birthTime: '18:04:00',
    location: 'Phoenix',
    latitude: 33.26,
    longitude: -112.04,
    utc: '+0',

    // name: 'BTC',
    // birthDate: '12.09.2017',
    // birthTime: '18:05:00',
    // location: 'Phoenix',
    // latitude: 33.26,
    // longitude: -112.04,
    // utc: '+0',

    // 2017-09-12T18:05:00.000Z
  });

  const birthDateUTC = useRef(
    getUTCDate({
      birthDate: userData.birthDate!,
      birthTime: userData.birthTime!,
      utc: '+0',
    }).getTime()
  );

  const [natalChartsData, setNatalChartsData] = useState<GetAstroHelperDataResponse>({
    d1_chart: [],
    moon_chart: [],
    d9_chart: [],
    periods: [],
  });

  const getAstroHelperData = async (data: {
    birthDate?: string;
    birthTime?: string;
  } = {}) => {
    if (!userData.name || !userData.birthDate || !userData.birthTime || !userData.location || !userData.latitude || !userData.longitude || !userData.utc) {
      return;
    }

    const response = await apiGetAstroHelperData({
      name: userData.name,
      birth_date: data.birthDate || userData.birthDate,
      birth_time: data.birthTime || userData.birthTime,
      location: userData.location,
      latitude: userData.latitude,
      longitude: userData.longitude,
      utc: userData.utc,
    });

    const responseGetPeriods = await apiGetCommonPeriods({});

    setCommonPeriods(responseGetPeriods.map(([date, planet, sign]) => {
      const formatted = date.split('T')[0];

      return {
        date: formatted,
        planet,
        width: 3,
        text: sign,
      };
    }).filter((e) => [EPlanet.JUPITER, EPlanet.SATURN, EPlanet.RAHU].includes(e.planet)));


    setNatalChartsData(response);
  };
  
  const setUserData = (
    key: keyof typeof userData,
    value: number | string,
  ) => {
    _setUserData(prev => ({
      ...prev,
      [key]: value,
    }))
  };

  useEffect(() => {
    getAstroHelperData();
  }, []);

  useEffect(() => {
    const newPeriods: typeof selfPeriods = [];

    natalChartsData.periods.forEach((mahaPeriod) => {
      mahaPeriod.periods!.forEach((subPeriod) => {
        subPeriod.periods!.forEach((subSubPeriod) => {
          // if ([EPlanet.VENUS].includes(subSubPeriod.planet)) {
            const formatted = new Date(subSubPeriod.from).toISOString().split('T')[0];

            newPeriods.push({
              date: formatted,
              planet: subSubPeriod.planet,
              width: 1,
            });
          // }
        });

        // if ([EPlanet.VENUS].includes(subPeriod.planet)) {
          const formatted = new Date(subPeriod.from).toISOString().split('T')[0];

          newPeriods.push({
            date: formatted,
            planet: subPeriod.planet,
            width: 3,
          });
        // }
      });

      if ([EPlanet.VENUS].includes(mahaPeriod.planet)) {
        const formatted = new Date(mahaPeriod.from).toISOString().split('T')[0];

        newPeriods.push({
          date: formatted,
          planet: mahaPeriod.planet,
          width: 5,
        });
      }
    });

    setSelfPeriods(newPeriods);
  }, [natalChartsData]);

  return <div className='trading-helper-page'>
    <div className='slider'>
      <input
        type="range"
        min={0}
        max={SLIDER_LENGTH}
        value={value}
        onChange={(e) => {
          if (!userData.birthDate || !userData.birthTime || !userData.utc) {
            return;
          }

          const utcTime = birthDateUTC.current;
          const newValue =  Number(e.target.value) - (SLIDER_LENGTH / 2);

          const newTime = utcTime + (newValue * (1000 * 60));
          const [birthDate, birthTime] = DateTime.fromMillis(newTime).toUTC().toFormat('dd.MM.yyyy HH:mm:ss').split(' ');

          setUserData('birthDate', birthDate);
          setUserData('birthTime', birthTime);
          setValue(Number(e.target.value));

          getAstroHelperData({
            birthDate,
            birthTime,
          });
        }}
      />
    </div>

    <div className="charts-data">
      <div className="col-1">
        <input
          type="text"
          className="form-control"
          placeholder='Имя'
          value={userData.name}
          onChange={e => setUserData('name', e.target.value)}
        />
      </div>

      <div className="col-2">
        <input
          type="text"
          className="form-control"
          placeholder='День.месяц.год'
          value={userData.birthDate}
          onChange={e => setUserData('birthDate', e.target.value)}
        />
      </div>

      <div className="col-2">
        <input
          type="text"
          className="form-control"
          placeholder='Час:мин:сек'
          value={userData.birthTime}
          onChange={e => setUserData('birthTime', e.target.value)}
        />
      </div>

      <div className="col-2">
        <input
          type="text"
          className="form-control"
          placeholder='Населенный пункт'
          value={userData.location}
          onChange={e => setUserData('location', e.target.value)}
        />
      </div>

      <div className="col-1">
        <input
          type="text"
          className="form-control"
          placeholder='Широта'
          value={userData.latitude}
          onChange={e => setUserData('latitude', e.target.value)}
        />
      </div>

      <div className="col-1">
        <input
          type="text"
          className="form-control"
          placeholder='Долгота'
          value={userData.longitude}
          onChange={e => setUserData('longitude', e.target.value)}
        />
      </div>

      <div className="col-1">
        <input
          type="text"
          className="form-control"
          placeholder='UTC'
          value={userData.utc}
          onChange={e => setUserData('utc', e.target.value)}
        />
      </div>

      <button
        className='btn btn-dark'
        onClick={() => getAstroHelperData()}
      >Рассчитать</button>
    </div>

    <div className="charts-container">
      <TradingChartComponent periods={selfPeriods} />
    </div>

    <div className='charts-description'>
      <div className="self-periods">
        <table className='table'>
          <tbody>
            {
              natalChartsData.periods.map((e1) => {
                const elems: JSX.Element[] = [];

                const abbreviationE1 = planetAbbreviationMapper.get(e1.planet);

                e1.periods!.forEach((e2) => {
                  const abbreviationE2 = planetAbbreviationMapper.get(e2.planet);

                  e2.periods!.forEach((e3) => {
                    const abbreviationE3 = planetAbbreviationMapper.get(e3.planet);
                    const date = DateTime.fromISO(e3.from).setLocale('ru').toFormat('dd LLL yyyy');

                    elems.push( 
                      <tr>
                        <td>
                          <span className={abbreviationE1}>{e1.planet}</span>-
                          <span className={abbreviationE2}>{e2.planet}</span>-
                          <span className={abbreviationE3}>{e3.planet}</span>
                        </td>

                        <td>{date}</td>
                        <td>-</td>
                      </tr>
                    );
                  });
                });

                return elems;
              })
            }
          </tbody>
        </table>
      </div>

      <div className="description">
        <table className='table'>
          <thead>
            <tr>
              <th></th>
              <th>Карака</th>
              <th>Градусы</th>
              <th>Раши</th>
              <th>Навамша</th>
              <th>Накшатра (Пада, Упр)</th>
            </tr>
          </thead>

          <tbody>
            {
              (() => {
                const ascInD1 = natalChartsData.d1_chart.find((e) => e.ascendant);
                const ascInD9 = natalChartsData.d9_chart.find((e) => e.ascendant);

                return <tr>
                  <td>Асцендент</td>
                  <td>-</td>
                  <td>{ascInD1?.ascendant?.DMS}</td>
                  <td>{ascInD1?.sign}</td>
                  <td>{ascInD9?.sign}</td>
                  <td>{ascInD1?.ascendant?.nakshatra}</td>
                </tr>
              })()
            }

            {
              Object.values(EPlanet).map((v) => {
                const planetInD1 = natalChartsData.d1_chart.find((e) => e.planets.some((p) => p.planet === v))?.planets.find((p) => p.planet === v);
                const planetInD9 = natalChartsData.d9_chart.find((e) => e.planets.some((p) => p.planet === v))?.planets.find((p) => p.planet === v);

                return <tr>
                  <td>{v}</td>
                  <td>{planetInD1?.atmakaraka ? 'AK' : '-'}</td>
                  <td>{planetInD1?.DMS}</td>
                  <td>{planetInD1?.sign}</td>
                  <td>{planetInD9?.sign}</td>
                  <td>{planetInD1?.nakshatra}</td>
                </tr>
              })
            }
          </tbody>
        </table>
      </div>
    </div>

    <div className="charts-container">
      <TradingChartComponent periods={commonPeriods} />
    </div>
  </div>
};

export default TradingHelperPage;
