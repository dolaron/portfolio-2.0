<template>
  <section class="workshop" aria-label="Warsztat">
    <nav aria-label="Kategorie technologii">
      <button v-for="(name, i) in categories" :key="name" :aria-pressed="i === group"
        @click="chooseGroup(i)">{{ name }}</button>
    </nav>

    <header>
      <div>Damian Jankowski</div>
      <span>Software Developer</span>
      <ExperienceCounter label="Development Experience" :months="developmentMonths" />
    </header>

    <div class="drawing" aria-hidden="true">
      <Transition name="outline">
        <svg :key="skill.id" viewBox="0 0 200 160" fill="none" stroke="currentColor"
          stroke-linejoin="round" stroke-linecap="round">
          <path v-for="(d, i) in drawings[skill.id]" :key="i" :d="d" pathLength="1"
            vector-effect="non-scaling-stroke" stroke-width="1.5" />
        </svg>
      </Transition>
    </div>

    <div class="details">
      <div class="readout">
        <div class="identity" aria-live="polite">
          <span>{{ categories[group] }}</span>
          <h1 :class="{ long: skill.name.length > 12 }">{{ skill.name }}</h1>
        </div>
        <ExperienceCounter label="Experience" :months="skill.experienceMonths" />
      </div>
      <div class="spectrum">
        <span v-for="color in spectrum" :key="color" :style="{ backgroundColor: color }" />
        <b v-if="skill.proficiency !== null" :style="{ left: skill.proficiency + '%' }">
          <span :class="{ before: skill.proficiency >= 85 }">{{ skill.proficiency }}%</span>
        </b>
      </div>
      <div class="scale"><span>0</span> Proficiency <span>100</span></div>
      <p :key="skill.id">{{ skill.description }}</p>
      <small v-if="demoMetrics">Dane demonstracyjne — staż i poziom znajomości technologii</small>
    </div>

    <div class="choices">
      <Transition name="list">
        <div :key="group" role="group" aria-label="Technologie">
          <button v-for="(item, i) in list" :key="item.id" :aria-pressed="row === i"
            @click="row = i">
            <i aria-hidden="true" />{{ item.name }}
          </button>
        </div>
      </Transition>
    </div>
    <NuxtLink to="/">‹ Portfolio <small>Esc</small></NuxtLink>
  </section>
</template>

<script setup lang="ts">
import { categories, demoMetrics, developmentMonths, skills } from '~/data/workshop'
import { drawings } from '~/data/workshopDrawings'

const spectrum = [
  '#dce3ac', '#cfdf9e', '#c1da93', '#b4d58d', '#a8d099',
  '#9ccca5', '#91c8b1', '#87c3bd', '#7dbeca', '#77b7d1',
  '#74add2', '#72a3d3', '#799bd1', '#8795cc', '#958ec7',
  '#a387c0', '#b080b9', '#be7ab1', '#c66fab', '#ce65a5'
]
const group = ref(0)
const row = ref(0)
const list = computed(() => skills[categories[group.value]!])
const skill = computed(() => list.value[row.value]!)

function chooseGroup(i: number) {
  group.value = (i + categories.length) % categories.length
  row.value = 0
}

function keydown(event: KeyboardEvent) {
  if (event.altKey || event.ctrlKey || event.metaKey) return
  switch (event.key) {
    case 'Escape': void navigateTo('/'); break
    case 'ArrowRight': chooseGroup(group.value + 1); break
    case 'ArrowLeft': chooseGroup(group.value - 1); break
    case 'ArrowDown': row.value = (row.value + 1) % list.value.length; break
    case 'ArrowUp': row.value = (row.value + list.value.length - 1) % list.value.length; break
    default: return
  }
  event.preventDefault()
  if (event.target instanceof HTMLButtonElement) {
    const selector = event.key === 'ArrowUp' || event.key === 'ArrowDown' ? '.choices' : 'nav'
    nextTick(() => document.querySelector<HTMLButtonElement>(
      `.workshop ${selector} [aria-pressed=true]:not(.list-leave-active *)`
    )?.focus({ preventScroll: true }))
  }
}
onMounted(() => window.addEventListener('keydown', keydown))
onBeforeUnmount(() => window.removeEventListener('keydown', keydown))
</script>

