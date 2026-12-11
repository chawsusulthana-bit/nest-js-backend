import {
  IsString,
  IsBoolean,
  IsNotEmpty,
} from 'class-validator';

export class CreateCurrencyDto {
  @IsString()
  @IsNotEmpty()
  currencyCode: string;

  @IsString()
  @IsNotEmpty()
  currencyName: string;

  @IsString()
  @IsNotEmpty()
  currencySymbol: string;

  @IsBoolean()
  isBaseCurrency: boolean;
}
