import type { Toast } from '~/types'

export function useToast() {
  const ui = useUiStore()
  type Link = Pick<Toast, 'linkLabel' | 'linkTo'>
  return {
    success: (message: string, link: Link = {}) => ui.pushToast({ message, variant: 'success', ...link }),
    info: (message: string, link: Link = {}) => ui.pushToast({ message, variant: 'info', ...link }),
    error: (message: string) => ui.pushToast({ message, variant: 'error' })
  }
}
