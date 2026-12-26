import {
  Injectable,
  Logger,
  OnApplicationBootstrap,
  OnApplicationShutdown,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { MILLISECONDS_PER_SECOND } from '../utils/constants/milliseconds-per-second.js'
import { AirQualityService } from './air-quality.service.js'

@Injectable()
export class AirQualityScheduler
  implements OnApplicationBootstrap, OnApplicationShutdown
{
  private readonly logger = new Logger(AirQualityScheduler.name)
  private timer?: NodeJS.Timeout

  constructor(
    private readonly airQualityService: AirQualityService,
    private readonly configService: ConfigService,
  ) {}

  onApplicationBootstrap() {
    const intervalSeconds = this.configService.get<number>(
      'AIR_QUALITY_COLLECTION_INTERVAL_SECONDS',
    )!

    void this.collect()

    this.timer = setInterval(
      () => void this.collect(),
      intervalSeconds * MILLISECONDS_PER_SECOND,
    )
  }

  onApplicationShutdown() {
    clearInterval(this.timer)
  }

  private async collect(): Promise<void> {
    try {
      await this.airQualityService.collectMeasurements()
    } catch (error) {
      this.logger.warn(
        `Air quality collection failed: ${(error as Error).message}`,
      )
    }
  }
}
