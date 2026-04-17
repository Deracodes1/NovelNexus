import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { VersioningType } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // this will enable global versioning in our nest js application.
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // to enable global prefix of /api before the version
  app.setGlobalPrefix('api');
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
