// Onde as anotações moram no GitHub. Os links de criar, editar e excluir abrem o
// editor do próprio GitHub: não há servidor nem token, só o login do GitHub.
export const REPO = 'btoffoli/anotacoes'
export const BRANCH = 'main'
const base = `https://github.com/${REPO}`

/** Abre o editor de arquivo novo já com nome e conteúdo preenchidos. */
export const urlNovoArquivo = (pasta: string, arquivo: string, conteudo: string) =>
  `${base}/new/${BRANCH}/docs/${pasta}?filename=${encodeURIComponent(arquivo)}&value=${encodeURIComponent(conteudo)}`

/** `caminho` relativo a docs/, ex.: ti/meu-post.md */
export const urlEditar = (caminho: string) => `${base}/edit/${BRANCH}/docs/${caminho}`

/** Abre a confirmação de exclusão do GitHub (o arquivo só sai ao confirmar o commit). */
export const urlExcluir = (caminho: string) => `${base}/delete/${BRANCH}/docs/${caminho}`
