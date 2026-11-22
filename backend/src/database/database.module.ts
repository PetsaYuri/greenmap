import { Module } from '@nestjs/common'
import { MigrationService } from './migration.service.js'

@Module({
  providers: [MigrationService],
})
export class DatabaseModule {}
