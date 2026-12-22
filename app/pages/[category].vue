<template>
    <section class="content-screen" :key="activeSection" :aria-label="activeSectionLabel">
      <p class="section-number">{{ sectionNumber }}</p>
      <h1>{{ activeSectionLabel }}</h1>

      <div v-if="activeSection === 'projects'" class="simple-projects">
        <div v-for="(project, index) in projects" :key="project.title">
          <span>0{{ index + 1 }}</span>
          <strong>{{ project.title }}</strong>
          <small>{{ project.type }}</small>
        </div>
      </div>

      <p v-else-if="activeSection === 'about'" class="simple-copy">
        Damian Jankowski<br />
        Developer, designer of dependable digital experiences.
      </p>

      <p v-else-if="activeSection === 'workshop'" class="simple-copy">
        Warsztat twórcy<br />
        Development, wideo i eksperymenty — wkrótce.
      </p>

      <p v-else-if="activeSection === 'archive'" class="simple-copy">Archiwum — wkrótce.</p>

      <a v-else class="simple-email" href="mailto:hello@damianjankowski.dev">
        hello@damianjankowski.dev
      </a>
    </section>
</template>

<script setup lang="ts">
definePageMeta({
  validate: route => sections.some((_, index) => sectionPath(index) === route.path)
})
const route = useRoute()
const index = computed(() => sections.findIndex((_, i) => sectionPath(i) === route.path))
const activeSection = computed(() => sections[index.value]!.id)
const activeSectionLabel = computed(() => sections[index.value]!.label)
const sectionNumber = computed(() => `0${index.value + 1}`)
useHead(() => ({ title: `${activeSectionLabel.value} — Damian Jankowski` }))

const projects = [
  { title: 'Project One', type: 'Web application' },
  { title: 'Project Two', type: 'Creative system' },
  { title: 'Project Three', type: 'Digital experience' }
]

</script>
