import { useEffect } from 'react';

import { useChangePageTitle } from 'src/hooks/use-change-page-title';

import { MainLayout } from 'src/layouts';

import './error-page.scss';

const pageTitle = 'Страница не найдена (404)';

const Code404Page = () => {
  useChangePageTitle(pageTitle);

  return (
    <MainLayout page='error-page'>
      <h1>404</h1>
    </MainLayout>
  );
};

export default Code404Page;
