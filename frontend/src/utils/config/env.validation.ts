import Joi from 'joi'

export const envValidationSchema = Joi.object({
  PORT: Joi.number().port().required(),
  BACKEND_URL: Joi.string().uri().required(),
  NEXT_PUBLIC_API_BASE_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_CITIES_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_MAP_ATTRIBUTION: Joi.string().required(),
  NEXT_PUBLIC_MAP_CENTER: Joi.string()
    .pattern(/^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/)
    .required(),
  NEXT_PUBLIC_MAP_ZOOM: Joi.number().integer().min(1).max(19).required(),
  NEXT_PUBLIC_API_REQUEST_TIMEOUT_MS: Joi.number()
    .integer()
    .positive()
    .required(),
})
