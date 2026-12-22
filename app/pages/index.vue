<template>
  <main class="cmr-menu">
    <header class="cmr-header" aria-label="Portfolio status">
      <button type="button" @click="activeSection = 'main'">Portfolio</button>
      <time>Czas {{ clock }}</time>
    </header>

    <section v-if="activeSection === 'main'" class="menu-screen" aria-label="Damian Jankowski portfolio">
      <svg class="name-trails" :class="shapeClass" viewBox="0 0 1600 900" role="img" aria-label="Damian Jankowski">
        <defs>
          <path id="trail-one" d="M-180,590 C180,790 540,440 920,510 C1180,560 1380,500 1780,390" />
          <path id="trail-two" d="M-120,340 C240,300 470,420 760,360 C1100,290 1380,260 1720,180" />
          <path id="trail-three" d="M-180,720 C160,620 430,820 760,700 C1030,600 1330,700 1780,520" />
          <path id="trail-four" d="M900,-40 C780,180 1060,280 920,430 C820,540 1080,660 980,940" />
        </defs>

        <g class="trail trail--one">
          <text>
            <textPath href="#trail-one" startOffset="0%">
              damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski
              <animate attributeName="startOffset" from="0%" to="-42%" dur="18s" repeatCount="indefinite" />
            </textPath>
          </text>
        </g>
        <g class="trail trail--two">
          <text>
            <textPath href="#trail-two" startOffset="-18%">
              damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski
              <animate attributeName="startOffset" from="-18%" to="-60%" dur="23s" repeatCount="indefinite" />
            </textPath>
          </text>
        </g>
        <g class="trail trail--three">
          <text>
            <textPath href="#trail-three" startOffset="-8%">
              damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski
              <animate attributeName="startOffset" from="-8%" to="-50%" dur="20s" repeatCount="indefinite" />
            </textPath>
          </text>
        </g>
        <g class="trail trail--four">
          <text>
            <textPath href="#trail-four" startOffset="-8%">
              damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski
              <animate attributeName="startOffset" from="-8%" to="-50%" dur="26s" repeatCount="indefinite" />
            </textPath>
          </text>
        </g>
      </svg>
    </section>

    <section v-else class="content-screen" :key="activeSection" :aria-label="activeSectionLabel">
      <p class="section-number">{{ sectionNumber }}</p>
      <h1>{{ activeSectionLabel }}</h1>

      <div v-if="activeSection === 'projects'" class="simple-projects">
        <button v-for="(project, index) in projects" :key="project.title" type="button" @click="selectedProject = index">
          <span>0{{ index + 1 }}</span>
          <strong>{{ project.title }}</strong>
          <small>{{ project.type }}</small>
        </button>
      </div>

      <p v-else-if="activeSection === 'about'" class="simple-copy">
        Damian Jankowski<br />
        Developer, designer of dependable digital experiences.
      </p>

      <p v-else-if="activeSection === 'content'" class="simple-copy">
        Warsztat twórcy<br />
        Development, wideo i eksperymenty — wkrótce.
      </p>

      <a v-else class="simple-email" href="mailto:hello@damianjankowski.dev">
        hello@damianjankowski.dev
      </a>
    </section>

    <footer class="cmr-footer">
      <nav class="ticker" aria-label="Portfolio sections">
        <div class="ticker-track">
          <button
            v-for="(section, index) in menuStrip"
              :key="section.key"
            type="button"
            :data-id="section.id"
            :class="{ active: activeSection === section.id, selected: activeSection === 'main' && index === selectedStripIndex }"
            @click="openSection(section.id)"
          >
            {{ section.label }}
          </button>
        </div>
      </nav>
      <p>Wybierz strzałkami, zatwierdź Enterem.</p>
      <span class="copyright">DJ 2026</span>
    </footer>
  </main>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

type SectionId = 'main' | 'projects' | 'about' | 'workshop' | 'archive' | 'contact'
type StripEntry = { id: SectionId; label: string; key: string }

