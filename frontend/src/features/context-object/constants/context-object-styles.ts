import type { PathOptions } from 'leaflet'
import { ContextCategory } from '@/shared/enums/context-category'

export const CONTEXT_OBJECT_STYLES: Record<ContextCategory, PathOptions> = {
  [ContextCategory.OTHER]: {
    stroke: false,
    fillColor: '#e2dccf',
    fillOpacity: 1,
  },
  [ContextCategory.WATER]: {
    stroke: false,
    fillColor: '#aad3df',
    fillOpacity: 1,
  },
  [ContextCategory.PARKING]: {
    stroke: false,
    fillColor: '#dcdcdc',
    fillOpacity: 1,
  },
  [ContextCategory.RAILWAY]: {
    stroke: false,
    fillColor: '#9b9b9b',
    fillOpacity: 1,
  },
  [ContextCategory.ROAD]: {
    stroke: false,
    fillColor: '#ffffff',
    fillOpacity: 1,
  },
}
