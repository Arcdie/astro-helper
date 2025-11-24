import { useEffect } from 'react';

export const useChangePageTitle = (newTitle: string) => {
  useEffect(() => {
    document.title = newTitle;
  }, []);
};
