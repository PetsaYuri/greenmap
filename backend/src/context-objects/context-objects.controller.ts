import { Controller, HttpStatus, Post, Res } from '@nestjs/common'
import { HttpAdapterHost } from '@nestjs/core'
import { ApiConflictResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { ContextObjectsService } from './context-objects.service.js'
import { ContextObjectImportDto } from './dto/context-object-import.dto.js'

@ApiTags('Context objects')
@Controller('api/v1/context-objects')
export class ContextObjectsController {
  constructor(
    private readonly contextObjectsService: ContextObjectsService,
    private readonly httpAdapterHost: HttpAdapterHost,
  ) {}

  @Post('import')
  @ApiOperation({
    summary: 'Import roads, railways, water, parking and other areas',
  })
  @ApiAppResponse(ContextObjectImportDto, {
    status: HttpStatus.CREATED,
    description: 'New context objects were created',
  })
  @ApiAppResponse(ContextObjectImportDto, {
    description: 'Only existing context objects were updated',
  })
  @ApiConflictResponse({ description: 'The city has not been imported yet' })
  async importContextObjects(
    @Res({ passthrough: true }) response: unknown,
  ): Promise<ContextObjectImportDto> {
    const importResult = await this.contextObjectsService.importContextObjects()

    this.httpAdapterHost.httpAdapter.status(
      response,
      importResult.created > 0 ? HttpStatus.CREATED : HttpStatus.OK,
    )

    return importResult
  }
}
