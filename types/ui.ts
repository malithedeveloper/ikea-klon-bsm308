// Yalnizca arayuzde kullanilan tipler.

export interface BreadcrumbItem {
  label: string
  to?: string
}

export type ToastVariant = 'info' | 'success' | 'error'

export interface Toast {
  id: number
  message: string
  variant: ToastVariant
  linkLabel?: string
  linkTo?: string
}

export interface SelectOption<T extends string = string> {
  value: T
  label: string
}

export type FormErrors<T> = Partial<Record<keyof T, string>>
