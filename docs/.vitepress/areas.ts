// Áreas do blog. Para criar uma nova, basta acrescentar uma linha aqui:
//   { slug: 'culinaria', nome: 'Culinária', descricao: 'Receitas e técnicas.' },
// A página da área, o card da página inicial, o menu e a barra lateral saem desta lista.
// O ícone é docs/public/icons/<slug>.svg; sem esse arquivo, usa o icons/padrao.svg.
// O slug vira o nome da pasta dos posts (docs/<slug>/) e o endereço: só letras minúsculas,
// números e hífen.
export const areas = [
  { slug: 'ti', nome: 'TI', descricao: 'Programação, infraestrutura e ferramentas.' },
  { slug: 'ingles', nome: 'Inglês', descricao: 'Estudos, vocabulário e dicas de inglês.' },
  { slug: 'bateria', nome: 'Bateria', descricao: 'Ritmos, técnicas e estudos de bateria.' },
  { slug: 'obras', nome: 'Obras e Construção', descricao: 'Projetos, materiais e aprendizados de obra.' },
  { slug: 'culinaria', nome: 'Culinária', descricao: 'Receitas, técnicas e aprendizados na cozinha.' }
] as const

export type AreaSlug = (typeof areas)[number]['slug']
