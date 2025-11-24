export interface GetCandlesDto {
  symbol: string;
}

export type GetCandlesResponse = {
  opened_at: string;
  data: [string, string, string, string];
  volume: string;
}[];
