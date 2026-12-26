import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AuthModule } from '../auth/auth.module.js'
import { BaselinesModule } from '../baselines/baselines.module.js'
import { BuildingsModule } from '../buildings/buildings.module.js'
import { CellsModule } from '../cells/cells.module.js'
import { CitiesModule } from '../cities/cities.module.js'
import { ContextObjectsModule } from '../context-objects/context-objects.module.js'
import { envValidationSchema } from '../utils/config/env.validation.js'
import { DatabaseModule } from '../utils/database/database.module.js'
import { AppPaginationModule } from '../utils/pagination/app-pagination.module.js'
import { ModelParamsModule } from '../model-params/model-params.module.js'
import { AppController } from './app.controller.js'
import { AppService } from './app.service.js'
import { CityDataLoaderService } from './city-data-loader.service.js'
import { GreenAreasModule } from '../green-areas/green-areas.module.js'
import { ScenariosModule } from '../scenarios/scenarios.module.js'
import { AirQualityModule } from '../air-quality/air-quality.module.js'
import { BioIndicationModule } from '../bio-indication/bio-indication.module.js'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envValidationSchema,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('POSTGRES_HOST'),
        port: config.get<number>('POSTGRES_PORT'),
        username: config.get<string>('POSTGRES_USER'),
        password: config.get<string>('POSTGRES_PASSWORD'),
        database: config.get<string>('POSTGRES_DB'),
        autoLoadEntities: true,
        synchronize: false,
      }),
    }),
    DatabaseModule,
    AppPaginationModule,
    ModelParamsModule,
    CitiesModule,
    GreenAreasModule,
    BuildingsModule,
    ContextObjectsModule,
    CellsModule,
    BaselinesModule,
    ScenariosModule,
    AuthModule,
    AirQualityModule,
    BioIndicationModule,
  ],
  controllers: [AppController],
  providers: [AppService, CityDataLoaderService],
})
export class AppModule {}
