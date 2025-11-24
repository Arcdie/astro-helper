import { useEffect, useState } from 'react';

const getValue = <T>(key: string, initialValue: T) => {
  const storage = localStorage.getItem(key);

  if (storage) {
    return JSON.parse(storage);
  }

  return initialValue;
};

export const useLocalStorage = <T>(key: string, initialValue: T) => {
  const [value, setValue] = useState(getValue(key, initialValue));

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [value]);

  return [value, setValue];
};
