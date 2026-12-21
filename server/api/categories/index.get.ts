import type { Category } from '../../../shared/types'
import { getAllCategories } from '../../utils/catalog'

export default defineEventHandler((): Category[] => {
  return getAllCategories()
})
