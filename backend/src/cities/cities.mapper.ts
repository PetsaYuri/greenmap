import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import { GeoJsonType } from '../utils/geojson/enums/geojson-type.enum.js'
import { CityEntity } from './city.entity.js'
import { CityFeatureDto } from './dto/city-feature.dto.js'
import { CityDto } from './dto/city.dto.js'

@Injectable()
export class CitiesMapper {
  toFeature(city: CityEntity): CityFeatureDto {
    return plainToInstance(CityFeatureDto, {
      type: GeoJsonType.FEATURE,
      geometry: city.areaBoundary,
      properties: this.toDto(city),
    })
  }

  toDto({ id, name }: Pick<CityEntity, 'id' | 'name'>): CityDto {
    return plainToInstance(CityDto, { id, name })
  }
}
