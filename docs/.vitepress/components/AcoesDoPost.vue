<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { areas } from '../areas'
import { urlExcluir } from '../repo'

const { page, frontmatter } = useData()

// Só anotações (arquivo com data dentro de uma área) podem ser excluídas daqui;
// as páginas de área, início e sobre ficam de fora.
const ehAnotacao = computed(() => {
  const [pasta, arquivo] = page.value.relativePath.split('/')
  return !!frontmatter.value.date && !!arquivo && arquivo !== 'index.md' && areas.some((a) => a.slug === pasta)
})
</script>

<template>
  <div v-if="ehAnotacao" class="acoes">
    <a :href="urlExcluir(page.relativePath)" target="_blank" rel="noopener" class="excluir">
      Excluir esta anotação no GitHub
    </a>
  </div>
</template>

<style scoped>
.acoes { margin-top: 24px; font-size: 14px; }
.excluir { color: var(--vp-c-danger-1); font-weight: 500; }
</style>
