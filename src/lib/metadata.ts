import { Metadata } from 'next'

export const buildMetadata = (
  title: string,
  description: string,
  image?: string
): Metadata => ({
  title: title + ' | ClickIn',
  description: description,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://clickin.example/',
    title: title,
    description: description,
    siteName: 'ClickIn',
    images: {
      url: image ?? 'https://clickin.example/images/og.jpg',
      width: 1200,
      height: 1200,
      alt: 'ClickIn',
    },
  },
  twitter: {
    card: 'summary_large_image',
    site: '@clickin',
    title: title,
    description: description,
    images: image ?? 'https://clickin.example/images/og.jpg',
    creator: '@clickin',
  },
})
