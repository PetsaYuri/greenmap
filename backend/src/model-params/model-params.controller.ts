import { Body, Controller, Get, Param, Patch } from '@nestjs/common'
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger'
import { ReadModelParamDto } from './dto/read-model-param.dto.js'
import { UpdateModelParamDto } from './dto/update-model-param.dto.js'
import { ModelParam } from './model-param.entity.js'
import { ModelParamsService } from './model-params.service.js'

@ApiTags('Model parameters')
@Controller('api/v1/model-params')
export class ModelParamsController {
  constructor(private readonly modelParamsService: ModelParamsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all model parameters' })
  @ApiOkResponse({ type: [ReadModelParamDto] })
  findAll(): Promise<ReadModelParamDto[]> {
    return this.modelParamsService.findAll()
  }

  @Get(':key')
  @ApiOperation({ summary: 'Get a model parameter by key' })
  @ApiParam({ name: 'key', example: 'crown_share.park' })
  @ApiOkResponse({ type: ReadModelParamDto })
  @ApiNotFoundResponse({ description: 'Model parameter not found' })
  findByKey(@Param('key') key: string): Promise<ReadModelParamDto> {
    return this.modelParamsService.findByKey(key)
  }

  @Patch(':key')
  @ApiOperation({ summary: 'Update a model parameter' })
  @ApiParam({ name: 'key', example: 'crown_share.park' })
  @ApiOkResponse({ type: ModelParam })
  @ApiBadRequestResponse({ description: 'Invalid values or range' })
  @ApiNotFoundResponse({ description: 'Model parameter not found' })
  update(
    @Param('key') key: string,
    @Body() changes: UpdateModelParamDto,
  ): Promise<ModelParam> {
    return this.modelParamsService.update(key, changes)
  }
}
