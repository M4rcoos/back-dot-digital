import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ResponseInterceptor } from '@infra/http/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  // Configuração de validação global
  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalInterceptors(new ResponseInterceptor());

  // Configuração do Swagger
  const config = new DocumentBuilder()
    .setTitle('DOT Digital API')
    .setDescription(
      'API para gerenciamento de cursos, turmas e matrículas da DOT Digital',
    )
    .setVersion('1.0')
    .addTag('courses', 'Operações relacionadas a cursos')
    .addTag('classes', 'Operações relacionadas a turmas')
    .addTag('users', 'Operações relacionadas a usuários')
    .addTag('enrollments', 'Operações relacionadas a matrículas')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  console.log('Swagger disponível em http://localhost:3333/api');
  await app.listen(process.env.PORT ?? 3333);
  console.log('🚀 ~ BACKEND NA PORTA:', process.env.PORT);
}
bootstrap();
