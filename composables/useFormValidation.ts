import type { FormErrors } from '~/types'
import type { Validator } from '~/utils/validators'

export function useFormValidation<T extends Record<keyof T, string>>(
  form: T,
  rules: Partial<Record<keyof T, Validator[]>>
) {
  const errors = ref({}) as Ref<FormErrors<T>>

  const validateField = (field: keyof T): boolean => {
    const message = (rules[field] ?? []).map((rule) => rule(form[field])).find(Boolean) ?? ''
    errors.value = { ...errors.value, [field]: message }
    return !message
  }

  // every() ilk hatada dururdu; tum alanlarin hatasi birlikte gosterilsin diye once map kullanilir.
  const validate = (): boolean =>
    (Object.keys(rules) as (keyof T)[]).map(validateField).every(Boolean)

  const resetErrors = () => {
    errors.value = {}
  }

  return { errors, validate, validateField, resetErrors }
}
