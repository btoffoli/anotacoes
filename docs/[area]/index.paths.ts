import { areas } from '../.vitepress/areas'

// Uma página por área do areas.ts: criar área nova não exige criar pasta nem index.md.
export default {
  paths() {
    return areas.map((a) => ({ params: { area: a.slug, nome: a.nome, descricao: a.descricao } }))
  }
}
