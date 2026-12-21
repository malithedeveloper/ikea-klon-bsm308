import type { ApiResponse } from '~/types'

export type ApiQuery = Record<string, string | number | boolean>

export function useApi() {
  const config = useRuntimeConfig()
  const baseURL = import.meta.server ? config.apiBase : config.public.apiBase

  return async <T>(path: string, query: ApiQuery = {}): Promise<T> => {
    const response = await $fetch<ApiResponse<T>>(path, { baseURL, query })
    return response.data
  }
}

// SSR'da sunucuda ceker, istemcide payload'dan okur. path veya query degisince yeniden ceker;
// anahtar sabit kaldigi icin yeni veri gelene kadar eski liste ekranda durur.
export function useApiData<T>(path: MaybeRefOrGetter<string>, query: MaybeRefOrGetter<ApiQuery> = {}) {
  const api = useApi()
  const key = `api:${toValue(path)}:${JSON.stringify(toValue(query))}`
  return useAsyncData<T>(key, () => api<T>(toValue(path), toValue(query)), {
    watch: [() => toValue(path), () => JSON.stringify(toValue(query))]
  })
}
