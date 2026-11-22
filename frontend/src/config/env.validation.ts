import Joi from 'joi'

export const envValidationSchema = Joi.object({
  PORT: Joi.number().port().required(),
  BACKEND_URL: Joi.string().uri().required(),
})
