import 'reflect-metadata';

import { startHttpService } from '@dispatch/common';

import { ProductsModule } from './products.module';

void startHttpService(ProductsModule, {
  port: process.env.PRODUCTS_PORT ?? '3003',
  docs: {
    title: 'Dispatch Products API',
    description: 'Product ingestion API for Dispatch.',
  },
});
