import { useRef, useState } from 'react';
import InputMask from 'react-input-mask';

import './astro-helper.scss';

import { useChangePageTitle } from 'src/hooks/use-change-page-title';

import { apiGetAstroHelperData } from 'src/features/astro-helper/astro-helper.api';
import { GetAstroHelperDataResponse } from 'src/features/astro-helper/interfaces/get-astro-helper-data.dto';
import { EZodiacSign } from 'src/interfaces/zodiac-sign.enum';

const pageTitle = 'Astro Помощник';

const AstroHelperPage = () => {
  useChangePageTitle(pageTitle);

  const [userData, _setUserData] = useState<{
    name?: string;
    birthDate?: string; // DD.MM.YYYY
    birthTime?: string; // HH:mm:ss
    location?: string;
    latitude?: number; // широта
    longitude?: number; // долгота
    utc?: string;
  }>({
    name: 'Валентин',
    birthDate: '02.03.1998',
    birthTime: '14:09:00',
    location: 'Киев',
    latitude: 50.4501,
    longitude: 30.5234,
    utc: '+2',
  });

  const [natalChartsData, setNatalChartsData] = useState<GetAstroHelperDataResponse>({
    d1_chart: {
      sign: EZodiacSign.ARIES,
      planets: [],
      aspects: [],
    },

    moon_chart: {
      sign: EZodiacSign.ARIES,
      planets: [],
      aspects: [],
    },

    d9_chart: {
      sign: EZodiacSign.ARIES,
      planets: [],
      aspects: [],
    },
  });

  const getAstroHelperData = async () => {
    if (!userData.name || !userData.birthDate || !userData.birthTime || !userData.location || !userData.latitude || !userData.longitude || !userData.utc) {
      return;
    }

    const response = await apiGetAstroHelperData({
      name: userData.name,
      birth_date: userData.birthDate,
      birth_time: userData.birthTime,
      location: userData.location,
      latitude: userData.latitude,
      longitude: userData.longitude,
      utc: userData.utc,
    });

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

  return <div className='astro-helper-page'>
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

      {/* <div className="col-2">
        <InputMask
          mask="99.99.9999"
          placeholder="День.месяц.год"
          value={userData.birthDate}
          onChange={e => setUserData('birthDate', e.target.value)}
        >
          {(inputProps) => (
            <input
              {...inputProps}
              type="text"
              className="form-control"
            />
          )}
        </InputMask>
      </div> */}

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

      {/* <div className="col-2">
          <InputMask
          mask="99:99:99"
          placeholder="Час:мин:сек"
          value={userData.birthTime}
          onChange={e => setUserData('birthTime', e.target.value)}
        >
          {(inputProps) => (
            <input
              {...inputProps}
              type="text"
              className="form-control"
            />
          )}
        </InputMask>
      </div> */}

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
      <div className='natal-chart'>
        <div className='house house_1'>
          <div className="data">
            <span className='sign' title='Рак'>4</span>

            <div className="planets">
              <div className="planet As">
                <span>As</span>
                <span className="degree">24°</span>
              </div>
            </div>
          </div>
        </div>

        <div className='house house_2'>
          <div className="data">
            <span className='sign' title='Рак'>4</span>
            <div className="planets"></div>
          </div>
        </div>

        <div className='house house_3'>
          <div className="data">
            <span className='sign' title='Рак'>4</span>

            <div className="planets">
              <div className="planet Su">
                <span>Su</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Sa">
                <span>Sa</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Ju">
                <span>Ju</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Ke">
                <span>Ke</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Me">
                <span>Me</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>
            </div>
          </div>
        </div>

        <div className='house house_4'>
          <div className="data">
            <span className='sign' title='Рак'>4</span>
            <div className="planets"></div>
          </div>
        </div>

        <div className='house house_5'>
          <div className="data">
            <span className='sign' title='Рак'>4</span>

            <div className="planets">
              <div className="planet Su">
                <span>Su</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Sa">
                <span>Sa</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Ju">
                <span>Ju</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Ke">
                <span>Ke</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Me">
                <span>Me</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>
            </div>
          </div>
        </div>

        <div className='house house_6'>
          <div className="data">
            <span className='sign' title='Рак'>4</span>
            <div className="planets"></div>
          </div>
        </div>

        <div className='house house_7'>
          <div className="data">
            <span className='sign' title='Рак'>4</span>
            <div className="planets"></div>
          </div>
        </div>

        <div className='house house_8'>
          <div className="data">
            <span className='sign' title='Рак'>4</span>
            <div className="planets"></div>
          </div>
        </div>

        <div className='house house_9'>
          <div className="data">
            <span className='sign' title='Рак'>4</span>

            <div className="planets">
              <div className="planet Su">
                <span>Su</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Sa">
                <span>Sa</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Ju">
                <span>Ju</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Ke">
                <span>Ke</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Me">
                <span>Me</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>
            </div>
          </div>
        </div>

        <div className='house house_10'>
          <div className="data">
            <span className='sign' title='Рак'>4</span>
            <div className="planets"></div>
          </div>
        </div>

        <div className='house house_11'>
          <div className="data">
            <span className='sign' title='Рак'>4</span>

            <div className="planets">
              <div className="planet Su">
                <span>Su</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Sa">
                <span>Sa</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Ju">
                <span>Ju</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Ke">
                <span>Ke</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>

              <div className="planet Me">
                <span>Me</span>
                <span className="degree">24°</span>
                <span className='retrograde'>R</span>
              </div>
            </div>
          </div>
        </div>

        <div className='house house_12'>
          <div className="data">
            <span className='sign' title='Рак'>4</span>
            <div className="planets"></div>
          </div>
        </div>
      </div>

      <div className='natal-chart'>
      </div>

      <div className='natal-chart'></div>
    </div>

    <div className='charts-description'>
      <table className='table'>
        <thead>
          <tr>
            <th></th>
            <th>Карака</th>
            <th>Градусы</th>
            <th>Раши</th>
            <th>Навамша</th>
            <th>Накшатра (Пада, Упр)</th>
            <th>Отношение</th>
            <th>Дом</th>
            <th>Управитель</th>
            <th>ФБ</th>
            <th>ЕБ</th>
            <th>Шад-бала</th>
            <th>Бинду</th>
            <th>Положение</th>
            <th>С</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Асцендент</td>
            <td>-</td>
            <td>11°17'16'</td>
            <td>Рак</td>
            <td>Весы</td>
            <td>Пушья (3, Sa)</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>29 / 3</td>
            <td>-</td>
            <td>-</td>
          </tr>

          <tr>
            <td>Солнце</td>
            <td>БК</td>
            <td>17°52'41''</td>
            <td>Водолей</td>
            <td>Рыбы</td>
            <td>Сатабхиша (4, Ra)</td>
            <td>Нейтрально</td>
            <td>8</td>
            <td>2-го</td>
            <td>Н</td>
            <td>В</td>
            <td>104%</td>
            <td>23 / 2</td>
            <td>ПН</td>
            <td>-</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
};

export default AstroHelperPage;
