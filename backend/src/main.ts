(() => {
  global.rootPath = __dirname;
})();

import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { Logger, ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger();

  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
    // logger: false,
  });

  const configService = app.get(ConfigService);
  const config = configService.get('app');

  app.setGlobalPrefix('/api');

  app.enableCors({
    origin: ['http://localhost:3010'],
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  process
    .on('unhandledRejection', (reason: any) => {
      logger.error('unhandledRejection', {
        message: reason.toString(),
        reason,
      });
    })
    .on('uncaughtException', async (err) => {
      logger.error('uncaughtException', {
        name: err.name,
        message: err.message,
        stack: err.stack,
      });

      process.exit(1);
    });

  await app.listen(config.port);
  logger.log(`App is running on port ${config.port}`);
}

bootstrap();
