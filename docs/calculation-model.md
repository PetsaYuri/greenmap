# Calculation model

GreenMap divides the city into 1 km cells and describes the green areas in each cell with six indicators. For new plantings it forecasts how these indicators change and how accurate the forecast is.

The model is an estimate built from map data and published averages. It is meant for comparing places and options for planting, not for exact measurement. See [Limits of the model](#limits-of-the-model).

## Indicators

| Indicator | Unit | What it shows |
|---|---|---|
| Greening share | % | Part of the cell covered by green areas |
| Crown cover | % | Part of the cell covered by tree crowns |
| Access to green areas | % | Part of the buildings that have a green area within 300 m |
| Cooling | °C | Estimated decrease of the air temperature because of tree crowns |
| CO₂ absorption | t/year | Carbon dioxide absorbed by trees in a year |
| Pollutant removal | t/year | Air pollutants removed by trees in a year |

## Input data

- **Green areas** come from OpenStreetMap, and the administrator can add and edit them. Their type follows from the OpenStreetMap tags:

  | Type | Tags |
  |---|---|
  | Park | `leisure=park` |
  | Square | `leisure=garden` |
  | Forest | `landuse=forest`, `natural=wood` |
  | Lawn | `landuse=grass`, `landuse=meadow`, `leisure=common` |

- **Buildings** are used for the access indicator and as land where nothing can be planted.
- **Roads, railways, water and parking** are also land where nothing can be planted. Footways, paths, cycleways, steps, pedestrian streets and tracks are an exception, because trees often grow over them. Roads, railways and rivers drawn as lines in OpenStreetMap get a typical width for their kind.

## Parameters

| Parameter | Value | Range | Source |
|---|---|---|---|
| Crown share: forest | 0.8 | 0.6–0.95 | Expert estimate |
| Crown share: park | 0.5 | 0.3–0.7 | Expert estimate |
| Crown share: square | 0.4 | 0.2–0.6 | Expert estimate |
| Crown share: lawn | 0 | 0–0.05 | Expert estimate |
| Age coefficient of a young planting | 0.4 | 0.25–0.6 | Expert estimate |
| Cooling per 1 % of crown cover, °C | 0.05 | 0.03–0.08 | Generalised from [1, 2] |
| CO₂ absorption, kg per m² of crown a year | 1.0 | 0.55–1.8 | Recalculated from [3] |
| Pollutant removal, g per m² of crown a year | 10 | 5–15 | Generalised from [4] |
| Access radius, m | 300 | – | "3-30-300" rule [5] |
| Smallest green area that counts for access, m² | 0 | – | Model setting |
| Cell size, m | 1000 | – | INSPIRE grid |

*Crown share* is the part of a green area covered by tree crowns. The default for the type is used unless a green area has its own value. A mature planting has the age coefficient 1.

The parameters are stored in the database, and the administrator can change them through the API. Each calculated version of the city keeps a copy of the values it used.

## Current state of the city

### Preparing the green areas

1. Buildings and other land where nothing can be planted are cut out of every green area.
2. Each green area gets an effective crown share:

   ```math
   s = \text{crown share} \times \text{age coefficient}
   ```

3. Where green areas overlap, the one with the higher effective crown share is kept, so no land is counted twice.
4. The result is cut by the cell borders.

### Formulas

For a cell with area $A$, in m², and green pieces with areas $a_i$ and effective crown shares $s_i$:

| Indicator | Formula |
|---|---|
| Crown area, m² | $K = \sum a_i s_i$ |
| Greening share, % | $G = \sum a_i / A \times 100$ |
| Crown cover, % | $T = \min(100,\ K / A \times 100)$ |
| Access, % | $D = \text{buildings with access} / \text{all buildings} \times 100$ |
| Cooling, °C | $C = 0.05 \times T$ |
| CO₂ absorption, t/year | $Q = 1.0 \times K / 1000$ |
| Pollutant removal, t/year | $P = 10 \times K / 10^6$ |

$A$ is the area of the cell inside the city. A building belongs to the cell that contains its centre, and it has access if the straight-line distance to the nearest green area is at most 300 m. A cell without buildings has no access value.

**Example.** A cell of 1 km² has one mature park of 40,000 m² with the default crown share. Its crown area is 40,000 × 0.5 = 20,000 m². The greening share is 4 %, crown cover 2 %, cooling 0.1 °C, CO₂ absorption 20 t/year and pollutant removal 0.2 t/year.

## Forecast for new plantings

The user draws the plantings and chooses a type and an age for each. The crown share can be set by hand. A planting must have a valid shape, lie at least partly inside the city, contain some land where planting is possible and not overlap other plantings of the scenario. Parts outside the city and on buildings, roads, railways, water and parking are cut out automatically.

For each cell the model compares the plantings with the green areas that already exist:

| Land under the planting | Greening share | Crown area |
|---|---|---|
| Free land | Grows by the area | Grows by the area × the new crown share |
| Existing green area | Doesn't change | Grows only if the new crown share is higher, by the area × the difference |

The changes of crown cover, cooling, CO₂ and pollutants follow from the added crown area by the same formulas. Crown cover can't exceed 100 %. Buildings gain access if they had none and are within 300 m of a planting.

The forecast shows the change in every affected cell, and for the whole scenario:

- the totals: new green area, added crown area, buildings that gain access, CO₂ and pollutants. Cooling has no total, because temperatures of different cells can't be added up
- the effect per hectare of planting, which allows scenarios of different sizes to be compared
- the precision of each indicator

## Precision of the forecast

The coefficients are known only within a range, so every forecast has an error. It is estimated by the rules of the Guide to the Expression of Uncertainty in Measurement (GUM) [6].

1. The relative uncertainty of a parameter is half of its range divided by its value:

   ```math
   u = \frac{max - min}{2 \times value}
   ```

2. The uncertainties of all parameters used for an indicator are combined:

   ```math
   u_{total} = \sqrt{u_1^2 + u_2^2 + \dots}
   ```

3. The error of a change is $u_{total}$ × the change, and the precision is $(1 - u_{total}) \times 100$ %, but not less than 0.

| Indicator | Parameters that add uncertainty |
|---|---|
| Greening share, access | None: they depend only on the geometry |
| Crown cover | Crown share, if a planting uses the default; age coefficient, if a planting is young |
| Cooling, CO₂, pollutants | The same, and the coefficient of the indicator |

If the plantings have different types, the largest crown share uncertainty is used.

| Level | Relative uncertainty |
|---|---|
| High | Up to 0.15 |
| Medium | Up to 0.35 |
| Low | Above 0.35 |

**Example.** For a mature planting with the crown share set by hand, only the CO₂ coefficient is uncertain: (1.8 − 0.55) / (2 × 1.0) = 0.63. The precision of the CO₂ forecast is 37 %, which is low. The site shows this openly, because such coefficients really do differ that much between cities.

## Air quality

Air quality is measured, not forecast. The backend collects PM1, PM2.5 and PM10 every hour from the stations of [LUN Misto AIR](https://lun.ua/misto/air).

For the last day, month or year, PM2.5 and PM10 are averaged for each station. The value of a cell is the weighted average of the stations within 1500 m of its centre, and closer stations weigh more:

```math
w = \frac{1}{\max(d,\ 50)^2}
```

where $d$ is the distance in metres. A cell without stations nearby has no value. The daily and yearly values are also compared with the WHO guideline levels [7]: 15 and 5 µg/m³ for PM2.5, 45 and 15 µg/m³ for PM10.

The measurements don't affect the forecast. They help to see where better air is needed most.

## Bioindication

Lichens and mosses on tree trunks react to long-term pollution, so they add a living indicator to the calculated ones. The survey follows the idea of the lichen diversity value [8].

1. A volunteer finds a tree and places a grid of 20 squares on the trunk. For lichens they record each species and the number of squares it occupies, for mosses the number of squares with mosses.
2. The value of a tree is the sum of the squares over all lichen species, or the percentage of squares with mosses.
3. The administrator confirms or rejects each observation. The system marks trees near a cell border and possible duplicates.
4. The value of a cell is the median of its trees. At least 5 trees are needed.

Only confirmed observations of the last 12 months count, and only the latest one for the same tree. Trees with acidic and subneutral bark are shown separately, because different lichens grow on them.

A separate command checks how stable the results are: it repeats the calculation on 1,000 random samples of the trees in a cell and compares them with the full result. The command is described in [setup.md](setup.md#4-run-the-checks).

## Limits of the model

- **The coefficients are averages.** They come from studies of other cities and aren't adjusted to Uzhhorod. The cooling of a real place also depends on wind, water and buildings around it.
- **The results depend on OpenStreetMap.** A park or a building that isn't on the map isn't counted.
- **Crown shares are typical values for the type** unless a green area has its own. Individual trees, tree species and tree health aren't considered.
- **Access is a straight line,** not a walking route, and all green areas count, whatever their size.
- **The forecast has no time scale.** A planting is young or mature; its growth over the years isn't modelled.
- **The error estimate covers only the coefficients,** not mistakes in the map data.

## References

1. Bowler D. E. et al. Urban greening to cool towns and cities: A systematic review of the empirical evidence. *Landscape and Urban Planning*, 2010. <https://doi.org/10.1016/j.landurbplan.2010.05.006>
2. Ziter C. D. et al. Scale-dependent interactions between tree canopy cover and impervious surfaces reduce daytime urban heat during summer. *PNAS*, 2019. <https://doi.org/10.1073/pnas.1817561116>
3. Nowak D. J. et al. Carbon storage and sequestration by trees in urban and community areas of the United States. *Environmental Pollution*, 2013. <https://doi.org/10.1016/j.envpol.2013.03.019>
4. Nowak D. J., Crane D. E., Stevens J. C. Air pollution removal by urban trees and shrubs in the United States. *Urban Forestry & Urban Greening*, 2006. <https://doi.org/10.1016/j.ufug.2006.01.007>
5. Konijnendijk C. C. Evidence-based guidelines for greener, healthier, more resilient neighbourhoods: Introducing the 3–30–300 rule. *Journal of Forestry Research*, 2023. <https://doi.org/10.1007/s11676-022-01523-z>
6. ISO/IEC Guide 98-3:2008. Uncertainty of measurement – Part 3: Guide to the expression of uncertainty in measurement (GUM:1995).
7. WHO global air quality guidelines. Geneva: World Health Organization, 2021.
8. Asta J. et al. Mapping lichen diversity as an indicator of environmental quality. *Monitoring with Lichens – Monitoring Lichens*, 2002. <https://doi.org/10.1007/978-94-010-0423-7_19>
