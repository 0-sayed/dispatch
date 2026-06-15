import 'reflect-metadata';

import { startHttpService } from '@dispatch/common';

import { JobsModule } from './jobs.module';

void startHttpService(JobsModule, {
  port: process.env.JOBS_PORT ?? '3002',
  docs: {
    title: 'Dispatch Jobs API',
    description: 'Job orchestration API for Dispatch.',
  },
});