<style scoped>
.workshop {
  --digits: min(5vw, 7.5vh);
  height: 100%;
  overflow: auto;
  display: grid;
  padding: 7vh 6vw 5vh;
  grid-template-columns: 67% 28%;
  justify-content: space-between;
  grid-template-rows: auto minmax(195px, 1fr) auto auto;
  grid-template-areas: "nav head" "logo head" "info list" "back list";
  color: #354542;
  font-size: clamp(16px, min(1.8vw, 2.85vh), 26px);
  line-height: 1.35;
}
button, a {
  background: none;
  padding: 0;
  border: none;
  cursor: pointer;
  text-decoration: none;
  letter-spacing: inherit;
}
button:hover, a:hover { color: #e0ebe9; }
button[aria-pressed=true] { color: white; font-weight: 700; }
nav { grid-area: nav; display: flex; align-self: start; }
nav button { padding: .25em .62em; border-right: 1px solid; }
nav button:first-child { padding-left: 0; }
nav button:last-child { border-right: none; }
nav button:has(+ [aria-pressed=true]) { border-color: white; }
header { grid-area: head; padding-top: .25em; }
header > div:first-child { font-weight: 700; letter-spacing: -.02em; }
header span { font-size: .78em; font-weight: 400; }
header .counter { margin-top: 5vh; }
.drawing { grid-area: logo; display: grid; place-items: center; position: relative; }
svg { position: absolute; width: 64%; height: 68%; color: #253734; }
.details { grid-area: info; width: 86%; }
.readout { display: grid; grid-template-columns: 58% 42%; align-items: end; }
.identity {
  background: #b6bea4;
  min-height: max(15vh, 5.2em);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: .85em;
}
.identity span { font: .74em/1.4 var(--font-mono); }
h1 { margin: .15em 0 0; font-size: 1.65em; line-height: 1.14; letter-spacing: -.025em; }
h1.long { font-size: 1.1em; }
.readout .counter { padding: .7em; background: #abc0bc; --digits: min(4.2vw,6.6vh); }
.spectrum { display: flex; height: 24px; margin-top: 14px; position: relative; }
.spectrum span { flex: 1; }
.spectrum b {
  position: absolute;
  height: 100%;
  border-left: 3px solid white;
  transform: translateX(-50%);
  font: bold 15px/24px Arial, sans-serif;
  transition: left 350ms ease-out;
}
.spectrum b span { position: absolute; left: 4px; }
.spectrum b .before { left: auto; right: 7px; }
.scale { display: flex; justify-content: space-between; font-size: .82em; margin-top: .42em; }
.scale span { width: 2em; }
.scale span:last-child { text-align: right; }
p { font-size: max(15px, .84em); font-weight: 400; line-height: 1.5; min-height: 4.5em; margin: 2.8vh 0 .5em; animation: reveal 175ms linear; }
small { font-size: max(12px,.55em); font-weight: 400; letter-spacing: normal; }
.choices { grid-area: list; grid-row: 1 / -1; align-self: start; display: grid; margin-top: 30vh; }
.choices > div { grid-area: 1 / 1; }
.choices button {
  display: flex;
  width: 100%;
  align-items: center;
  text-align: left;
  min-height: max(42px, 6.4vh);
  padding: .24em 0;
  border-block: 1px solid var(--menu-dark);
  margin-top: -1px;
  font-size: min(.93em, 1.64vw);
}
.choices [aria-pressed=true] { position: relative; border-color: white; z-index: 1; }
i { flex: none; width: .9em; height: 1.12em; border: 2px solid; display: grid; place-items: center; margin-right: .65em; }
i::after { content: ''; width: .34em; height: .34em; border: solid; border-width: .14em .14em 0 0; transform: translateX(-12%) rotate(45deg); }
a { grid-area: back; justify-self: start; margin-top: 2vh; font-size: .8em; }
.list-leave-active, .outline-leave-active { transition: opacity 100ms linear; pointer-events: none; }
.list-leave-to, .outline-leave-to { opacity: 0; }
.list-enter-active { animation: reveal 140ms 75ms backwards; }
.outline-enter-active path { animation: trace 350ms ease-out; }
@keyframes trace { from { stroke-dasharray: 1; stroke-dashoffset: 1; } to { stroke-dasharray: 1; stroke-dashoffset: 0; } }
@keyframes reveal { from { opacity: 0; } }
@media (max-width: 760px) {
  .workshop {
    --digits: 9vw;
    font-size: clamp(16px, 4.45vw, 22px);
    padding: 6vw 4vw;
    grid-template-columns: 100%;
    grid-template-areas: "nav" "head" "logo" "info" "list" "back";
    grid-template-rows: auto auto clamp(140px, 24vh, 250px) auto auto auto;
  }
  nav { justify-content: space-between; font-size: 3.65vw; }
  nav button { flex: 1; padding-inline: .32em; }
  header { margin-top: 1.6em; display: grid; align-items: center; grid-template-columns: 46% 54%; }
  header .counter { grid-area: 1 / 2 / 3; margin: 0; justify-self: end; }
  .details { width: 100%; }
  .identity { min-height: 6em; padding: .65em; }
  h1 { font-size: 1.36em; }
  h1.long { font-size: 1em; }
  .readout .counter { --digits: 7vw; font-size: .78em; padding: .6em .4em; }
  .choices { grid-area: list; margin-top: 2em; }
  .details small { display: block; }
  .choices button { min-height: 50px; font-size: 1em; }
  p { margin-top: 1em; }
  a { padding-block: .8em; }
}
@media (prefers-reduced-motion: reduce) {
  .workshop * { animation: none !important; transition: none !important; }
}
</style>
