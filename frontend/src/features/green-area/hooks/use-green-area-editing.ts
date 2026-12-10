import type { Polygon } from 'geojson'
import { useState } from 'react'
import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'

export function useGreenAreaEditing() {
  const [isDrawing, setIsDrawing] = useState(false)
  const [newGeometry, setNewGeometry] = useState<Polygon | null>(null)
  const [editedGreenArea, setEditedGreenArea] =
    useState<GreenAreaProperties | null>(null)

  const close = () => {
    setIsDrawing(false)
    setNewGeometry(null)
    setEditedGreenArea(null)
  }

  const startDrawing = () => {
    close()
    setIsDrawing(true)
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const finishDrawing = (geometry: Polygon) => {
    setIsDrawing(false)
    setNewGeometry(geometry)
  }

  const edit = (greenArea: GreenAreaProperties) => {
    close()
    setEditedGreenArea(greenArea)
  }

  return {
    isDrawing,
    newGeometry,
    editedGreenArea,
    isFormOpen: newGeometry !== null || editedGreenArea !== null,
    startDrawing,
    stopDrawing,
    finishDrawing,
    edit,
    close,
  }
}
