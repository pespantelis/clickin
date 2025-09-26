const Routes = {
  home: '/',
  about: '/about',
  explore: '/explore',
  inspiration: '/inspiration',
  marketplace: '/marketplace',
  spotlights: '/spotlights',
  profile: (username: string) => `/${username}`,
  shot: (id: string) => `/shots/${id}`,
  help: '/help',
  contact: '/contact',
  signIn: '/sign-in',
  signUp: '/sign-up',
  terms: '/terms',
  privacy: '/privacy',
  upload: '/upload',
  settings: '/settings',
  linksSettings: '/settings/links',
  accountSettings: '/settings/account',
  workSettings: '/settings/work',
}

export default Routes
