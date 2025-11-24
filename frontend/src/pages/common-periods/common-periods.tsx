import moment from 'moment';

import './common-periods.scss';
import { MainLayout } from 'src/layouts';

import { useChangePageTitle } from 'src/hooks/use-change-page-title';

import eventsData from './results/events.json';

import KetuData from './results/Кету.json';
import RahuData from './results/Раху.json';
import MoonData from './results/Луна.json';
import MarsData from './results/Марс.json';
import SunData from './results/Солнце.json';
import VenusData from './results/Венера.json';
import SaturnData from './results/Сатурн.json';
import JupiterData from './results/Юпитер.json';
import MercuryData from './results/Меркурий.json';

const pageTitle = 'Общие периоды';

const zodiacSigns = [
  'Овен', 'Телец', 'Близнецы', 'Рак', 'Лев', 'Дева',
  'Весы', 'Скорпион', 'Стрелец', 'Козерог', 'Водолей', 'Рыбы'
];

const CommonPeriodsPage = () => {
  useChangePageTitle(pageTitle);

  const mapper = new Map<string, string[]>();

  eventsData.forEach((e) => {
    const v = mapper.get(e[0]) || [];
    v.push(e[1]);
    mapper.set(e[0], v);
  });

  return (
    <MainLayout page='common-periods-page'>
      <div className='planets'>
        <div></div>
        <div><span className='Su'>Sun</span></div>
        <div><span className='Mo'>Moon</span></div>
        <div><span className='Ma'>Mars</span></div>
        <div><span className='Me'>Mercury</span></div>
        <div><span className='Ju'>Jupiter</span></div>
        <div><span className='Ve'>Venus</span></div>
        <div><span className='Sa'>Saturn</span></div>
        <div><span className='Ra'>Rahu</span></div>
        <div><span className='Ke'>Ketu</span></div>
      </div>

      <div className="data">
        <div className="dates">
          { VenusData.map((e, i) => <div key={i} title={mapper.get(e[0] as string) && JSON.stringify(mapper.get(e[0] as string))} className={mapper.get(e[0] as string) && 'active'}>{moment(e[0]).format('DD MMM. YY')}</div>) }
        </div>

        <div className='planet Su'>
          {
            SunData.map((e, i) => <div title={zodiacSigns[e[1] as number - 1]} key={i} className={(SunData[i - 1] && SunData[i - 1][1] !== e[1]) ? 'active' : ''}>{e[1]}</div>)
          }
        </div>

        <div className='planet Mo'>
          { MoonData.map((e, i) => <div title={zodiacSigns[e[1] as number - 1]} key={i}>{e[1]}</div>) }
        </div>

        <div className='planet Ma'>
          {
            MarsData.map((e, i) => <div title={zodiacSigns[e[1] as number - 1]} key={i} className={(MarsData[i - 1] && MarsData[i - 1][1] !== e[1]) ? 'active' : ''}>{e[1]}</div>)
          }
        </div>

        <div className='planet Me'>
          {
            MercuryData.map((e, i) => <div title={zodiacSigns[e[1] as number - 1]} key={i} className={(MercuryData[i - 1] && MercuryData[i - 1][1] !== e[1]) ? 'active' : ''}>{e[1]}</div>)
          }
        </div>

        <div className='planet Ju'>
          {
            JupiterData.map((e, i) => <div title={zodiacSigns[e[1] as number - 1]} key={i} className={(JupiterData[i - 1] && JupiterData[i - 1][1] !== e[1]) ? 'active' : ''}>{e[1]}</div>)
          }
        </div>

        <div className='planet Ve'>
          {
            VenusData.map((e, i) => <div title={zodiacSigns[e[1] as number - 1]} key={i} className={(VenusData[i - 1] && VenusData[i - 1][1] !== e[1]) ? 'active' : ''}>{e[1]}</div>)
          }
        </div>

        <div className='planet Sa'>
          {
            SaturnData.map((e, i) => <div title={zodiacSigns[e[1] as number - 1]} key={i} className={(SaturnData[i - 1] && SaturnData[i - 1][1] !== e[1]) ? 'active' : ''}>{e[1]}</div>)
          }
        </div>

        <div className='planet Ra'>
          {
            RahuData.map((e, i) => <div title={zodiacSigns[e[1] as number - 1]} key={i} className={(RahuData[i - 1] && RahuData[i - 1][1] !== e[1]) ? 'active' : ''}>{e[1]}</div>)
          }
        </div>

        <div className='planet Ke'>
          {
            KetuData.map((e, i) => <div title={zodiacSigns[e[1] as number - 1]} key={i} className={(KetuData[i - 1] && KetuData[i - 1][1] !== e[1]) ? 'active' : ''}>{e[1]}</div>)
          }
        </div>
      </div>
    </MainLayout>
  );
};

export default CommonPeriodsPage;
