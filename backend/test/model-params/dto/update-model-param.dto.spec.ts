import { describe, expect, it } from '@jest/globals'
import { ValidationPipe } from '@nestjs/common'
import { UpdateModelParamDto } from '../../../src/model-params/dto/update-model-param.dto.js'

const pipe = new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
})

const validate = (body: object) =>
  pipe.transform(body, { type: 'body', metatype: UpdateModelParamDto })

const numberFields = ['value', 'minValue', 'maxValue']

describe('UpdateModelParamDto', () => {
  it.each([
    {},
    { value: 0 },
    { value: Number.MAX_SAFE_INTEGER },
    { value: 0.5, minValue: 0.3, maxValue: 0.7, description: 'Crown share' },
    { minValue: null, maxValue: null },
    { description: null },
    { description: 'a'.repeat(255) },
  ])('accepts %j', async (body) => {
    await expect(validate(body)).resolves.toEqual(body)
  })

  describe.each(numberFields)('%s', (field) => {
    it.each([-1, Number.MAX_SAFE_INTEGER + 1, Infinity, NaN, '1', true])(
      'rejects %p',
      async (input) => {
        await expectRejected({ [field]: input }, field)
      },
    )
  })

  it('rejects a null value', async () => {
    await expectRejected({ value: null }, 'value')
  })

  it.each(['a'.repeat(256), 1])(
    'rejects an invalid description',
    async (description) => {
      await expectRejected({ description }, 'description')
    },
  )

  it('rejects an unknown field', async () => {
    await expectRejected({ key: 'crown_share.park' }, 'key')
  })
})

async function expectRejected(body: object, field: string) {
  await expect(validate(body)).rejects.toMatchObject({
    status: 400,
    response: {
      message: expect.arrayContaining([expect.stringContaining(field)]),
    },
  })
}
