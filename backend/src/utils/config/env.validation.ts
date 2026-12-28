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
  JWT_SECRET: Joi.string().min(32).required(),
  JWT_EXPIRES_IN_SECONDS: Joi.number().integer().positive().required(),
  AUTH_COOKIE_NAME: Joi.string().required(),
  AUTH_COOKIE_SECURE: Joi.boolean().required(),
  REFRESH_TOKEN_EXPIRES_IN_SECONDS: Joi.number()
    .integer()
    .positive()
    .required(),
  REFRESH_COOKIE_NAME: Joi.string().required(),
  REFRESH_COOKIE_PATH: Joi.string().required(),
  PASSWORD_MIN_LENGTH: Joi.number().integer().positive().required(),
  PASSWORD_MAX_LENGTH: Joi.number()
    .integer()
    .min(Joi.ref('PASSWORD_MIN_LENGTH'))
    .required(),
  ADMIN_EMAIL: Joi.string().email().required(),
  ADMIN_PASSWORD: Joi.string()
    .min(Joi.ref('PASSWORD_MIN_LENGTH'))
    .max(Joi.ref('PASSWORD_MAX_LENGTH'))
    .required(),
  SCENARIO_NAME_MAX_LENGTH: Joi.number().integer().positive().required(),
  AIR_QUALITY_STATIONS_URL: Joi.string().uri().required(),
  AIR_QUALITY_CITY: Joi.string().required(),
  AIR_QUALITY_COLLECTION_INTERVAL_SECONDS: Joi.number()
    .integer()
    .positive()
    .required(),
  AIR_QUALITY_REQUEST_TIMEOUT_MS: Joi.number().integer().positive().required(),
  AIR_QUALITY_MAX_CONCENTRATION: Joi.number().positive().required(),
  AIR_QUALITY_WHO_PM25_DAY: Joi.number().positive().required(),
  AIR_QUALITY_WHO_PM25_YEAR: Joi.number().positive().required(),
  AIR_QUALITY_WHO_PM10_DAY: Joi.number().positive().required(),
  AIR_QUALITY_WHO_PM10_YEAR: Joi.number().positive().required(),
  BIO_MAX_LOCATION_ACCURACY_METERS: Joi.number().positive().required(),
  BIO_MIN_TREES_PER_CELL: Joi.number().integer().positive().required(),
  BIO_OBSERVATION_PERIOD_MONTHS: Joi.number().integer().positive().required(),
  BIO_PLANNED_TREES_PER_CELL: Joi.number().integer().positive().required(),
  APP_TIME_ZONE: Joi.string().required(),
  REQUEST_BODY_LIMIT: Joi.string().required(),
  LOAD_ALL_CACHE_SECONDS: Joi.number().integer().min(0).required(),
})
