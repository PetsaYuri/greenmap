# GreenMap

A web map that shows how trees and parks affect a city, and forecasts what new plantings would change.

**[Open the live site](https://greenmap-frontend-service.onrender.com)** – it runs on a free server, so the first page can take about a minute to load.

![The map of Uzhhorod with the greening share of each cell](docs/images/map.png)

GreenMap divides Uzhhorod, a city in western Ukraine, into 1 km cells and calculates six indicators for each: greening share, crown cover, access to green areas, cooling, CO₂ absorption and removal of air pollutants. Draw a park where there isn't one, and the map shows how the indicators would change, how many buildings would get a green area nearby, and how reliable the forecast is.

The project began as my master's thesis, and I continue to develop it.

## Features

**Forecast for new plantings.** Draw one or more plantings, choose a type and an age, and the forecast appears on the map. Buildings, roads and water are left out automatically. No account is needed.

![The forecast for two new plantings](docs/images/scenario.png)

**Comparison of scenarios.** Save several options and compare them: the totals, the effect per hectare and the difference in every cell. A finished scenario can be published for everyone.

![The comparison of two scenarios](docs/images/comparison.png)

**Also in the project:**

- Editing of green areas by an administrator, with recalculation of only the cells that changed
- Hourly collection of air quality readings from city stations, with the values shown for the cells near them
- A field survey of lichens and mosses, which are natural indicators of air pollution, with photos and a review by the administrator
- Ukrainian and English interface

## Technologies

| Part | Used |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript, Leaflet, Tailwind CSS 4 |
| Backend | NestJS 12, TypeScript, TypeORM, Swagger |
| Database | PostgreSQL 16 with PostGIS 3.4 |
| Infrastructure | Docker Compose locally, Render for the live site |

The spatial calculations run in the database, in SQL with PostGIS. The forecast for the plantings in the screenshot compares them with about 16,000 buildings and 500 green areas.

## Quick start

You need Docker and Node.js 24.

1. Clone the repository, create a `data` folder in it and download the [OpenStreetMap extract of Ukraine](https://download.geofabrik.de/europe/ukraine.html) there (`ukraine-latest.osm.pbf`, about 900 MB).
2. Cut out the city: `node scripts/prepare-geodata.mjs uzhhorod`
3. Create the settings files with the values from the [setup guide](docs/setup.md#2-fill-in-the-settings).
4. Start the project: `docker compose up -d --build`

The first start loads the city data and calculates the indicators. After that the site is at <http://localhost:3000>.

## Documentation

| Document | Contents |
|---|---|
| [Setup](docs/setup.md) | Map data, settings, start, checks and common problems |
| [Architecture](docs/architecture.md) | Services, modules, database, coordinate systems and technical decisions |
| [Calculation model](docs/calculation-model.md) | Indicators, formulas, parameters with their sources, precision and limits |
| [Backend conventions](backend/README.md) | Response format and naming in the API |

The API is described in Swagger, at `/api/docs` of the running project.

## Data sources

- **Map data:** © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, available under the Open Database License. The extract is provided by [Geofabrik](https://download.geofabrik.de/).
- **Air quality:** LUN, the [LUN Misto AIR](https://lun.ua/misto/air) station network. LUN gives access to its data on request, so the readings aren't in this repository and aren't shown on the live site.

## How I work on the project

1. Every task starts as a GitHub issue with a summary, a table of planned changes and rules.
2. The work is done in a branch named after the issue, such as `feature/gm-135/load-all-buildings-and-context-objects-in-one-request`.
3. A pull request goes to `dev`. I try to keep it at about 20 files, so that it can really be reviewed.
4. A release is a pull request from `dev` to `prod`.

Tasks are planned on the [project board](https://github.com/users/PetsaYuri/projects/4/views/1), where they move from Todo to In Progress and Done. Each one has one type label, a label for every part it changes, and a stage label if needed:

| Group | Labels |
|---|---|
| Type | `enhancement`, `bug`, `chores`, `documentation`, `tests` |
| Part | `backend`, `frontend`, `database` |
| Stage | `post-mvp`, `prod` |

## Use of AI

I built GreenMap together with Claude Code, an AI coding assistant.

| My part | The assistant's part |
|---|---|
| The goal, the scope and the order of the tasks | Proposals for the design, with options to choose from |
| Final decisions on the design and the code conventions | Most of the code, including the SQL queries and the tests |
| Review of the changes, and corrections | Automatic checks before each task was finished |
| Testing of the site by hand | Drafts of issues, pull requests and this documentation |

Many [pull requests](https://github.com/PetsaYuri/greenmap/pulls?q=is%3Apr+is%3Aclosed) have a record of our discussion attached, so you can see which decisions were made and why.

## Known limits

- **Few automated tests.** The 40 unit tests cover only the module with the model parameters. The calculations, the other modules and the whole frontend were checked by hand and with one-time scripts, and there is no CI yet.
- **The forecast is an estimate.** Its coefficients come from published studies of other cities. The site shows the error of every forecast, and it is often large. See the [limits of the model](docs/calculation-model.md#limits-of-the-model).
- **Large screens only.** The map panels overlap on a phone.
- **One city.** The calculations are ready for Uzhhorod only.

## Roadmap

1. Fix the map panels in the dark mode of the system
2. A layout for phones
3. Clear loading, empty and error states on every page
4. GitHub Actions with the linters, tests and builds
5. A limit on the number of requests
6. More cities

## License

The code is available under the [Apache License 2.0](LICENSE). The license doesn't cover the map and air quality data, which have their own terms: see [Data sources](#data-sources).
