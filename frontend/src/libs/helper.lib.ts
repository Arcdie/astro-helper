import { isEqual } from 'lodash';
import { v4 as uuidv4 } from 'uuid';

export const decimalToDMS = (degree: number) => {
  const deg = Math.floor(degree);
  const min = Math.floor((degree - deg) * 60);
  const sec = Math.round(((degree - deg) * 60 - min) * 60);

  return `${deg}°${min}'${sec}"`;
};

export const DMSToDecimal = (dms: string) => {
  const match = dms.match(/(\d+)°(\d+)'(\d+)"/)!;

  const degrees = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const seconds = parseInt(match[3], 10);

  return degrees + minutes / 60 + seconds / 3600;
};

export const splitDMS = (dms: string) => {
  const match = dms.match(/(\d+)°(\d+)'(\d+)"/)!;

  const degrees = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const seconds = parseInt(match[3], 10);

  return [degrees, minutes, seconds];
};

export const join = (...args: (boolean | undefined | string)[]) => args.filter(e => e).join(' ');

export const sortObjectKeysByAlphabet = <T extends object>(obj: T) => {
  return Object.fromEntries(
    Object.entries(obj).sort((a, b) => (a[0] > b[0] ? 1 : -1)),
  ) as T;
};

export const getPrecision = (price: number | string) => {
  const dividedPrice = price.toString().split('.');
  return !dividedPrice[1] ? 0 : dividedPrice[1].length;
};

export const getObjectDiff = (obj1: any, obj2: any) =>
  Object.keys(obj1).reduce((result, key) => {
    if (!obj2.hasOwnProperty(key)) {
      result.push(key);
    } else if (isEqual(obj1[key], obj2[key])) {
      const resultKeyIndex = result.indexOf(key);
      result.splice(resultKeyIndex, 1);
    }
    return result;
  }, Object.keys(obj2));

export const toFixed = (value: number, precision: number) => {
  if (Number.isInteger(value)) {
    return value;
  }

  const [integer, fraction] = value.toString().split('.');

  if (fraction.length <= precision) {
    return value;
  }

  return parseFloat(`${integer}.${fraction.slice(0, precision)}`);
};

// todo: return value as keyof enum
export const getEnumKeyByValue = <T>(
  value: number | string,
  enumObj: object,
): T => Object.keys(enumObj)[Object.values(enumObj).indexOf(value)] as T;

export const isDefined = <T>(argument: T | null | undefined): argument is T =>
  argument !== null && argument !== undefined;

export const isObjectEmpty = (obj: object) => Object.keys(obj).length === 0;

export const getUniqueArray = <T>(arr: T[]) => [...new Set(arr)];

export const isJsonString = (str: string) => {
  try {
    JSON.parse(str.toString());
  } catch (e: unknown) {
    return false;
  }

  return true;
};

export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const getUniqueId = () => uuidv4();

export const getRandomNumber = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min)) + min;

export const repeatAction = async <T>(
  attemps = 1,
  delayInMs = 0,
  action: (iteration: number) => Promise<T | false>,
) => {
  const arr = [...Array(attemps).keys()];

  for await (const i of arr) {
    const result = await action(i);

    if (result) {
      return result;
    }

    if (delayInMs) {
      await sleep(delayInMs);
    }
  }

  return false;
};

export const getQueue = <T>(arr: T[], limiter: number) => {
  const queues = [];
  const lArr = arr.length;

  let targetIndex = 0;
  const numberIterations = Math.ceil(lArr / limiter);

  for (let i = 0; i < numberIterations; i += 1) {
    const newQueue = [];

    let conditionValue = limiter;

    if (i === numberIterations - 1) {
      conditionValue = lArr - targetIndex;
    }

    for (let j = 0; j < conditionValue; j += 1) {
      newQueue.push(arr[targetIndex]);
      targetIndex += 1;
    }

    queues.push(newQueue);
  }

  return queues;
};

export const formatTimeDifference = (
  currentTimestamp: Date | number,
  prevTimestamp: Date | number,
): string => {
  const currentMs =
    currentTimestamp instanceof Date
      ? currentTimestamp.getTime()
      : currentTimestamp;
  const prevMs =
    prevTimestamp instanceof Date ? prevTimestamp.getTime() : prevTimestamp;

  const difference = currentMs - prevMs;

  const hours = Math.floor(difference / (1000 * 60 * 60))
    .toString()
    .padStart(2, '0');
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
    .toString()
    .padStart(2, '0');
  const seconds = Math.floor((difference % (1000 * 60)) / 1000)
    .toString()
    .padStart(2, '0');

  return `${hours}:${minutes}:${seconds}`;
};

export const getValueFromJSONString = (key: string, jsonStr: string) => {
  const regExp = new RegExp(`"${key}"\\s*:\\s*([^,{}]+)`, 'g');
  const match = regExp.exec(jsonStr);
  return match ? match[1].trim() : null;
};
