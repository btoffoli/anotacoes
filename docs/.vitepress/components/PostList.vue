<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as posts } from '../../posts.data'
import { areas } from '../areas'
import { urlEditar, urlExcluir } from '../repo'

const props = defineProps<{ area?: string }>()

const lista = computed(() =>
  props.area ? posts.filter((p) => p.area === props.area) : posts
)
const nomeArea = (slug: string) => areas.find((a) => a.slug === slug)?.nome ?? slug
// post.url é /area/arquivo (cleanUrls); o arquivo é docs/area/arquivo.md
const arquivo = (url: string) => `${url.replace(/^\//, '')}.md`
const fmt = (d: string) => new Date(d).toLocaleDateString('pt-BR', { timeZone: 'UTC' })
</script>

<template>
  <div v-for="post in lista" :key="post.url" class="post-item">
    <a :href="withBase(post.url)"><strong>{{ post.title }}</strong></a>
    <small>
      · {{ fmt(post.date) }}
      <template v-if="!area"> · <a :href="withBase(`/${post.area}/`)">{{ nomeArea(post.area) }}</a></template>
      · <a :href="urlEditar(arquivo(post.url))" target="_blank" rel="noopener">editar</a>
      · <a :href="urlExcluir(arquivo(post.url))" target="_blank" rel="noopener" class="excluir">excluir</a>
    </small>
    <p v-if="post.description">{{ post.description }}</p>
  </div>
  <p v-if="!lista.length">Nenhum post ainda.</p>
</template>

<style scoped>
.excluir { color: var(--vp-c-danger-1); }
</style>
