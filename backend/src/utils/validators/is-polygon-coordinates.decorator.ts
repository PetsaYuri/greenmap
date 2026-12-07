import {
  buildMessage,
  ValidateBy,
  type ValidationOptions,
} from 'class-validator'
import { isPolygonCoordinates } from '../functions/is-polygon-coordinates.js'

export function IsPolygonCoordinates(
  validationOptions?: ValidationOptions,
): PropertyDecorator {
  return ValidateBy(
    {
      name: 'isPolygonCoordinates',
      validator: {
        validate: (value: unknown) => isPolygonCoordinates(value),
        defaultMessage: buildMessage(
          (eachPrefix) =>
            `${eachPrefix}$property must be closed rings of at least 4 [longitude, latitude] positions`,
          validationOptions,
        ),
      },
    },
    validationOptions,
  )
}
