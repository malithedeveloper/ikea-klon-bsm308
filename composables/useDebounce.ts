export function useDebounce<T>(source: Ref<T>, delay = 250): Readonly<Ref<T>> {
  const debounced = shallowRef(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = value
    }, delay)
  })
  onScopeDispose(() => clearTimeout(timer))

  return debounced
}
