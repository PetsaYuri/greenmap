import {
  PHOTO_MAX_SIDE_PIXELS,
  PHOTO_MIME_TYPE,
  PHOTO_QUALITY,
} from '../constants/photo-format'

export async function toPhotoDataUrl(file: File): Promise<string> {
  const image = await createImageBitmap(file)
  const scale = Math.min(
    1,
    PHOTO_MAX_SIDE_PIXELS / Math.max(image.width, image.height),
  )
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.width * scale)
  canvas.height = Math.round(image.height * scale)
  canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height)
  image.close()

  return canvas.toDataURL(PHOTO_MIME_TYPE, PHOTO_QUALITY)
}
