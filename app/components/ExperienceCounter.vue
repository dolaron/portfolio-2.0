<template>
  <div class="counter">
    {{ label }}
    <div><strong>{{ formatted }}</strong> <small>(yrs:mos)</small></div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ months: number | null, label: string }>()
const current = ref(props.months)
const pad = (n: number) => String(n).padStart(2, '0')
const formatted = computed(() => {
  if (current.value === null) return '--:--'
  const months = Math.round(current.value)
  return `${pad(Math.floor(months / 12))}:${pad(months % 12)}`
})

watch(() => props.months, (end, _, cleanup) => {
  const start = current.value
  if (start === null || end === null || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    current.value = end
    return
  }
  const began = performance.now()
  let frame = requestAnimationFrame(tick)
  function tick(now: number) {
    const t = Math.min(1, Math.max(0, now - began) / 350)
    current.value = start! + (end! - start!) * t
    if (t < 1) frame = requestAnimationFrame(tick)
  }
  cleanup(() => cancelAnimationFrame(frame))
})
</script>

<style scoped>
.counter { font-size: .86em; white-space: nowrap; }
.counter div { color: var(--menu-fg); display: flex; align-items: center; gap: .45em; }
strong {
  font-size: var(--digits);
  line-height: 1.22;
  letter-spacing: -.025em;
  font-variant-numeric: tabular-nums;
}
small { font: .76em/1.3 var(--font-mono); }
@media (max-width: 480px) {
  .counter div { flex-direction: column; align-items: flex-start; gap: .1em; }
  small { font-size: 11px; }
}
</style>
