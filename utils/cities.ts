export const TURKEY_CITIES: Record<string, string[]> = {
  'İstanbul': ['Ümraniye', 'Bayrampaşa', 'Kartal', 'Beşiktaş', 'Kadıköy'],
  'Ankara': ['Mamak', 'Çankaya', 'Yenimahalle'],
  'İzmir': ['Bornova', 'Karşıyaka', 'Konak'],
  'Bursa': ['Osmangazi', 'Nilüfer'],
  'Antalya': ['Kepez', 'Muratpaşa'],
  'Kocaeli': ['İzmit', 'Gebze'],
  'Sakarya': ['Serdivan', 'Adapazarı']
}

export const CITY_NAMES = Object.keys(TURKEY_CITIES)

export const districtsOf = (city: string): string[] => TURKEY_CITIES[city] ?? []
