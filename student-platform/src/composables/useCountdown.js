import { computed, onUnmounted, ref } from 'vue'

export function useCountdown() {
  const seconds = ref(0)
  const running = ref(false)
  let deadline = 0
  let interval

  function update() {
    seconds.value = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
    if (!seconds.value) stop()
  }
  function stop() {
    clearInterval(interval)
    running.value = false
  }
  function toggle() {
    if (running.value) {
      update()
      stop()
    } else if (seconds.value) {
      deadline = Date.now() + seconds.value * 1000
      interval = setInterval(update, 200)
      running.value = true
    }
  }
  function reset(minutes) {
    stop()
    seconds.value = minutes * 60
  }
  onUnmounted(stop)
  const display = computed(() => {
    const minutes = Math.floor(seconds.value / 60)
    return minutes + ':' + String(seconds.value % 60).padStart(2, '0')
  })
  return { running, seconds, display, toggle, reset }
}
