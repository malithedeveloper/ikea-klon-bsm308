import type { OrderStatus } from '~/types'

const dateFormatter = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })

export const formatDate = (iso: string): string => dateFormatter.format(new Date(iso))

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  received: 'Sipariş alındı',
  preparing: 'Hazırlanıyor',
  shipped: 'Kargoda',
  delivered: 'Teslim edildi'
}
