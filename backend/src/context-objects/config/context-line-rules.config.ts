import { ContextCategory } from '../../shared/enums/context-category.js'
import type { ContextLineRule } from '../interfaces/context-line-rule.interface.js'

export const CONTEXT_LINE_RULES: Record<
  string,
  Record<string, ContextLineRule>
> = {
  highway: {
    motorway: { category: ContextCategory.ROAD, widthMeters: 15 },
    motorway_link: { category: ContextCategory.ROAD, widthMeters: 3.75 },
    trunk: { category: ContextCategory.ROAD, widthMeters: 15 },
    trunk_link: { category: ContextCategory.ROAD, widthMeters: 3.75 },
    primary: { category: ContextCategory.ROAD, widthMeters: 6 },
    primary_link: { category: ContextCategory.ROAD, widthMeters: 3 },
    secondary: { category: ContextCategory.ROAD, widthMeters: 6 },
    secondary_link: { category: ContextCategory.ROAD, widthMeters: 3 },
    tertiary: { category: ContextCategory.ROAD, widthMeters: 6 },
    tertiary_link: { category: ContextCategory.ROAD, widthMeters: 3 },
    unclassified: { category: ContextCategory.ROAD, widthMeters: 6 },
    residential: { category: ContextCategory.ROAD, widthMeters: 6 },
    living_street: { category: ContextCategory.ROAD, widthMeters: 6 },
    service: { category: ContextCategory.ROAD, widthMeters: 4 },
    pedestrian: { category: ContextCategory.ROAD, widthMeters: 4 },
    track: { category: ContextCategory.ROAD, widthMeters: 3 },
    footway: { category: ContextCategory.ROAD, widthMeters: 2 },
    cycleway: { category: ContextCategory.ROAD, widthMeters: 2 },
    steps: { category: ContextCategory.ROAD, widthMeters: 2 },
    path: { category: ContextCategory.ROAD, widthMeters: 1.5 },
  },
  railway: {
    rail: { category: ContextCategory.RAILWAY, widthMeters: 6 },
    narrow_gauge: { category: ContextCategory.RAILWAY, widthMeters: 4 },
    tram: { category: ContextCategory.RAILWAY, widthMeters: 4 },
    light_rail: { category: ContextCategory.RAILWAY, widthMeters: 4 },
  },
  waterway: {
    river: { category: ContextCategory.WATER, widthMeters: 10 },
    canal: { category: ContextCategory.WATER, widthMeters: 6 },
    stream: { category: ContextCategory.WATER, widthMeters: 3 },
    drain: { category: ContextCategory.WATER, widthMeters: 2 },
    ditch: { category: ContextCategory.WATER, widthMeters: 2 },
  },
}
