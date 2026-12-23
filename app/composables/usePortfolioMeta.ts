import { profile } from '~/content/portfolio'

export function usePortfolioMeta(
  title: string,
  description: string,
  image = '/rory-rinaldo.jpg',
  imageAlt = profile.name,
) {
  const origin = 'https://rynaldo-dev.vercel.app'
  const url = origin + useRoute().path
  useSeoMeta({
    title,
    description,
    author: profile.name,
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogUrl: url,
    ogImage: new URL(image, origin).href,
    ogImageAlt: imageAlt,
    twitterCard: 'summary',
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
