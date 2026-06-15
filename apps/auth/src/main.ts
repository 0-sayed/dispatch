import 'reflect-metadata';

import { startHttpService } from '@dispatch/common';

import { AuthModule } from './auth.module';

void startHttpService(AuthModule, {
  port: process.env.AUTH_PORT ?? '3001',
  docs: {
    title: 'Dispatch Auth API',
    description: 'Authentication service API for Dispatch.',
  },
});
