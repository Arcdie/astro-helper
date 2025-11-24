import { RefObject } from 'react';

export const ifInputValueChanged = <T extends { id?: number }>(ref: RefObject<T[]>) => {
  return (id: number, key: keyof T, newValue: number | string) => {
    const obj = ref.current.find((e) => e.id === id);
    
    if (!obj) {
      return false;
    }

    if (!obj[key]) {
      return true;
    }

    return obj[key] !== newValue;
  };
};
