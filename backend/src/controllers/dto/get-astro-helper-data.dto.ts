import { IsNumber, IsPositive, IsString } from 'class-validator';

export class GetAstoHelperDataDto {
  @IsString()
  name: string;

  @IsString()
  birth_date: string; // DD.MM.YYYY

  @IsString()
  birth_time: string; // HH:mm:ss

  @IsString()
  location: string;

  @IsNumber()
  // @IsPositive()
  latitude: number; // широта

  @IsNumber()
  // @IsPositive()
  longitude: number; // долгота

  @IsString()
  utc: string;
}
