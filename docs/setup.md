# Setup

How to run GreenMap on your own computer: prepare the map data, fill in the settings, start the services and run the checks.

## What you need

- [Docker](https://docs.docker.com/get-docker/) with Docker Compose
- [Node.js](https://nodejs.org/) 24, for the data preparation script and the checks
- About 1 GB of free disk space for the source map file, and more for the Docker images

## 1. Prepare the map data

The map data isn't stored in the repository. It is cut from an [OpenStreetMap](https://www.openstreetmap.org/copyright) extract of Ukraine.

1. Clone the repository and create the data folder:

   ```bash
   git clone https://github.com/PetsaYuri/greenmap.git
   cd greenmap
   mkdir data
   ```

2. Download [`ukraine-latest.osm.pbf`](https://download.geofabrik.de/europe/ukraine.html) from Geofabrik (about 900 MB) and put it in `data/`. A dated file, such as `ukraine-261201.osm.pbf`, also works.

3. Run the preparation script. It uses Docker to run osmium, so nothing else has to be installed:

   ```bash
   node scripts/prepare-geodata.mjs uzhhorod
   ```

The script creates `uzhhorod.geojson` (buildings, green areas, water and other polygons) and `uzhhorod-lines.geojson` (roads, railways and rivers) in `data/`.

## 2. Fill in the settings

Create the three settings files from the examples:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

The root `.env` holds the ports on your computer and works as it is. In the other two files, replace the content with the values below. Every variable is required: a service doesn't start if one is missing or invalid, and the error message names it.

### `backend/.env`

Change these values before the first start:

| Variable | What to set |
|---|---|
| `JWT_SECRET` | A random string of at least 32 characters, for example the output of `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | The administrator account, created at the first start. The password must have 8–30 characters |
| `POSTGRES_PASSWORD` | Your own password if the database port is reachable from other computers |

```dotenv
PORT=4000
FRONTEND_URL=http://localhost:3000

POSTGRES_HOST=database
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=greenmap

CITY_OSM_RELATION_ID=2692232
GEODATA_FILE=../data/uzhhorod.geojson
GEODATA_LINES_FILE=../data/uzhhorod-lines.geojson
BUILDINGS_IMPORT_BATCH_SIZE=1000
CONTEXT_IMPORT_BATCH_SIZE=1000

APP_PAGINATION_EXCLUDED_PATHS=/health

JWT_SECRET=<JWT_SECRET>
JWT_EXPIRES_IN_SECONDS=900
AUTH_COOKIE_NAME=access_token
AUTH_COOKIE_SECURE=false
REFRESH_TOKEN_EXPIRES_IN_SECONDS=2592000
REFRESH_COOKIE_NAME=refresh_token
REFRESH_COOKIE_PATH=/api/v1/auth
PASSWORD_MIN_LENGTH=8
PASSWORD_MAX_LENGTH=30
ADMIN_EMAIL=<ADMIN_EMAIL>
ADMIN_PASSWORD=<ADMIN_PASSWORD>
SCENARIO_NAME_MAX_LENGTH=100
AIR_QUALITY_STATIONS_URL=https://example.invalid
AIR_QUALITY_CITY=uzhhorod
AIR_QUALITY_COLLECTION_INTERVAL_SECONDS=3600
AIR_QUALITY_REQUEST_TIMEOUT_MS=30000
AIR_QUALITY_MAX_CONCENTRATION=1000
AIR_QUALITY_WHO_PM25_DAY=15
AIR_QUALITY_WHO_PM25_YEAR=5
AIR_QUALITY_WHO_PM10_DAY=45
AIR_QUALITY_WHO_PM10_YEAR=15
BIO_MAX_LOCATION_ACCURACY_METERS=20
BIO_MIN_TREES_PER_CELL=5
BIO_OBSERVATION_PERIOD_MONTHS=12
BIO_PLANNED_TREES_PER_CELL=20
APP_TIME_ZONE=Europe/Kyiv
REQUEST_BODY_LIMIT=5mb
LOAD_ALL_CACHE_SECONDS=3600
```

`AUTH_COOKIE_SECURE` must be `true` when the site is served over HTTPS.

**Air quality.** The measurements come from the station network [LUN Misto AIR](https://lun.ua/misto/air), and access to its API is given by LUN on request. With the placeholder address above, everything else works: the backend writes a warning in its log every hour, and the air quality layers show "No data".

### `frontend/.env`

```dotenv
PORT=3000
BACKEND_URL=http://backend:4000
LOCALE_COOKIE_MAX_AGE_SECONDS=31536000
SUPPORTED_LOCALES=uk,en
DEFAULT_LOCALE=uk
NEXT_PUBLIC_API_BASE_PATH=/api/v1
NEXT_PUBLIC_API_CITIES_PATH=/cities
NEXT_PUBLIC_API_GREEN_AREAS_PATH=/green-areas
NEXT_PUBLIC_API_GREEN_AREAS_PAGE_SIZE=550
NEXT_PUBLIC_API_BUILDINGS_PATH=/buildings
NEXT_PUBLIC_API_BUILDINGS_PAGE_SIZE=550
NEXT_PUBLIC_API_CONTEXT_OBJECTS_PATH=/context-objects
NEXT_PUBLIC_API_CONTEXT_OBJECTS_PAGE_SIZE=550
NEXT_PUBLIC_API_CELLS_PATH=/cells
NEXT_PUBLIC_API_CELLS_PAGE_SIZE=550
NEXT_PUBLIC_API_SCENARIO_CALCULATION_PATH=/scenarios/calculate
NEXT_PUBLIC_API_REGISTRATION_PATH=/auth/registration
NEXT_PUBLIC_API_LOGIN_PATH=/auth/login
NEXT_PUBLIC_API_LOGOUT_PATH=/auth/logout
NEXT_PUBLIC_API_REFRESH_PATH=/auth/refresh
NEXT_PUBLIC_API_PROFILE_PATH=/users/profile
NEXT_PUBLIC_API_CURRENT_BASELINE_PATH=/baselines/current
NEXT_PUBLIC_API_INCREMENTAL_BASELINE_PATH=/baselines/incremental
NEXT_PUBLIC_API_RECALCULATION_TIMEOUT_MS=120000
NEXT_PUBLIC_API_AIR_QUALITY_CELLS_PATH=/air-quality/cells
NEXT_PUBLIC_API_AIR_STATIONS_PATH=/air-quality/stations
NEXT_PUBLIC_API_TREE_SPECIES_PATH=/bio-indication/tree-species
NEXT_PUBLIC_API_OBSERVATIONS_PATH=/bio-indication/observations
NEXT_PUBLIC_API_BIO_CELLS_PATH=/bio-indication/cells
NEXT_PUBLIC_API_SCENARIOS_PATH=/scenarios
NEXT_PUBLIC_API_SCENARIOS_PAGE_SIZE=10
NEXT_PUBLIC_SCENARIO_NAME_MAX_LENGTH=100
NEXT_PUBLIC_SCENARIO_CALCULATION_DELAY_MS=600
NEXT_PUBLIC_MAP_ATTRIBUTION=&copy; <a href=https://www.openstreetmap.org/copyright>OpenStreetMap</a> contributors
NEXT_PUBLIC_MAP_CENTER=48.6208,22.2879
NEXT_PUBLIC_MAP_ZOOM=13
NEXT_PUBLIC_MAP_BUILDINGS_PANE_Z_INDEX=390
NEXT_PUBLIC_MAP_CONTEXT_OBJECTS_PANE_Z_INDEX=380
NEXT_PUBLIC_MAP_CELLS_PANE_Z_INDEX=410
NEXT_PUBLIC_MAP_PLANTABLE_AREAS_PANE_Z_INDEX=415
NEXT_PUBLIC_MAP_PLANTINGS_PANE_Z_INDEX=420
NEXT_PUBLIC_API_REQUEST_TIMEOUT_MS=15000
NEXT_PUBLIC_API_LOAD_ALL_TIMEOUT_MS=60000
```

The frontend settings are built into the site, so rebuild the frontend after changing them.

## 3. Start the project

```bash
docker compose up -d --build
```

At the first start the backend creates the database tables, the administrator account and the city data, and then calculates the indicators. This takes from half a minute to a few minutes, depending on the computer. Follow it with:

```bash
docker compose logs -f backend
```

When the log says `The city data is loaded`, open:

| Address | What is there |
|---|---|
| <http://localhost:3000> | The site |
| <http://localhost:4000/api/docs> | The API documentation (Swagger) |
| <http://localhost:4000/health> | The state of the backend |

Later starts skip the loading. If the first loading was interrupted, it runs again at the next start.

To stop the project, run `docker compose down`. The database is kept in a Docker volume; `docker compose down -v` deletes it together with all accounts and scenarios.

## 4. Run the checks

Install the dependencies once, in both folders:

```bash
cd backend && npm ci
cd ../frontend && npm ci
```

| Check | `backend/` | `frontend/` |
|---|---|---|
| Linter | `npm run lint` | `npm run lint` |
| Build with type checking | `npm run build` | `npm run build` |
| Unit tests | `npm test` | none yet |
| Code formatting | `npm run format` | `npm run format` |

The frontend build reads `frontend/.env`, so fill it in first.

The stability of the bioindication results is checked by a separate command, which reads the observations from the running database:

```bash
docker compose exec backend npm run bio:stability
```

## Common problems

| Problem | Solution |
|---|---|
| A port is already in use | Change it in the root `.env`. For another frontend port, also change `FRONTEND_URL` in `backend/.env` |
| `The city data was not loaded` in the backend log | The message says why. Usually the files from step 1 are missing from `data/`. Fix the cause and run `docker compose restart backend` |
| The site says "The city data has not been loaded yet" | The first loading is still running. Wait for `The city data is loaded` in the log and refresh the page |

## Adding another city

The preparation script takes cities from `scripts/geodata-cities.mjs`: the name of the source extract, the bounding box and the OpenStreetMap relation of the city boundary. After adding a city there, set `CITY_OSM_RELATION_ID`, `GEODATA_FILE`, `GEODATA_LINES_FILE` and `NEXT_PUBLIC_MAP_CENTER` for it. The data is loaded only into an empty database, so start with a new volume. Areas and distances are calculated in UTM zone 34N, which suits only places between 18° and 24° east. This hasn't been tested with a city other than Uzhhorod.
