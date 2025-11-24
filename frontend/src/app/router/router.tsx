import React from 'react';
import { Routes, Route } from 'react-router-dom';

import { AstroHelperPage } from 'src/pages/astro-helper';
import { SelfPeriodsPage } from 'src/pages/self-periods';
import { CommonPeriodsPage } from 'src/pages/common-periods';
import { TradingHelperPage } from 'src/pages/trading-helper';

// http
import { Code404Page } from 'src/pages/http';


const Router = () => {

  // const pagesMapper = new Map([
  //   ['astro', AstroPage],
  // ]);

  // const StartPageComponent = pagesMapper.get(START_PAGE) as () => React.JSX.Element;

  return (
    <Routes>
      <Route path="/" element={ <AstroHelperPage /> } />
      <Route path="/trading-helper" element={ <TradingHelperPage /> } />
      <Route path="/common-periods" element={ <CommonPeriodsPage /> } />
      <Route path="/self-periods" element={ <SelfPeriodsPage /> } />

      <Route path="*" element={ <Code404Page /> } />
    </Routes>
  );
};

export default Router;