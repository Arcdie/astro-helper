export const formatMillionsValue = (value: string | number) => {
  value = parseInt(value.toString(), 10);

  if (Number(value) < 1_000_000) {
    return value.toString();
  }

  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
