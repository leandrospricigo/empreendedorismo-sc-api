import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { runSeed } from './seed';
import { DataSource } from 'typeorm';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('Empreendedorismo SC API')
    .setDescription('API REST para cadastro de empreendimentos em Santa Catarina - Projeto SCTech')
    .setVersion('1.0.0')
    .addTag('empreendimentos')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);


  // Seed
  const dataSource = app.get(DataSource);
  await runSeed(dataSource);

  // Start server

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
