import { MathLib } from '@lot/vendors/dist/libs/math.lib';

export const getPrettyResult = (number: number | string, precision: number) => {
  const result = MathLib.toFixed(number, precision);
  return MathLib.toFixed(result === '-0.0' ? '0' : result, precision);
};
