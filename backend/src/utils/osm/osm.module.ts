import { Module } from '@nestjs/common'
import { GeodataFileReader } from './geodata-file.reader.js'

@Module({
  providers: [GeodataFileReader],
  exports: [GeodataFileReader],
})
export class OsmModule {}