const menuSections: Array<{ id: SectionId; label: string }> = [
  { id: 'projects', label: 'projekty' },
  { id: 'about', label: 'o mnie' },
  { id: 'workshop', label: 'warsztat' },
  { id: 'archive', label: 'archiwum' },
  { id: 'contact', label: 'kontakt' }
]
const selectedId = ref<SectionId>('projects')

const projects = [
  { title: 'Project One', type: 'Web application' },
  { title: 'Project Two', type: 'Creative system' },
  { title: 'Project Three', type: 'Digital experience' }
]

const activeSection = ref<SectionId>('main')
const selectedIndex = ref(-1)
const selectedProject = ref<number | null>(null)
const clock = ref('00:00:00')
let timer: ReturnType<typeof setInterval>

const activeSectionLabel = computed(() =>
  menuSections.find(section => section.id === activeSection.value)?.label ?? 'menu'
)

const sectionNumber = computed(() => {
  const index = menuSections.findIndex(section => section.id === activeSection.value)
  return index >= 0 ? `0${index + 1}` : '00'
})

const shapeClass = computed(() => {
  const shapeId = activeSection.value === 'main'
    ? (selectedId.value ?? 'main')
    : activeSection.value
  return `shape-${shapeId}`
})

let stripSequence = 0

function createStripEntry(id: SectionId): StripEntry {
  const section = menuSections.find(item => item.id === id)
  return {
    id,
    label: section?.label ?? id,
    key: `${id}-${stripSequence++}`
  }
}

function getNextId(id: SectionId): SectionId {
  const index = menuSections.findIndex(section => section.id === id)
  const next = menuSections[(index + 1 + menuSections.length) % menuSections.length]
  return next?.id ?? 'projects'
}

function getPreviousId(id: SectionId): SectionId {
  const index = menuSections.findIndex(section => section.id === id)
  const previous = menuSections[(index - 1 + menuSections.length) % menuSections.length]
  return previous?.id ?? 'contact'
}

function buildMenuStrip(centerId: SectionId): StripEntry[] {
  const ids: SectionId[] = []
  ids.push(getPreviousId(getPreviousId(centerId)))
  ids.push(getPreviousId(centerId))
  ids.push(centerId)
  let cursor = getNextId(centerId)
  while (ids.length < 9) {
    ids.push(cursor)
    cursor = getNextId(cursor)
  }
  return ids.map(id => createStripEntry(id))
}

const menuStrip = ref<StripEntry[]>(buildMenuStrip('projects'))
const selectedStripIndex = computed(() =>
  menuStrip.value.findIndex(section => section.id === selectedId.value)
)

function openSection(id: SectionId) {
  selectedId.value = id
  menuStrip.value = buildMenuStrip(id)
  activeSection.value = id
  void nextTick(() => {
    const track = document.querySelector('.ticker-track') as HTMLElement | null
    const button = track?.querySelector<HTMLButtonElement>('button')
    if (!track || !button) return
    track.style.transform = `translateX(${-2 * button.getBoundingClientRect().width}px)`
  })
}

function openSelected() {
  if (activeSection.value === 'main' && selectedId.value) {
    activeSection.value = selectedId.value
  }
}

type MenuDirection = 'next' | 'previous'
let trackAnimation: Animation | null = null
let menuTrackToken = 0
let menuNormalizeTimer: ReturnType<typeof setTimeout> | null = null

