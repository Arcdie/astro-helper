import { IsString } from 'class-validator';

export class GetCandlesDto {
  @IsString()
  symbol: string;
}
