import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { CitiesModule } from '../cities/cities.module.js'
import { BioIndicationController } from './bio-indication.controller.js'
import { BioIndicationMapper } from './bio-indication.mapper.js'
import { BioIndicationService } from './bio-indication.service.js'
import { BioObservationEntity } from './bio-observation.entity.js'
import { TreeSpeciesEntity } from './tree-species.entity.js'

@Module({
  imports: [
    TypeOrmModule.forFeature([BioObservationEntity, TreeSpeciesEntity]),
    CitiesModule,
  ],
  controllers: [BioIndicationController],
  providers: [BioIndicationService, BioIndicationMapper],
})
export class BioIndicationModule {}
