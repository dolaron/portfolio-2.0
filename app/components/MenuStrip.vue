<template>
  <nav class="ticker" aria-label="Kategorie" @pointerdown="startSwipe" @pointerup="endSwipe"
    @click.capture="guardClick">
    <div class="ticker-track" :style="{ transform: `translate3d(${-fraction * 20}%,0,0)` }">
      <button v-for="i in visible" :key="i" type="button" :data-id="sections[i]!.id"
        :class="{ selected: i === target }" :tabindex="i === target ? 0 : -1"
        :aria-current="i === target ? 'true' : undefined" @click="open(i)">
        {{ sections[i]!.label }}
      </button>
      <!-- Only the clipped remainder of the first cell crosses the opposite edge. -->
      <span v-if="fraction" aria-hidden="true" :class="{ selected: first === target }"
        @click="open(first)">{{ sections[first]!.label }}</span>
    </div>
  </nav>
</template>

<script setup lang="ts">
const route = useRoute()
const selected = useState<(typeof sections)[number]>('selectedSection')
const wrap = (n: number) => ((n % sections.length) + sections.length) % sections.length
const target = ref(0)
const position = ref(0)
const first = computed(() => wrap(Math.floor(position.value)))
const fraction = computed(() => position.value - Math.floor(position.value))
const visible = computed(() => sections.map((_, i) => wrap(first.value + i)))
let frame = 0

// Keep the in-flight distance in cells, so resizing needs no pixel correction.
function move(delta: number) {
  cancelAnimationFrame(frame)
  const start = position.value
  const destination = target.value + delta
  target.value = wrap(destination)
  selected.value = sections[target.value]!
  const offset = start - destination
  const began = performance.now()
  function tick(now: number) {
    const t = Math.min(1, Math.max(0, now - began) / 230)
    position.value = target.value + offset * (1 - t) ** 3
    if (t < 1) frame = requestAnimationFrame(tick)
  }
  position.value = target.value + offset
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) position.value = target.value
  else frame = requestAnimationFrame(tick)
}

watch(() => route.path, path => {
  const i = sections.findIndex((_, index) => sectionPath(index) === path)
  if (i < 0 || i === target.value) return
  if (import.meta.client && !useNuxtApp().isHydrating) move(i - target.value)
  else {
    target.value = position.value = i
    selected.value = sections[i]!
  }
}, { immediate: true })

function open(i: number) {
  if (i !== target.value) move(wrap(i - target.value))
  return navigateTo(sectionPath(i))
}

function step(delta: number) {
  move(delta)
  if (route.path !== '/') void navigateTo('/')
}

function keydown(event: KeyboardEvent) {
  if (route.path === '/warsztat' || event.altKey || event.ctrlKey || event.metaKey) return
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault()
    step(event.key === 'ArrowRight' ? 1 : -1)
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  } else if (event.key === 'Enter' && (event.target === document.body || (event.target instanceof Element && event.target.closest('.ticker')))) {
    event.preventDefault()
    void open(target.value)
  }
}

let origin = 0
let swiped = false
function startSwipe(event: PointerEvent) {
  swiped = false
  origin = event.clientX
  if (event.target instanceof Element) event.target.setPointerCapture(event.pointerId)
}
function endSwipe(event: PointerEvent) {
  const distance = event.clientX - origin
  swiped = Math.abs(distance) > 30
  if (swiped) step(distance < 0 ? 1 : -1)
}
function guardClick(event: MouseEvent) {
  if (swiped && event.detail) event.stopPropagation()
}

onMounted(() => window.addEventListener('keydown', keydown))
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('keydown', keydown)
})
</script>
