import type { Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createApp } from '../server-api/app'
import { normalizeTurkish } from '../server-api/lib/catalog'
import { brands, categories, products } from '../server-api/lib/data'

let server: Server
let base = ''

beforeAll(async () => {
  await new Promise<void>((resolve) => {
    server = createApp().listen(0, () => resolve())
  })
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`
})

afterAll(() => {
  server.close()
})

const get = async (path: string) => {
  const response = await fetch(base + path)
  return { status: response.status, body: await response.json() }
}

describe('katalog verisi', () => {
  it('asgari ürün, kategori ve seri sayısını karşılar', () => {
    expect(products.length).toBeGreaterThanOrEqual(100)
    expect(categories.length).toBeGreaterThanOrEqual(10)
    expect(brands.length).toBeGreaterThanOrEqual(8)
  })

  it('kimlikler benzersizdir ve her kategori ile seride ürün vardır', () => {
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length)
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length)
    expect(categories.every((c) => c.productCount > 0)).toBe(true)
    expect(brands.every((b) => b.productCount > 0)).toBe(true)
  })
})

describe('GET uçları', () => {
  it.each([
    '/health', '/products', '/products/101', '/products/101/related', '/categories', '/categories/koltuklar',
    '/categories/koltuklar/products', '/brands', '/brands/billy', '/campaigns', '/campaigns/besta-indirimi',
    '/banners', '/search?q=masa', '/search/suggestions?q=masa', '/stores', '/stores/ankara-mamak', '/faqs'
  ])('%s 200 döner', async (path) => {
    const { status, body } = await get(path)
    expect(status).toBe(200)
    expect(body.data).toBeTruthy()
  })

  it.each(['/products/yok', '/categories/yok', '/brands/yok', '/campaigns/yok', '/stores/yok', '/yok', '/products?category=yok'])(
    '%s 404 ve hata zarfı döner',
    async (path) => {
      const { status, body } = await get(path)
      expect(status).toBe(404)
      expect(body.error.code).toBe('NOT_FOUND')
    }
  )

  it.each(['?sort=rastgele', '?page=0', '?pageSize=abc', '?minPrice=-5', '?minPrice=500&maxPrice=100', '?ids=abc'])(
    'geçersiz parametre 400 döner: %s',
    async (query) => {
      const { status, body } = await get(`/products${query}`)
      expect(status).toBe(400)
      expect(body.error.code).toBe('BAD_REQUEST')
    }
  )
})

describe('filtre, sıralama ve sayfalama', () => {
  it('fiyat aralığı ve sıralamayı birlikte uygular', async () => {
    const { body } = await get('/products?minPrice=1000&maxPrice=5000&sort=price-asc&pageSize=100')
    const prices: number[] = body.data.items.map((item: { price: number }) => item.price)
    expect(prices.length).toBeGreaterThan(0)
    expect(prices.every((price) => price >= 1000 && price <= 5000)).toBe(true)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
  })

  it('sayfalar tüm ürünleri tekrarsız kapsar', async () => {
    const first = await get('/products?pageSize=20')
    const ids: number[] = []
    for (let page = 1; page <= first.body.data.pagination.totalPages; page++) {
      const { body } = await get(`/products?pageSize=20&page=${page}`)
      ids.push(...body.data.items.map((item: { id: number }) => item.id))
    }
    expect(ids).toHaveLength(products.length)
    expect(new Set(ids).size).toBe(products.length)
  })

  it('ids yalnızca istenen ürünleri döndürür', async () => {
    const some = await get('/products?ids=101,205')
    expect(some.body.data.items.map((item: { id: number }) => item.id).sort()).toEqual([101, 205])
    const none = await get('/products?ids=')
    expect(none.body.data.items).toEqual([])
  })

  it('renk seçilince diğer renk seçeneklerini korur', async () => {
    const all = await get('/categories/koltuklar/products')
    const filtered = await get(`/categories/koltuklar/products?color=${encodeURIComponent('Gri')}`)
    expect(filtered.body.data.availableColors).toEqual(all.body.data.availableColors)
    expect(filtered.body.data.pagination.totalItems).toBeLessThan(all.body.data.pagination.totalItems)
  })
})

describe('Türkçe arama', () => {
  it('büyük İ, ı ve aksanlı harfleri eşler', () => {
    expect(normalizeTurkish('IŞIK İĞNE')).toBe('isik igne')
    expect(normalizeTurkish('BESTÅ')).toBe('besta')
  })

  it('seri adını ilk sıraya getirir', async () => {
    const { body } = await get('/search?q=besta')
    expect(body.data.items[0].series).toBe('BESTÅ')
  })
})
