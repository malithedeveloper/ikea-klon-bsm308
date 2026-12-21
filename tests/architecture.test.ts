// Atomic Design kurallarini kaynak kod uzerinde denetler.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const LAYERS = ['atoms', 'molecules', 'organisms'] as const
const read = (layer: string) =>
  readdirSync(join('components', layer)).map((file) => ({
    name: file.replace('.vue', ''),
    source: readFileSync(join('components', layer, file), 'utf8')
  }))
const layers = Object.fromEntries(LAYERS.map((layer) => [layer, read(layer)]))
const names = (layer: string) => (layers[layer] ?? []).map((component) => component.name)

const usesComponent = (source: string, name: string) => new RegExp(`<${name}[\\s/>]`).test(source)
const DATA_ACCESS = /use\w+Store\(|useApi|useFetch|useAsyncData|useFirebase|\$fetch/

describe('atomic design', () => {
  it.each(layers.atoms ?? [])('atom $name başka bileşene ve veriye bağlı değil', ({ source }) => {
    expect(LAYERS.flatMap(names).filter((name) => usesComponent(source, name))).toEqual([])
    expect(source).not.toMatch(DATA_ACCESS)
  })

  it.each(layers.molecules ?? [])('molekül $name organizma, store veya API kullanmıyor', ({ source }) => {
    expect(names('organisms').filter((name) => usesComponent(source, name))).toEqual([])
    expect(source).not.toMatch(DATA_ACCESS)
  })

  it('tüm bileşenler <script setup lang="ts"> kullanır ve açık any içermez', () => {
    for (const { name, source } of LAYERS.flatMap((layer) => layers[layer] ?? [])) {
      if (source.includes('<script')) expect(source, name).toContain('<script setup lang="ts"')
      expect(source, name).not.toMatch(/:\s*any\b|<any>|as any\b/)
    }
  })
})
