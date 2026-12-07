import Joi from 'joi'

export const envValidationSchema = Joi.object({
  PORT: Joi.number().port().required(),
  FRONTEND_URL: Joi.string().uri().required(),
  POSTGRES_HOST: Joi.string().required(),
  POSTGRES_PORT: Joi.number().port().required(),
  POSTGRES_USER: Joi.string().required(),
  POSTGRES_PASSWORD: Joi.string().required(),
  POSTGRES_DB: Joi.string().required(),
  CITY_OSM_RELATION_ID: Joi.number().integer().positive().required(),
  GEODATA_FILE: Joi.string().required(),
  GEODATA_LINES_FILE: Joi.string().required(),
  BUILDINGS_IMPORT_BATCH_SIZE: Joi.number()
    .integer()
    .min(1)
    .max(16000)
    .required(),
  CONTEXT_IMPORT_BATCH_SIZE: Joi.number()
    .integer()
    .min(1)
    .max(10000)
    .required(),
  APP_PAGINATION_EXCLUDED_PATHS: Joi.string().required(),
})
