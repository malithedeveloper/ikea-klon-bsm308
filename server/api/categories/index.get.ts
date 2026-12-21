import type { Category } from '~/types'
import { getAllCategories } from '../../utils/catalog'

export default defineEventHandler((): Category[] => {
  return getAllCategories()
})
