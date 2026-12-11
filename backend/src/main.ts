import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common'
import { NestFactory, Reflector } from '@nestjs/core'
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node'
import { ConfigService } from '@nestjs/config'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { AppModule } from './app/app.module.js'
import { AppPaginationInterceptor } from './utils/pagination/app-pagination.interceptor.js'

async function bootstrap() {
  const app = await NestFactory.create<NestNodeApplication>(
    AppModule,
    new NodeAdapter(),
  )
  const config = app.get(ConfigService)
  app.useBodyParser('json', {
    limit: config.get<string>('REQUEST_BODY_LIMIT')!,
  })
  app.enableCors({
    origin: config.get<string>('FRONTEND_URL'),
    credentials: true,
  })
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  )
  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(app.get(Reflector)),
    app.get(AppPaginationInterceptor),
  )

  const swaggerConfig = new DocumentBuilder()
    .setTitle('GreenMap API')
    .setVersion('0.1')
    .build()
  SwaggerModule.setup(
    'api/docs',
    app,
    SwaggerModule.createDocument(app, swaggerConfig),
  )

  await app.listen(config.get<number>('PORT')!)
}
await bootstrap()
