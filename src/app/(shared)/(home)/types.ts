export interface User {
  username: string
  image: string
  name: string
}

export interface Shot {
  id: string
  url: string
}

export interface HomePageData {
  users: User[]
  shots: Shot[]
}
