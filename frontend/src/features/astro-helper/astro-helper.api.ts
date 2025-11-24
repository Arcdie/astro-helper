import { requester } from 'src/libs/axios.lib';

import { GetCandlesDto, GetCandlesResponse } from './interfaces/get-candles.dto';
import { GetCommonPeriodsDto, GetCommonPeriodsResponse } from './interfaces/get-common-periods.dto';
import { GetAstroHelperDataDto, GetAstroHelperDataResponse } from './interfaces/get-astro-helper-data.dto';

export const apiGetCandles = async (dto: GetCandlesDto) => {
  const response = await requester.get<GetCandlesResponse>('/api/candles', { params: dto });
  return response.data;
};

export const apiGetCommonPeriods = async (dto: GetCommonPeriodsDto) => {
  const response = await requester.get<GetCommonPeriodsResponse>('/api/common-periods', { params: dto });
  return response.data;
};

export const apiGetAstroHelperData = async (dto: GetAstroHelperDataDto) => {
  const response = await requester.post<GetAstroHelperDataResponse>('/api/astro-helper/calculate', dto);
  return response.data;
};
