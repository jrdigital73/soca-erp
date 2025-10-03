import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar CORS para permitir peticiones desde el frontend
  app.enableCors({
    origin: 'http://localhost:3000', // tu frontend en Next.js
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // Validaciones globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,             // elimina campos que no estén en el DTO
      forbidNonWhitelisted: false, // lanza error si mandan campos extra
      transform: true,             // convierte tipos automáticamente (ej: string a number)
    }),
  );

  await app.listen(3002);
  console.log(`🚀 API running on: http://localhost:3002`);
}
bootstrap();
