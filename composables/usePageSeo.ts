interface PageSeo {
  title: string
  description: string
  image?: string
}

export function usePageSeo(source: MaybeRefOrGetter<PageSeo>) {
  useSeoMeta({
    title: () => toValue(source).title,
    description: () => toValue(source).description,
    ogTitle: () => toValue(source).title,
    ogDescription: () => toValue(source).description,
    ogImage: () => toValue(source).image ?? '/ikea-assets/home/hero-besta.jpg',
    ogType: 'website',
    ogLocale: 'tr_TR'
  })
}
