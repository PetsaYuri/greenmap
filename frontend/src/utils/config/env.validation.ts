import Joi from 'joi'

export const envValidationSchema = Joi.object({
  PORT: Joi.number().port().required(),
  BACKEND_URL: Joi.string().uri().required(),
  LOCALE_COOKIE_MAX_AGE_SECONDS: Joi.number().integer().positive().required(),
  SUPPORTED_LOCALES: Joi.string()
    .pattern(/^[a-z]{2}(,[a-z]{2})*$/)
    .required(),
  DEFAULT_LOCALE: Joi.string()
    .pattern(/^[a-z]{2}$/)
    .valid(Joi.in('SUPPORTED_LOCALES', { adjust: (value) => value.split(',') }))
    .required(),
  NEXT_PUBLIC_API_BASE_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_CITIES_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_GREEN_AREAS_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_GREEN_AREAS_PAGE_SIZE: Joi.number()
    .integer()
    .positive()
    .required(),
  NEXT_PUBLIC_API_BUILDINGS_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_BUILDINGS_PAGE_SIZE: Joi.number()
    .integer()
    .positive()
    .required(),
  NEXT_PUBLIC_API_CONTEXT_OBJECTS_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_CONTEXT_OBJECTS_PAGE_SIZE: Joi.number()
    .integer()
    .positive()
    .required(),
  NEXT_PUBLIC_API_CELLS_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_CELLS_PAGE_SIZE: Joi.number().integer().positive().required(),
  NEXT_PUBLIC_API_SCENARIO_CALCULATION_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_REGISTRATION_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_LOGIN_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_LOGOUT_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_REFRESH_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_PROFILE_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_CURRENT_BASELINE_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_INCREMENTAL_BASELINE_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_RECALCULATION_TIMEOUT_MS: Joi.number()
    .integer()
    .positive()
    .required(),
  NEXT_PUBLIC_API_AIR_QUALITY_CELLS_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_AIR_STATIONS_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_TREE_SPECIES_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_OBSERVATIONS_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_BIO_CELLS_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_SCENARIOS_PATH: Joi.string()
    .pattern(/^\/\S+$/)
    .required(),
  NEXT_PUBLIC_API_SCENARIOS_PAGE_SIZE: Joi.number()
    .integer()
    .positive()
    .required(),
  NEXT_PUBLIC_SCENARIO_NAME_MAX_LENGTH: Joi.number()
    .integer()
    .positive()
    .required(),
  NEXT_PUBLIC_SCENARIO_CALCULATION_DELAY_MS: Joi.number()
    .integer()
    .min(0)
    .required(),
  NEXT_PUBLIC_MAP_ATTRIBUTION: Joi.string().required(),
  NEXT_PUBLIC_MAP_CENTER: Joi.string()
    .pattern(/^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/)
    .required(),
  NEXT_PUBLIC_MAP_ZOOM: Joi.number().integer().min(1).max(19).required(),
  NEXT_PUBLIC_MAP_BUILDINGS_PANE_Z_INDEX: Joi.number()
    .integer()
    .positive()
    .required(),
  NEXT_PUBLIC_MAP_CONTEXT_OBJECTS_PANE_Z_INDEX: Joi.number()
    .integer()
    .positive()
    .less(Joi.ref('NEXT_PUBLIC_MAP_BUILDINGS_PANE_Z_INDEX'))
    .required(),
  NEXT_PUBLIC_MAP_CELLS_PANE_Z_INDEX: Joi.number()
    .integer()
    .positive()
    .greater(Joi.ref('NEXT_PUBLIC_MAP_BUILDINGS_PANE_Z_INDEX'))
    .required(),
  NEXT_PUBLIC_MAP_PLANTABLE_AREAS_PANE_Z_INDEX: Joi.number()
    .integer()
    .positive()
    .greater(Joi.ref('NEXT_PUBLIC_MAP_CELLS_PANE_Z_INDEX'))
    .required(),
  NEXT_PUBLIC_MAP_PLANTINGS_PANE_Z_INDEX: Joi.number()
    .integer()
    .positive()
    .greater(Joi.ref('NEXT_PUBLIC_MAP_PLANTABLE_AREAS_PANE_Z_INDEX'))
    .required(),
  NEXT_PUBLIC_API_REQUEST_TIMEOUT_MS: Joi.number()
    .integer()
    .positive()
    .required(),
  NEXT_PUBLIC_API_LOAD_ALL_TIMEOUT_MS: Joi.number()
    .integer()
    .min(Joi.ref('NEXT_PUBLIC_API_REQUEST_TIMEOUT_MS'))
    .max(Joi.ref('NEXT_PUBLIC_API_RECALCULATION_TIMEOUT_MS'))
    .required(),
})
