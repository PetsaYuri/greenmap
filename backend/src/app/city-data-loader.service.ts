import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common'
import { BaselinesService } from '../baselines/baselines.service.js'
import { BuildingsService } from '../buildings/buildings.service.js'
import { CellsService } from '../cells/cells.service.js'
import { CitiesService } from '../cities/cities.service.js'
import { ContextObjectsService } from '../context-objects/context-objects.service.js'
import { GreenAreasService } from '../green-areas/green-areas.service.js'

@Injectable()
export class CityDataLoaderService implements OnApplicationBootstrap {
  private readonly logger = new Logger(CityDataLoaderService.name)

  constructor(
    private readonly citiesService: CitiesService,
    private readonly greenAreasService: GreenAreasService,
    private readonly buildingsService: BuildingsService,
    private readonly contextObjectsService: ContextObjectsService,
    private readonly cellsService: CellsService,
    private readonly baselinesService: BaselinesService,
  ) {}

  onApplicationBootstrap() {
    void this.loadMissingCityData()
  }

  private async loadMissingCityData(): Promise<void> {
    try {
      if (await this.baselinesService.hasCurrentBaseline()) {
        return
      }

      this.logger.log('Loading the city data, this takes a few minutes')

      await this.citiesService.importCity()
      await this.greenAreasService.importGreenAreas()
      await this.buildingsService.importBuildings()
      await this.contextObjectsService.importContextObjects()
      await this.cellsService.generateCells()
      await this.baselinesService.createBaseline()

      this.logger.log('The city data is loaded')
    } catch (error) {
      this.logger.error(
        `The city data was not loaded: ${(error as Error).message}`,
      )
    }
  }
}
