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

function coerceHttpPort(port: string): number {
  const numericPort = Number(port);

  if (
    port.trim() === '' ||
    !Number.isInteger(numericPort) ||
    numericPort <= 0 ||
    numericPort > 65_535
  ) {
    throw new Error(`Invalid HTTP service port: ${JSON.stringify(port)}`);
  }

  return numericPort;
}

export async function startHttpService(
  moduleRef: Type<unknown>,
  { port, docs }: StartHttpServiceOptions,
): Promise<void> {
  const numericPort = coerceHttpPort(port);
  const app = await NestFactory.create<NestExpressApplication>(moduleRef, {
    bufferLogs: true,
  });

  app.useLogger(app.get(Logger));
  app.enableShutdownHooks();
  setupOpenApiDocs(app, docs);

  await app.listen(numericPort);
}
