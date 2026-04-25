import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Habilitar validaciones globales
  app.useGlobalPipes(new ValidationPipe());
  
  // Habilitar prefijo global si es necesario
  app.setGlobalPrefix('api');

  await app.listen(3000);
  console.log('Aplicación ejecutándose en: http://localhost:3000');
}
bootstrap();