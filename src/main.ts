import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Class-Validator
  app.useGlobalPipes(new ValidationPipe());

  // Configurando Swagger
  const config = new DocumentBuilder()
    .setTitle('BackEnd Api Rest POS/Inventarios')
    .setDescription('Servicios Api para sistemas de ventas (pos) e inventarios')
    .setVersion('1.0')
    .addTag('apis')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory);
  // end Swagger

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
