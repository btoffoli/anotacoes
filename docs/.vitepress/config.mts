import { defineConfig, type DefaultTheme } from 'vitepress'
import { existsSync, readdirSync, readFileSync, utimesSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { areas } from './areas'
import { REPO, BRANCH } from './repo'

// Se o repositório NÃO for "seuusuario.github.io", troque para '/nome-do-repo/'
const base = '/anotacoes/'

const docsDir = fileURLToPath(new URL('..', import.meta.url))

// Lê title e date do frontmatter de cada post da área (mais recentes primeiro)
function postsDaArea(slug: string): DefaultTheme.SidebarItem[] {
  // Área recém-criada ainda não tem pasta: aparece vazia em vez de quebrar o build.
  if (!existsSync(docsDir + slug)) return []
  return readdirSync(docsDir + slug)
    .filter((f) => f.endsWith('.md') && f !== 'index.md')
    .map((f) => {
      const fm = readFileSync(docsDir + slug + '/' + f, 'utf-8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ''
      const campo = (k: string) => fm.match(new RegExp(`^${k}:\\s*(.+)$`, 'm'))?.[1].trim().replace(/^['"]|['"]$/g, '')
      return { text: campo('title') ?? f.replace(/\.md$/, ''), link: `/${slug}/${f.replace(/\.md$/, '')}`, date: campo('date') ?? '' }
    })
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(({ text, link }) => ({ text, link }))
}

// Ícone da área: docs/public/icons/<slug>.svg, ou o padrão quando não existe.
const icone = (slug: string) =>
  existsSync(`${docsDir}public/icons/${slug}.svg`) ? `/icons/${slug}.svg` : '/icons/padrao.svg'

const montarSidebar = (): DefaultTheme.SidebarItem[] => areas.map((a) => ({
  text: `<span style="display:inline-flex;align-items:center;gap:8px"><img src="${base}${icone(a.slug).slice(1)}" alt="" width="18" height="18"> ${a.nome}</span>`,
  link: `/${a.slug}/`,
  collapsed: true,
  items: postsDaArea(a.slug)
}))
const sidebarAreas = montarSidebar()

// O VitePress só lê este arquivo quando o `vitepress dev` sobe, então uma anotação nova
// (ou um título/data alterado) não entraria na barra lateral. Quando ela muda, este plugin
// "toca" o config.mts e o próprio VitePress reinicia o servidor com a lista atualizada.
const sidebarAoVivo = {
  name: 'anotacoes:sidebar-ao-vivo',
  apply: 'serve' as const,
  configureServer(server: { watcher: NodeJS.EventEmitter }) {
    let atual = JSON.stringify(sidebarAreas)
    const verificar = (arquivo: string) => {
      if (!arquivo.endsWith('.md')) return
      const nova = JSON.stringify(montarSidebar())
      if (nova === atual) return
      atual = nova
      const agora = new Date()
      utimesSync(fileURLToPath(import.meta.url), agora, agora)
    }
    server.watcher.on('add', verificar).on('unlink', verificar).on('change', verificar)
  }
}

export default defineConfig({
  lang: 'pt-BR',
  title: 'Anotações',
  description: 'Blog pessoal feito com VitePress',
  base,
  cleanUrls: true,
  lastUpdated: true,
  vite: { plugins: [sidebarAoVivo] },

  // Os cards da página inicial saem do areas.ts.
  transformPageData(pageData) {
    if (pageData.relativePath === 'index.md') {
      pageData.frontmatter.features = areas.map((a) => ({
        icon: { src: icone(a.slug), width: 40, height: 40 },
        title: a.nome,
        details: a.descricao,
        link: `/${a.slug}/`
      }))
    }
  },

  themeConfig: {
    nav: [
      { text: 'Início', link: '/' },
      ...areas.map((a) => ({ text: a.nome, link: `/${a.slug}/`, activeMatch: `^/${a.slug}/` })),
      { text: 'Todos os posts', link: '/posts/' },
      { text: '+ Nova', link: '/nova' },
      { text: 'Sobre', link: '/sobre' }
    ],

    sidebar: {
      '/posts/': sidebarAreas,
      ...Object.fromEntries(areas.map((a) => [`/${a.slug}/`, sidebarAreas]))
    },

    search: { provider: 'local' },

    editLink: {
      pattern: `https://github.com/${REPO}/edit/${BRANCH}/docs/:path`,
      text: 'Editar esta página no GitHub'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/btoffoli' }
    ],

    outline: { label: 'Nesta página' },
    docFooter: { prev: 'Anterior', next: 'Próximo' },
    lastUpdated: { text: 'Atualizado em' },
    darkModeSwitchLabel: 'Tema',
    returnToTopLabel: 'Voltar ao topo',
    sidebarMenuLabel: 'Menu'
  }
})