async function rotateMenu(direction: MenuDirection) {
  const ticker = document.querySelector('.ticker') as HTMLElement | null
  const track = ticker?.querySelector('.ticker-track') as HTMLElement | null
  if (!track) return

  const firstButton = track.querySelector<HTMLButtonElement>('button')
  if (!firstButton) return
  const width = firstButton.getBoundingClientRect().width

  const computedTransform = getComputedStyle(track).transform
  const currentOffset = computedTransform === 'none'
    ? -2 * width
    : new DOMMatrix(computedTransform).m41

  const token = ++menuTrackToken
  if (menuNormalizeTimer) clearTimeout(menuNormalizeTimer)
  menuNormalizeTimer = setTimeout(() => {
    if (token !== menuTrackToken) return
    menuStrip.value = buildMenuStrip(selectedId.value)
    void nextTick(() => {
      const stripTrack = document.querySelector('.ticker-track') as HTMLElement | null
      const stripButton = stripTrack?.querySelector<HTMLButtonElement>('button')
      if (!stripTrack || !stripButton) return
      stripTrack.style.transform = `translateX(${-2 * stripButton.getBoundingClientRect().width}px)`
    })
  }, 260)
  trackAnimation?.cancel()

  if (direction === 'next') {
    while (currentOffset + menuStrip.value.length * width < ticker.clientWidth + 2 * width) {
      const last = menuStrip.value.at(-1)
      if (!last) break
      menuStrip.value.push(createStripEntry(getNextId(last.id)))
    }
  } else {
    for (let index = 0; index < 2; index++) {
      const first = menuStrip.value[0]
      if (!first) break
      menuStrip.value.unshift(createStripEntry(getPreviousId(first.id)))
    }
  }

  await nextTick()

  let startOffset = currentOffset
  let targetOffset = currentOffset

  if (direction === 'next') {
    targetOffset = currentOffset - width
  } else {
    startOffset = currentOffset - 2 * width
    targetOffset = currentOffset
  }

  trackAnimation = track.animate(
    [
      { transform: `translateX(${startOffset}px)` },
      { transform: `translateX(${targetOffset}px)` }
    ],
    { duration: 220, easing: 'cubic-bezier(.22,.75,.25,1)' }
  )

  track.style.transform = `translateX(${targetOffset}px)`

  void trackAnimation.finished.then(() => {
    if (token !== menuTrackToken) return
    menuStrip.value = buildMenuStrip(selectedId.value)
    void nextTick(() => {
      track.style.transform = `translateX(${-2 * width}px)`
    })
  }).catch(() => {})
}

function updateClock() {
  clock.value = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(new Date())
}

function nextSection() {
  if (activeSection.value !== 'main') {
    const currentIndex = menuSections.findIndex(section => section.id === activeSection.value)
    const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % menuSections.length : 0
    const nextItem = menuSections[nextIndex]
    if (nextItem) selectedId.value = nextItem.id
  } else {
    const currentIndex = menuSections.findIndex(section => section.id === selectedId.value)
    const nextItem = menuSections[(currentIndex + 1) % menuSections.length]
    if (nextItem) selectedId.value = nextItem.id
  }
  rotateMenu('next')
  activeSection.value = 'main'
}

function previousSection() {
  if (activeSection.value !== 'main') {
    const currentIndex = menuSections.findIndex(section => section.id === activeSection.value)
    const previousIndex = currentIndex >= 0
      ? (currentIndex - 1 + menuSections.length) % menuSections.length
      : menuSections.length - 1
    const previousItem = menuSections[previousIndex]
    if (previousItem) selectedId.value = previousItem.id
  } else {
    const currentIndex = menuSections.findIndex(section => section.id === selectedId.value)
    const previousItem = menuSections[(currentIndex - 1 + menuSections.length) % menuSections.length]
    if (previousItem) selectedId.value = previousItem.id
  }
  rotateMenu('previous')
  activeSection.value = 'main'
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    nextSection()
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    previousSection()
  } else if (event.key === 'Enter') {
    event.preventDefault()
    openSelected()
  }
}

onMounted(() => {
  updateClock()
  timer = setInterval(updateClock, 1000)
  window.addEventListener('keydown', handleKeydown)
  void nextTick(() => {
    const track = document.querySelector('.ticker-track') as HTMLElement | null
    const button = track?.querySelector<HTMLButtonElement>('button')
    if (!track || !button) return
    track.style.transform = `translateX(${-2 * button.getBoundingClientRect().width}px)`
  })
})

onBeforeUnmount(() => {
  clearInterval(timer)
  window.removeEventListener('keydown', handleKeydown)
})
</script>
