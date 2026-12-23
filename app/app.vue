<template>
  <main class="cmr-menu">
    <header v-if="!workshop" class="cmr-header" aria-label="Portfolio status">
      <button type="button" @click="navigateTo('/')">Portfolio</button>
      <time>Czas {{ clock }}</time>
    </header>

    <NuxtPage />

    <footer v-show="!workshop" class="cmr-footer">
      <MenuStrip />
      <p>Wybierz strzałkami, zatwierdź Enterem.</p>
      <span class="copyright">DJ 2026</span>
    </footer>
  </main>
</template>

<script setup lang="ts">
const route = useRoute()
const workshop = computed(() => route.path === '/warsztat')
useState("selectedSection", () => sections[0])
const clock = ref('00:00:00')
let timer: ReturnType<typeof setInterval>
function updateClock() {
  clock.value = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(new Date())
}


onMounted(() => {
  updateClock()
  timer = setInterval(updateClock, 1000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>
