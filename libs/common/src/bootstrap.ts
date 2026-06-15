import type { Type } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Logger } from 'nestjs-pino';

import { setupOpenApiDocs } from './openapi';

export interface HttpServiceDocsOptions {
  title: string;
  description: string;
  version?: string;
}

export interface StartHttpServiceOptions {
  port: string;
  docs: HttpServiceDocsOptions;
}

export async function startHttpService(
  moduleRef: Type<unknown>,
  { port, docs }: StartHttpServiceOptions,
): Promise<void> {
  const numericPort = Number(port);
  const app = await NestFactory.create<NestExpressApplication>(moduleRef, {
    bufferLogs: true,
  });

  app.useLogger(app.get(Logger));
  app.enableShutdownHooks();
  setupOpenApiDocs(app, docs);

  await app.listen(numericPort);
}
