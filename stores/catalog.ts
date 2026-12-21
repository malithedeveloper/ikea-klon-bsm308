import type { Brand, Campaign, Category } from '~/types'

// Menu, alt bilgi ve filtrelerin ortak kullandigi, seyrek degisen katalog listeleri.
export const useCatalogStore = defineStore('catalog', () => {
  const api = useApi()
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const campaigns = ref<Campaign[]>([])
  const failed = ref(false)

  const loaded = computed(() => categories.value.length > 0)

  const load = async () => {
    if (loaded.value) return
    try {
      const [categoryList, brandList, campaignList] = await Promise.all([
        api<Category[]>('/categories'),
        api<Brand[]>('/brands'),
        api<Campaign[]>('/campaigns')
      ])
      categories.value = categoryList
      brands.value = brandList
      campaigns.value = campaignList
      failed.value = false
    } catch {
      failed.value = true
    }
  }

  const categoryBySlug = (slug: string) => categories.value.find((category) => category.slug === slug)

  return { categories, brands, campaigns, failed, loaded, load, categoryBySlug }
})
