export function useEscapeKey(isActive: () => boolean, onEscape: () => void) {
  const handle = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isActive()) onEscape()
  }
  onMounted(() => window.addEventListener('keydown', handle))
  onUnmounted(() => window.removeEventListener('keydown', handle))
}
