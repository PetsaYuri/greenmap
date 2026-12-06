'use client'

import { GeoJSON, Popup } from 'react-leaflet'
import '../styles/green-area.css'
import { GreenAreaPopup } from './green-area-popup'
import type { GreenAreaLayerProps } from './interfaces/green-area-layer-props.interface'

export function GreenAreaLayer({ greenAreas }: GreenAreaLayerProps) {
  return greenAreas.map((greenArea) => (
    <GeoJSON
      key={greenArea.properties.id}
      data={greenArea}
      style={{
        className: `green-area green-area-${greenArea.properties.type}`,
      }}
    >
      <Popup>
        <GreenAreaPopup properties={greenArea.properties} />
      </Popup>
    </GeoJSON>
  ))
}
