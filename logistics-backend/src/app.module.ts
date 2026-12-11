import { Module } from '@nestjs/common';
import { CustomersModule } from './customers/customers.module.js';
import { CurrenciesModule } from './currencies/currencies.module.js';

@Module({
  imports: [CustomersModule, CurrenciesModule],
})
export class AppModule {}
