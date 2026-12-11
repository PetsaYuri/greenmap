import { DataSource } from 'typeorm'
import { SURVEY_GRID_SQUARES } from '../../shared/constants/survey-grid-squares.js'
import { BarkGroup } from '../../shared/enums/bark-group.js'
import { ObservationStatus } from '../../shared/enums/observation-status.js'
import { OrganismGroup } from '../../shared/enums/organism-group.js'
import { envValidationSchema } from '../../utils/config/env.validation.js'
import { formatStabilityReport } from '../functions/format-stability-report.js'
import type { StabilityTree } from '../interfaces/stability-tree.interface.js'
import { FIND_STABILITY_TREES_QUERY } from '../queries/find-stability-trees.query.js'

const ORGANISM_GROUP_NAMES = {
  [OrganismGroup.LICHENS]: 'Лишайники',
  [OrganismGroup.MOSSES]: 'Мохи',
}
const BARK_GROUP_NAMES = {
  [BarkGroup.ACIDIC]: 'кисла кора',
  [BarkGroup.SUBNEUTRAL]: 'субнейтральна кора',
}

const { error, value: env } = envValidationSchema.validate(process.env, {
  allowUnknown: true,
})

if (error) {
  throw error
}

const dataSource = new DataSource({
  type: 'postgres',
  host: env.POSTGRES_HOST,
  port: env.POSTGRES_PORT,
  username: env.POSTGRES_USER,
  password: env.POSTGRES_PASSWORD,
  database: env.POSTGRES_DB,
})

await dataSource.initialize()

const reports: string[] = []
const cities: { id: number }[] = await dataSource.query(
  'SELECT id FROM city ORDER BY id LIMIT 1',
)

for (const barkGroup of Object.values(BarkGroup)) {
  const trees: StabilityTree[] = await dataSource.query(
    FIND_STABILITY_TREES_QUERY,
    [
      cities[0]?.id,
      ObservationStatus.CONFIRMED,
      barkGroup,
      env.BIO_OBSERVATION_PERIOD_MONTHS,
      SURVEY_GRID_SQUARES,
      env.APP_TIME_ZONE,
    ],
  )

  for (const organismGroup of Object.values(OrganismGroup)) {
    const report = formatStabilityReport(
      trees.filter((tree) => tree.organismGroup === organismGroup),
      env.BIO_PLANNED_TREES_PER_CELL,
    )

    if (report) {
      reports.push(
        `## ${ORGANISM_GROUP_NAMES[organismGroup]}, ${BARK_GROUP_NAMES[barkGroup]}\n\n${report}`,
      )
    }
  }
}

await dataSource.destroy()

process.stdout.write(
  reports.length > 0
    ? `${reports.join('\n\n')}\n`
    : `Жодна комірка не має ${env.BIO_PLANNED_TREES_PER_CELL} обстежених дерев однієї групи з одним типом кори.\n`,
)
