// Áreas do blog. Para criar uma nova: adicione aqui e crie a pasta docs/<slug>/ com um index.md.
export const areas = [
  { slug: 'ti', nome: 'TI', descricao: 'Programação, infraestrutura e ferramentas.' },
  { slug: 'ingles', nome: 'Inglês', descricao: 'Estudos, vocabulário e dicas de inglês.' },
  { slug: 'bateria', nome: 'Bateria', descricao: 'Ritmos, técnicas e estudos de bateria.' },
  { slug: 'obras', nome: 'Obras e Construção', descricao: 'Projetos, materiais e aprendizados de obra.' }
] as const

export type AreaSlug = (typeof areas)[number]['slug']
