import { Injectable, Logger, OnModuleInit } from '@nestjs/common'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { DataSource } from 'typeorm'

const MIGRATIONS_DIR = join(process.cwd(), 'migrations')
const MIGRATION_FILE = /^(\d+)-(.+)\.sql$/
const ADVISORY_LOCK_ID = 727001

interface Migration {
  version: number
  name: string
  file: string
}

@Injectable()
export class MigrationService implements OnModuleInit {
  private readonly logger = new Logger(MigrationService.name)

  constructor(private readonly dataSource: DataSource) {}

  async onModuleInit() {
    const runner = this.dataSource.createQueryRunner()
    await runner.connect()
    await runner.query('SELECT pg_advisory_lock($1)', [ADVISORY_LOCK_ID])
    try {
      await runner.query(`
        CREATE TABLE IF NOT EXISTS schema_migrations (
          version integer PRIMARY KEY,
          name text NOT NULL,
          applied_at timestamptz NOT NULL DEFAULT now()
        )
      `)
      const rows: { version: number }[] = await runner.query(
        'SELECT version FROM schema_migrations',
      )
      const applied = new Set(rows.map((row) => row.version))

      for (const migration of await this.readMigrations()) {
        if (applied.has(migration.version)) continue

        const sql = await readFile(join(MIGRATIONS_DIR, migration.file), 'utf8')
        await runner.startTransaction()
        try {
          await runner.query(sql)
          await runner.query(
            'INSERT INTO schema_migrations (version, name) VALUES ($1, $2)',
            [migration.version, migration.name],
          )
          await runner.commitTransaction()
        } catch (error) {
          await runner.rollbackTransaction()
          throw error
        }
        this.logger.log(`Applied migration ${migration.file}`)
      }
    } finally {
      await runner.query('SELECT pg_advisory_unlock($1)', [ADVISORY_LOCK_ID])
      await runner.release()
    }
  }

  private async readMigrations(): Promise<Migration[]> {
    const files = await readdir(MIGRATIONS_DIR)
    return files
      .flatMap((file) => {
        const match = MIGRATION_FILE.exec(file)
        return match
          ? [{ version: Number(match[1]), name: match[2], file }]
          : []
      })
      .sort((a, b) => a.version - b.version)
  }
}
