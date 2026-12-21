// Firebase'de tutulan, kullaniciya ozel verinin tipleri.

export interface CartItem {
  productId: number
  slug: string
  series: string
  name: string
  subtitle: string
  price: number
  originalPrice: number | null
  image: string
  selectedColor: string
  quantity: number
  stock: number
}

export interface UserProfile {
  uid: string
  firstName: string
  lastName: string
  email: string
  phone: string
  memberNo: string
  createdAt: string
}

export interface Address {
  id: string
  userId: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
}

export type AddressInput = Omit<Address, 'id' | 'userId'>

export type ShippingMethodId = 'standard' | 'express' | 'pickup'

export interface ShippingMethod {
  id: ShippingMethodId
  title: string
  description: string
  fee: number
}

export type OrderStatus = 'received' | 'preparing' | 'shipped' | 'delivered'

export interface OrderTotals {
  itemCount: number
  subtotal: number
  shippingFee: number
  grandTotal: number
}

export interface Order {
  id: string
  userId: string
  code: string
  createdAt: string
  status: OrderStatus
  items: CartItem[]
  address: AddressInput
  shippingMethod: ShippingMethodId
  cardLastFour: string
  installments: number
  totals: OrderTotals
}

export type OrderInput = Omit<Order, 'id' | 'userId' | 'createdAt' | 'status' | 'code'>

export interface Review {
  id: string
  userId: string
  productId: number
  productName: string
  authorName: string
  rating: number
  comment: string
  createdAt: string
}

export type ReviewInput = Pick<Review, 'productId' | 'productName' | 'rating' | 'comment'>
