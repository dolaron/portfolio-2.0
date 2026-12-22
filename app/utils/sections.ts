export const sections = [
  { id: 'projects', label: 'projekty' },
  { id: 'about', label: 'o mnie' },
  { id: 'workshop', label: 'warsztat' },
  { id: 'archive', label: 'archiwum' },
  { id: 'contact', label: 'kontakt' }
] as const

export const sectionPath = (index: number) => "/" + sections[index]!.label.replace(" ", "-")
