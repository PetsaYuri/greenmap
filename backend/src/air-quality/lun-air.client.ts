import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import type { LunStation } from './interfaces/lun-station.interface.js'
import type { StationReading } from './interfaces/station-reading.interface.js'

@Injectable()
export class LunAirClient {
  constructor(private readonly configService: ConfigService) {}

  async fetchStationReadings(): Promise<StationReading[]> {
    const city = this.configService.get<string>('AIR_QUALITY_CITY')!
    const stations = await this.fetchStations()

    return stations
      .filter((station) => station.city === city)
      .map((station) => this.toReading(station))
  }

  private async fetchStations(): Promise<LunStation[]> {
    const response = await fetch(
      this.configService.get<string>('AIR_QUALITY_STATIONS_URL')!,
      {
        signal: AbortSignal.timeout(
          this.configService.get<number>('AIR_QUALITY_REQUEST_TIMEOUT_MS')!,
        ),
      },
    )

    if (!response.ok) {
      throw new Error(`The source answered with status ${response.status}`)
    }

    return (await response.json()) as LunStation[]
  }

  private toReading({
    id,
    name,
    lat,
    lng,
    updated,
    avgPm10,
    avgPm25,
    avgPm100,
  }: LunStation): StationReading {
    return {
      sourceId: id,
      name,
      longitude: lng,
      latitude: lat,
      measuredAt: new Date(updated),
      pm1: this.toConcentration(avgPm10),
      pm25: this.toConcentration(avgPm25),
      pm10: this.toConcentration(avgPm100),
    }
  }

  private toConcentration(value: unknown): number | null {
    const isValid =
      typeof value === 'number' &&
      value >= 0 &&
      value <= this.configService.get<number>('AIR_QUALITY_MAX_CONCENTRATION')!

    return isValid ? value : null
  }
}
