import { createContentLoader } from 'vitepress'
import { areas } from './.vitepress/areas'

export interface Post {
  title: string
  url: string
  date: string
  description?: string
  area: string
}

declare const data: Post[]
export { data }

// Um padrão por área (brace com um só item não expande em todo glob).
export default createContentLoader(areas.map((a) => `${a.slug}/*.md`), {
  transform(raw): Post[] {
    return raw
      .filter((p) => !p.url.endsWith('/') && !p.url.endsWith('/index') && p.frontmatter.date)
      .map((p) => ({
        title: p.frontmatter.title,
        url: p.url,
        date: p.frontmatter.date,
        description: p.frontmatter.description,
        area: p.url.split('/').filter(Boolean)[0]
      }))
      .sort((a, b) => +new Date(b.date) - +new Date(a.date))
  }
})
