export enum Level {
  Amateur = 'amateur',
  Hobbyist = 'hobbyist',
  Professional = 'professional',
}

const levels: Record<Level, string> = {
  [Level.Amateur]: 'Amateur',
  [Level.Hobbyist]: 'Hobbyist',
  [Level.Professional]: 'Professional',
}

export const levelOptions = Object.entries(levels).map(([value, label]) => ({
  value,
  label,
}))

export const getLevelLabel = (value: string) => {
  if (!(value in levels)) {
    return value
  }

  return levels[value as Level]
}

export enum Topic {
  Portrait = 'portrait',
  Wedding = 'wedding',
  Fashion = 'fashion',
  Event = 'event',
  Product = 'product',
  Food = 'food',
  Landscape = 'landscape',
  Nature = 'nature',
  RealEstate = 'real-estate',
  Boudoir = 'boudoir',
  Sports = 'sports',
}

const topics: Record<Topic, string> = {
  [Topic.Portrait]: 'Portrait',
  [Topic.Wedding]: 'Wedding',
  [Topic.Fashion]: 'Fashion',
  [Topic.Event]: 'Event',
  [Topic.Product]: 'Product',
  [Topic.Food]: 'Food',
  [Topic.Landscape]: 'Landscape',
  [Topic.Nature]: 'Nature',
  [Topic.RealEstate]: 'Real Estate',
  [Topic.Boudoir]: 'Boudoir',
  [Topic.Sports]: 'Sports',
}

export const topicOptions = Object.entries(topics).map(([value, label]) => ({
  value,
  label,
}))

export const getTopicLabel = (value: string) => {
  if (!(value in topics)) {
    return value
  }

  return topics[value as Topic]
}

export enum Style {
  Aerial = 'aerial',
  BlackAndWhite = 'black-and-white',
  Street = 'street',
  Studio = 'studio',
  Vintage = 'vintage',
  Minimalism = 'minimalism',
}

const styles: Record<Style, string> = {
  [Style.Aerial]: 'Aerial',
  [Style.BlackAndWhite]: 'Black & White',
  [Style.Street]: 'Street',
  [Style.Studio]: 'Studio',
  [Style.Vintage]: 'Vintage',
  [Style.Minimalism]: 'Minimalism',
}

export const styleOptions = Object.entries(styles).map(([value, label]) => ({
  value,
  label,
}))

export const getStyleLabel = (value: string) => {
  if (!(value in styles)) {
    return value
  }

  return styles[value as Style]
}
