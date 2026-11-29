import { beforeEach, describe, expect, it, jest } from '@jest/globals'
import { BadRequestException, NotFoundException } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import { getRepositoryToken } from '@nestjs/typeorm'
import { UpdateModelParamDto } from '../../src/model-params/dto/update-model-param.dto.js'
import { ModelParam } from '../../src/model-params/model-param.entity.js'
import { ModelParamsMapper } from '../../src/model-params/model-params.mapper.js'
import { ModelParamsService } from '../../src/model-params/model-params.service.js'

const key = 'crown_share.park'

const createParam = (): ModelParam => ({
  key,
  value: 0.5,
  minValue: 0.3,
  maxValue: 0.7,
  description: 'Park crown share',
})

const repository = {
  find: jest.fn<(options: object) => Promise<ModelParam[]>>(),
  findOneBy: jest.fn<(where: { key: string }) => Promise<ModelParam | null>>(),
  merge:
    jest.fn<(param: ModelParam, changes: UpdateModelParamDto) => ModelParam>(),
  save: jest.fn<(param: ModelParam) => Promise<ModelParam>>(),
}

function mockUpdate(changes: UpdateModelParamDto) {
  const stored = createParam()
  const merged = { ...stored, ...changes } as ModelParam
  repository.findOneBy.mockResolvedValue(stored)
  repository.merge.mockReturnValue(merged)
  repository.save.mockResolvedValue(merged)
  return { stored, merged }
}

describe('ModelParamsService', () => {
  let service: ModelParamsService

  beforeEach(async () => {
    jest.resetAllMocks()
    const module = await Test.createTestingModule({
      providers: [
        ModelParamsService,
        ModelParamsMapper,
        { provide: getRepositoryToken(ModelParam), useValue: repository },
      ],
    }).compile()
    service = module.get(ModelParamsService)
  })

  describe('findAll', () => {
    it('returns the parameters sorted by key and without ranges', async () => {
      repository.find.mockResolvedValue([createParam()])

      await expect(service.findAll()).resolves.toStrictEqual([
        { key, value: 0.5, description: 'Park crown share' },
      ])
      expect(repository.find).toHaveBeenCalledWith({ order: { key: 'ASC' } })
    })
  })

  describe('findByKey', () => {
    it('returns one parameter without ranges', async () => {
      repository.findOneBy.mockResolvedValue(createParam())

      await expect(service.findByKey(key)).resolves.toStrictEqual({
        key,
        value: 0.5,
        description: 'Park crown share',
      })
      expect(repository.findOneBy).toHaveBeenCalledWith({ key })
    })

    it('throws when the key is unknown', async () => {
      repository.findOneBy.mockResolvedValue(null)

      await expect(service.findByKey('unknown')).rejects.toThrow(
        NotFoundException,
      )
    })
  })

  describe('update', () => {
    it('merges the changes and saves the result', async () => {
      const changes = { value: 0.6 }
      const { stored, merged } = mockUpdate(changes)

      await expect(service.update(key, changes)).resolves.toBe(merged)
      expect(repository.merge).toHaveBeenCalledWith(stored, changes)
      expect(repository.save).toHaveBeenCalledWith(merged)
    })

    it.each([0.3, 0.7])(
      'accepts a value equal to a bound: %p',
      async (value) => {
        const { merged } = mockUpdate({ value })

        await expect(service.update(key, { value })).resolves.toBe(merged)
      },
    )

    it.each([
      { value: 0.2 },
      { value: 0.8 },
      { minValue: 0.6 },
      { maxValue: 0.4 },
    ])('rejects a value outside the range: %p', async (changes) => {
      mockUpdate(changes)

      await expect(service.update(key, changes)).rejects.toThrow(
        BadRequestException,
      )
      expect(repository.save).not.toHaveBeenCalled()
    })

    it.each([{ minValue: null }, { maxValue: null }])(
      'rejects a single bound: %p',
      async (changes) => {
        mockUpdate(changes)

        await expect(service.update(key, changes)).rejects.toThrow(
          BadRequestException,
        )
        expect(repository.save).not.toHaveBeenCalled()
      },
    )

    it('accepts removing both bounds', async () => {
      const changes = { minValue: null, maxValue: null }
      const { merged } = mockUpdate(changes)

      await expect(service.update(key, changes)).resolves.toBe(merged)
    })

    it('throws when the key is unknown', async () => {
      repository.findOneBy.mockResolvedValue(null)

      await expect(service.update('unknown', { value: 1 })).rejects.toThrow(
        NotFoundException,
      )
      expect(repository.save).not.toHaveBeenCalled()
    })
  })
})
