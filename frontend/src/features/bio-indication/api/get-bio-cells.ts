import type { BarkGroup } from '@/shared/enums/bark-group'
import type { BioCells } from '@/shared/interfaces/bio-cells.interface'
import { fetchData } from '@/utils/api/fetch-data'

const BIO_CELLS_PATH = process.env.NEXT_PUBLIC_API_BIO_CELLS_PATH!

export async function getBioCells(barkGroup: BarkGroup): Promise<BioCells> {
  const { data } = await fetchData<BioCells>(BIO_CELLS_PATH, {
    bark_group: barkGroup,
  })

  return data
}
