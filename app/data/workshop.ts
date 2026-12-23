import type { drawings } from './workshopDrawings'
export const categories = ['frontend', 'backend', 'tooling', 'practices', 'legacy'] as const
export type SkillCategory = typeof categories[number]

// Inclusive employment months at BTech and Infermedica.
export const developmentMonths = 27 + 71

export interface WorkshopSkill {
  id: keyof typeof drawings
  name: string
  proficiency: number | null
  experienceMonths: number | null
  description: string
}

// Demo ratings and durations only. Replace with self-assessed values before publishing.
// The id also selects the matching local SVG drawing.
export const demoMetrics = true
export const skills: Record<SkillCategory, WorkshopSkill[]> = {
  frontend: [
    { id: 'js', name: 'JavaScript', proficiency: 90, experienceMonths: 94,
      description: 'Interfejsy aplikacji SAP ERP w SAPUI5 oraz aplikacje do diagnostyki pacjentów w AngularJS i Vue.js.' },
    { id: 'ts', name: 'TypeScript', proficiency: 80, experienceMonths: 48,
      description: 'Typowanie danych z API, parametrów komponentów i zdarzeń w interfejsach aplikacji.' },
    { id: 'vue', name: 'Vue.js', proficiency: 90, experienceMonths: 72,
      description: 'Intranet w Vue 2, aplikacja call center do diagnostyki pacjentów oraz interfejsy white-label w Vue 2 i 3.' },
    { id: 'nuxt', name: 'Nuxt', proficiency: 75, experienceMonths: 26,
      description: 'Routing, renderowanie po stronie serwera i wspólny stan nawigacji w tym portfolio.' },
    { id: 'scss', name: 'SCSS', proficiency: 80, experienceMonths: 65,
      description: 'Organizacja stylów komponentów, zmienne i współdzielone reguły dla różnych wariantów interfejsu.' },
    { id: 'pinia', name: 'Pinia', proficiency: 75, experienceMonths: 28,
      description: 'Podział stanu aplikacji Vue na moduły i obsługa asynchronicznych akcji.' },
    { id: 'vuex', name: 'Vuex', proficiency: 80, experienceMonths: 50,
      description: 'Współdzielenie danych między komponentami Vue za pomocą akcji, mutacji i getterów.' }
  ],
  backend: [
    { id: 'python', name: 'Python', proficiency: 75, experienceMonths: 56,
      description: 'Logika serwerowa w Django dla aplikacji wspierającej diagnostykę pacjentów.' },
    { id: 'django', name: 'Django', proficiency: 70, experienceMonths: 42,
      description: 'Rozwój i utrzymanie zaplecza aplikacji call center w Django 3, w tym obsługa flag funkcjonalności.' },
    { id: 'fastapi', name: 'FastAPI', proficiency: 60, experienceMonths: 18,
      description: 'Definiowanie endpointów HTTP, parametrów zapytań i schematów odpowiedzi w Pythonie.' },
    { id: 'pydantic', name: 'Pydantic', proficiency: 65, experienceMonths: 16,
      description: 'Modele danych, walidacja pól wejściowych i serializacja odpowiedzi API.' }
  ],
  tooling: [
    { id: 'git', name: 'Git', proficiency: 90, experienceMonths: 96,
      description: 'Praca na gałęziach, przegląd historii zmian i rozwiązywanie konfliktów przy scalaniu kodu.' },
    { id: 'docker', name: 'Docker', proficiency: 70, experienceMonths: 45,
      description: 'Budowanie obrazów i uruchamianie usług w kontenerach w środowisku lokalnym.' },
    { id: 'cicd', name: 'CI/CD', proficiency: 65, experienceMonths: 40,
      description: 'Automatyzacja testowania, budowania i wdrażania aplikacji.' },
    { id: 'kubernetes', name: 'Kubernetes', proficiency: 25, experienceMonths: 6,
      description: 'Podstawy orkiestracji kontenerów, struktura podów i usług oraz odczytywanie logów.' },
    { id: 'vite', name: 'Vite', proficiency: 75, experienceMonths: 32,
      description: 'Serwer deweloperski, aktualizacja modułów bez przeładowania strony i budowanie aplikacji Vue.' },
    { id: 'vitest', name: 'Vitest', proficiency: 70, experienceMonths: 24,
      description: 'Testy jednostkowe logiki aplikacji, symulowanie zależności i weryfikacja przypadków brzegowych.' }
  ],
  practices: [
    { id: 'ddd', name: 'Domain-Driven Design', proficiency: 80, experienceMonths: 36,
      description: 'Rozwój modułowej aplikacji rozszerzającej API Infermedica zgodnie z zasadami DDD.' },
    { id: 'rest', name: 'REST APIs', proficiency: 85, experienceMonths: 68,
      description: 'Rozszerzanie funkcji API Infermedica i praca z kontraktami wymiany danych.' },
    { id: 'scrum', name: 'Scrum', proficiency: 80, experienceMonths: 60,
      description: 'Planowanie sprintów, przegląd wyników i usprawnianie pracy zespołu podczas retrospektyw.' },
    { id: 'kanban', name: 'Kanban', proficiency: 75, experienceMonths: 42,
      description: 'Wizualizacja przepływu zadań i ograniczanie liczby prac w toku.' },
    { id: 'agent', name: 'Agentic AI', proficiency: 55, experienceMonths: 10,
      description: 'Dzielenie zadań programistycznych na etapy i weryfikacja zmian proponowanych przez agentów.' },
    { id: 'assist', name: 'AI-Assisted Development', proficiency: 70, experienceMonths: 18,
      description: 'Wsparcie AI przy analizie kodu, refaktoryzacji i dobieraniu przypadków testowych.' }
  ],
  legacy: [
    { id: 'angular', name: 'AngularJS', proficiency: 70, experienceMonths: 30,
      description: 'Dostosowywanie aplikacji diagnostycznych do potrzeb klientów i wdrażanie flag funkcjonalności w AngularJS 1.6.' },
    { id: 'sap', name: 'SAPUI5', proficiency: 75, experienceMonths: 25,
      description: 'Tworzenie aplikacji SAP ERP, prowadzenie wykładów technicznych i współprowadzenie szkoleń SAPUI5.' },
    { id: 'abap', name: 'ABAP', proficiency: 60, experienceMonths: 21,
      description: 'Rozwój logiki biznesowej aplikacji SAP ERP w języku ABAP w BTech.' }
  ]
}
