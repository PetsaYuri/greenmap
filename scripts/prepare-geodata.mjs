import { spawnSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { GEODATA_CITIES } from './geodata-cities.mjs'

const dataFolder = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'data')

function findSourceFileName(sourcePrefix) {
  const sourcePattern = new RegExp(`^${sourcePrefix}-(\\d{6}|latest)\\.osm\\.pbf$`)
  const sourceFileName = readdirSync(dataFolder)
    .filter((fileName) => sourcePattern.test(fileName))
    .sort()
    .at(-1)

  if (!sourceFileName) {
    throw new Error(`No ${sourcePrefix}-*.osm.pbf file found in ${dataFolder}`)
  }

  return sourceFileName
}

function runOsmium(commands) {
  const dockerRun = spawnSync(
    'docker',
    [
      'run',
      '--rm',
      '--volume',
      `${dataFolder}:/data`,
      '--workdir',
      '/data',
      'debian:stable-slim',
      'bash',
      '-c',
      commands.join(' && '),
    ],
    { stdio: 'inherit' },
  )

  if (dockerRun.status !== 0) {
    throw new Error('osmium failed, see the output above')
  }
}

function prepareGeodata(cityName) {
  if (!Object.hasOwn(GEODATA_CITIES, cityName)) {
    const availableCities = Object.keys(GEODATA_CITIES).join(', ')

    throw new Error(`Unknown city "${cityName}". Available: ${availableCities}`)
  }

  const city = GEODATA_CITIES[cityName]
  const sourceFileName = findSourceFileName(city.sourcePrefix)
  console.log(`Source: ${sourceFileName}`)

  runOsmium([
    'export DEBIAN_FRONTEND=noninteractive',
    'apt-get update -qq',
    'apt-get install -y -qq osmium-tool > /dev/null',
    `osmium extract --overwrite --bbox ${city.bbox} ${sourceFileName} -o ${cityName}.osm.pbf`,
    `osmium export --overwrite --attributes=type,id --geometry-types=polygon ${cityName}.osm.pbf -o ${cityName}.geojson`,
    `osmium tags-filter --overwrite ${cityName}.osm.pbf w/highway w/railway w/waterway -o ${cityName}-lines.osm.pbf`,
    `osmium export --overwrite --attributes=type,id --geometry-types=linestring ${cityName}-lines.osm.pbf -o ${cityName}-lines.geojson`,
    `rm ${cityName}-lines.osm.pbf`,
  ])

  console.log(`Created ${join(dataFolder, `${cityName}.geojson`)}`)
  console.log(`Created ${join(dataFolder, `${cityName}-lines.geojson`)}`)
  console.log(`GEODATA_FILE=../data/${cityName}.geojson`)
  console.log(`GEODATA_LINES_FILE=../data/${cityName}-lines.geojson`)
  console.log(`CITY_OSM_RELATION_ID=${city.osmRelationId}`)
}

const [cityName] = process.argv.slice(2)

if (!cityName) {
  console.error('Usage: node scripts/prepare-geodata.mjs <city>')
  process.exit(1)
}

try {
  prepareGeodata(cityName)
} catch (error) {
  console.error(error.message)
  process.exit(1)
}
