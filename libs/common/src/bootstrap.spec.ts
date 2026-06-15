import { beforeEach, describe, expect, it, vi } from 'vitest';

import { startHttpService } from './bootstrap';

const mocks = vi.hoisted(() => {
  class MockLogger {
    readonly provider = 'logger';
  }

  return {
    Logger: MockLogger,
    nestFactoryCreate: vi.fn(),
    setupOpenApiDocs: vi.fn(),
  };
});

vi.mock('@nestjs/core', () => ({
  NestFactory: {
    create: mocks.nestFactoryCreate,
  },
}));

vi.mock('nestjs-pino', () => ({
  Logger: mocks.Logger,
}));

vi.mock('./openapi', () => ({
  setupOpenApiDocs: mocks.setupOpenApiDocs,
}));

describe('startHttpService', () => {
  class TestModule {
    readonly moduleName = 'test';
  }

  const app = {
    enableShutdownHooks: vi.fn(),
    get: vi.fn(() => 'logger-instance'),
    listen: vi.fn(),
    useLogger: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mocks.nestFactoryCreate.mockResolvedValue(app);
  });

  it('creates a buffered Nest app, binds the pino logger, configures docs, and listens on the resolved port', async () => {
    await startHttpService(TestModule, {
      docs: {
        title: 'Dispatch Test API',
        description: 'Test service API.',
      },
      port: '4100',
    });

    expect(mocks.nestFactoryCreate).toHaveBeenCalledWith(TestModule, {
      bufferLogs: true,
    });
    expect(app.get).toHaveBeenCalledWith(mocks.Logger);
    expect(app.useLogger).toHaveBeenCalledWith('logger-instance');
    expect(app.enableShutdownHooks).toHaveBeenCalledOnce();
    expect(mocks.setupOpenApiDocs).toHaveBeenCalledWith(app, {
      title: 'Dispatch Test API',
      description: 'Test service API.',
    });
    expect(app.listen).toHaveBeenCalledWith(4100);
  });

  it.each(['', '0', 'abc', '4100.5', '65536'])(
    'rejects invalid configured HTTP port %j before creating the app',
    async (port) => {
      await expect(
        startHttpService(TestModule, {
          docs: {
            title: 'Dispatch Test API',
            description: 'Test service API.',
          },
          port,
        }),
      ).rejects.toThrow(`Invalid HTTP service port: ${JSON.stringify(port)}`);

      expect(mocks.nestFactoryCreate).not.toHaveBeenCalled();
    },
  );
});
