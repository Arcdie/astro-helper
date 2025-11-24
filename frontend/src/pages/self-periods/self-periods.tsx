import './self-periods.scss';

import { useChangePageTitle } from 'src/hooks/use-change-page-title';

const pageTitle = 'Личные периоды';

const SelfPeriodsPage = () => {
  useChangePageTitle(pageTitle);

  return <div className='self-periods-page'>
    
  </div>
};

export default SelfPeriodsPage;
