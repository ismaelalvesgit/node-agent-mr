import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const bootstrap = async () => {
  const app = await NestFactory.create(AppModule);
  app
    .useGlobalPipes(
      new ValidationPipe({
        transform: true,
      }),
    )
    .enableVersioning({
      type: VersioningType.URI,
    });
    
  const config = new DocumentBuilder()
    .setTitle('Orders API')
    .setDescription('this is a simple order management API')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    jsonDocumentUrl: 'docs/json',
    yamlDocumentUrl: 'docs/yaml',
  });
  await app.listen(process.env.PORT ?? 5000);
};

setImmediate(() => {
  void bootstrap();
});
