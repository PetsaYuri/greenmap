'use client'

import { GeoJSON, Popup } from 'react-leaflet'
import '../styles/green-area.css'
import { GreenAreaPopup } from './green-area-popup'
import type { GreenAreaLayerProps } from './interfaces/green-area-layer-props.interface'

export function GreenAreaLayer({
  greenAreas,
  actions,
  arePopupsDisabled = false,
}: GreenAreaLayerProps) {
  return greenAreas.map((greenArea) => (
    <GeoJSON
      key={`${greenArea.properties.id}-${greenArea.properties.type}`}
      data={greenArea}
      style={{
        className: `green-area green-area-${greenArea.properties.type}`,
      }}
    >
      {!arePopupsDisabled && (
        <Popup>
          <GreenAreaPopup properties={greenArea.properties} actions={actions} />
        </Popup>
      )}
    </GeoJSON>
  ))
}
