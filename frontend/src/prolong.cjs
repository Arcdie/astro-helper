const dates = ['2025-04-21T00:00:00.000Z', '2025-07-14T00:00:00.000Z'];
const event = 'BTC +50%';

const arr = [];

const startDate = new Date(dates[0]);
const endDate = new Date(dates[1]);

let targetDate = new Date(startDate);

do {
  arr.push([targetDate.toISOString(), event]);
  targetDate = new Date(targetDate.getTime() + 86400 * 1000);
} while (targetDate < endDate)

arr.push([targetDate.toISOString(), event]);

console.log(JSON.stringify(arr));
