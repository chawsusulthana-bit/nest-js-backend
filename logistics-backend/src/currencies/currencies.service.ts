import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { randomUUID } from 'crypto';
import { CreateCurrencyDto } from './dto/create-currency.dto.js';
import { UpdateCurrencyDto } from './dto/update-currency.dto.js';
export interface Currency {
  id: string;
  currencyCode: string;
  currencyName: string;
  currencySymbol: string;
  isBaseCurrency: boolean;
}

@Injectable()
export class CurrenciesService {
  private currencies: Currency[] = [];

  // CREATE
  create(createCurrencyDto: CreateCurrencyDto): Currency {
    const existingCurrency = this.currencies.find(
      (currency) =>
        currency.currencyCode === createCurrencyDto.currencyCode,
    );

    if (existingCurrency) {
      throw new ConflictException('Currency code already exists');
    }

    const newCurrency: Currency = {
      id: randomUUID(),
      ...createCurrencyDto,
    };

    this.currencies.push(newCurrency);

    return newCurrency;
  }

  // READ ALL
  findAll(): Currency[] {
    return this.currencies;
  }

  // READ ONE
  findOne(id: string): Currency {
    const currency = this.currencies.find(
      (currency) => currency.id === id,
    );

    if (!currency) {
      throw new NotFoundException('Currency not found');
    }

    return currency;
  }

  // UPDATE
  update(
    id: string,
    updateCurrencyDto: UpdateCurrencyDto,
  ): Currency {
    const currency = this.findOne(id);

    if (updateCurrencyDto.currencyCode) {
      const duplicate = this.currencies.find(
        (item) =>
          item.currencyCode === updateCurrencyDto.currencyCode &&
          item.id !== id,
      );

      if (duplicate) {
        throw new ConflictException('Currency code already exists');
      }
    }

    Object.assign(currency, updateCurrencyDto);

    return currency;
  }

  // DELETE
  remove(id: string): Currency {
    const index = this.currencies.findIndex(
      (currency) => currency.id === id,
    );

    if (index === -1) {
      throw new NotFoundException('Currency not found');
    }

    const deletedCurrency = this.currencies[index];

    this.currencies.splice(index, 1);

    return deletedCurrency;
  }
}
