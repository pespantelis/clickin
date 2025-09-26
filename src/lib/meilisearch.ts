import { Level as PhotographerLevel } from '@/lib/photographer'
import { nameof } from '@/lib/utils'

type Sort<T> = `${Extract<keyof T, string>}:${'desc' | 'asc'}`

const index = <T>(name: string, sort: Sort<T>[]) => {
  if (sort.length) {
    return [name, sort.join(',')].join(':')
  }
  return name
}

export const photographersIndex = (...sort: Sort<Photographer>[]) =>
  index('photographers', sort)

export const shotsIndex = (...sort: Sort<Shot>[]) => index('shots', sort)

export type Photographer = {
  id: string
  name: string
  username: string
  image: string
  level: PhotographerLevel
  location: string
  tfp: boolean
  totalShots: number
  sampleShots: string[]
  topics: string[]
  styles: string[]
}

export type Shot = {
  id: string
  userId: string
  username: string
  image: string
  url: string
  createdAt: number
  tags: string[]
}

export const photographerAttr = nameof<Photographer>
export const shotAttr = nameof<Shot>
