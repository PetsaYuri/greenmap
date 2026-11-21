import { Injectable } from '@nestjs/common'
import { DataSource } from 'typeorm'

@Injectable()
export class AppService {
  constructor(private readonly dataSource: DataSource) {}

  async getHealth() {
    try {
      const rows: { version: string | null }[] = await this.dataSource.query(
        `SELECT (SELECT extversion FROM pg_extension WHERE extname = 'postgis') AS version`,
      )
      return { status: 'ok', db: true, postgis: rows[0]?.version ?? null }
    } catch {
      return { status: 'degraded', db: false, postgis: null }
    }
  }
}
