export enum Tag {
  Landscape = 'landscape',
  Portrait = 'portrait',
  Street = 'street',
  Wildlife = 'wildlife',
  Travel = 'travel',
  Architecture = 'architecture',
  Sports = 'sports',
  Event = 'event',
  Macro = 'macro',
  Fashion = 'fashion',
  Aerial = 'aerial',
  Underwater = 'underwater',
  Nature = 'nature',
  Animal = 'animal',
  City = 'city',
  Sea = 'sea',
  Mountain = 'mountain',
  Sky = 'sky',
  Food = 'food',
  Urban = 'urban',
  Sightseeing = 'sightseeing',
  Pet = 'pet',
  Car = 'car',
  Building = 'building',
  Sunset = 'sunset',
  BlackAndWhite = 'black-and-white',
  Minimalism = 'minimalism',
  Vintage = 'vintage',
  Lifestyle = 'lifestyle',
  Action = 'action',
  Cinematic = 'cinematic',
  Boudoir = 'boudoir',
  Adventure = 'adventure',
  Reflection = 'reflection',
  Concert = 'concert',
  Festival = 'festival',
  Birthday = 'birthday',
  Wedding = 'wedding',
  Baptism = 'baptism',
  Graduation = 'graduation',
}

export const categorizedTags: Record<string, Partial<Record<Tag, string>>> = {
  'General Tags': {
    [Tag.Landscape]: 'Landscape',
    [Tag.Portrait]: 'Portrait',
    [Tag.Street]: 'Street',
    [Tag.Wildlife]: 'Wildlife',
    [Tag.Travel]: 'Travel',
    [Tag.Architecture]: 'Architecture',
    [Tag.Sports]: 'Sports',
    [Tag.Event]: 'Event',
    [Tag.Macro]: 'Macro',
    [Tag.Fashion]: 'Fashion',
    [Tag.Aerial]: 'Aerial',
    [Tag.Underwater]: 'Underwater',
  },
  'Specific Subjects': {
    [Tag.Nature]: 'Nature',
    [Tag.Animal]: 'Animal',
    [Tag.City]: 'City',
    [Tag.Sea]: 'Sea',
    [Tag.Mountain]: 'Mountain',
    [Tag.Sky]: 'Sky',
    [Tag.Food]: 'Food',
    [Tag.Urban]: 'Urban',
    [Tag.Sightseeing]: 'Sightseeing',
    [Tag.Pet]: 'Pet',
    [Tag.Car]: 'Car',
    [Tag.Building]: 'Building',
    [Tag.Sunset]: 'Sunset',
  },
  'Photography Styles': {
    [Tag.BlackAndWhite]: 'Black & White',
    [Tag.Minimalism]: 'Minimalism',
    [Tag.Vintage]: 'Vintage',
    [Tag.Lifestyle]: 'Lifestyle',
    [Tag.Action]: 'Action',
    [Tag.Cinematic]: 'Cinematic',
    [Tag.Boudoir]: 'Boudoir',
    [Tag.Adventure]: 'Adventure',
    [Tag.Reflection]: 'Reflection',
  },
  'Event Tags': {
    [Tag.Concert]: 'Concert',
    [Tag.Festival]: 'Festival',
    [Tag.Birthday]: 'Birthday',
    [Tag.Wedding]: 'Wedding',
    [Tag.Baptism]: 'Baptism',
    [Tag.Graduation]: 'Graduation',
  },
}

const tags: Record<Tag, string> = Object.entries(categorizedTags).reduce(
  (acc, [, categoryTags]) => ({ ...acc, ...categoryTags }),
  {} as Record<Tag, string>
)

export const getTagLabel = (value: string) => {
  if (!(value in tags)) {
    return value
  }

  return tags[value as Tag]
}
