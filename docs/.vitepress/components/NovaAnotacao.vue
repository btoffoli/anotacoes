<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { areas } from '../areas'
import { urlNovoArquivo, urlEditar } from '../repo'
import { data as posts } from '../../posts.data'

const area = ref<string>(areas[0].slug)
const titulo = ref('')
const descricao = ref('')
const data = ref('')
const texto = ref('')

// A data sai do relógio do aparelho, não do momento do build.
onMounted(() => {
  data.value = new Date().toLocaleDateString('sv-SE')
})

const slug = computed(() =>
  titulo.value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
)

const existente = computed(() => posts.find((p) => p.url === `/${area.value}/${slug.value}`))

// JSON.stringify gera uma string entre aspas duplas que o YAML aceita como está.
const conteudo = computed(() =>
  [
    '---',
    `title: ${JSON.stringify(titulo.value.trim())}`,
    `date: ${data.value}`,
    ...(descricao.value.trim() ? [`description: ${JSON.stringify(descricao.value.trim())}`] : []),
    '---',
    '',
    `# ${titulo.value.trim()}`,
    '',
    texto.value.trim() || 'Escreva aqui...',
    ''
  ].join('\n')
)

const pronto = computed(() => slug.value && data.value && !existente.value)
const link = computed(() => urlNovoArquivo(area.value, `${slug.value}.md`, conteudo.value))
</script>

<template>
  <form class="nova" @submit.prevent>
    <label>
      Área
      <select v-model="area">
        <option v-for="a in areas" :key="a.slug" :value="a.slug">{{ a.nome }}</option>
      </select>
      <small class="nova-area">
        Precisa de outra área?
        <a :href="urlEditar('.vitepress/areas.ts')" target="_blank" rel="noopener">Acrescente uma linha na lista de áreas</a>.
      </small>
    </label>
    <label>
      Título
      <input v-model="titulo" type="text" placeholder="Ex.: Rudimentos de caixa" required />
    </label>
    <label>
      Descrição <small>(opcional)</small>
      <input v-model="descricao" type="text" placeholder="Resumo curto" />
    </label>
    <label>
      Data
      <input v-model="data" type="date" required />
    </label>
    <label>
      Texto inicial <small>(opcional — dá para escrever no GitHub)</small>
      <textarea v-model="texto" rows="6" placeholder="Markdown"></textarea>
    </label>

    <p v-if="slug" class="arquivo">Arquivo: <code>docs/{{ area }}/{{ slug }}.md</code></p>
    <p v-if="existente" class="aviso">
      Já existe <a :href="withBase(existente.url)">{{ existente.title }}</a> com esse nome.
      <a :href="urlEditar(`${area}/${slug}.md`)">Editar essa anotação</a> ou mude o título.
    </p>

    <a v-if="pronto" class="botao" :href="link" target="_blank" rel="noopener">Abrir no GitHub e salvar</a>
    <span v-else class="botao desligado">{{ existente ? 'Título já usado nesta área' : 'Preencha o título' }}</span>

    <p class="dica">
      No GitHub, confira o texto e toque em <strong>Commit changes</strong>. O site é publicado
      sozinho em cerca de 1 minuto. Lembre: o site é público.
    </p>
  </form>
</template>

<style scoped>
.nova { display: flex; flex-direction: column; gap: 14px; max-width: 560px; }
label { display: flex; flex-direction: column; gap: 4px; font-weight: 600; }
input, select, textarea {
  font: inherit; font-weight: 400; padding: 10px 12px; border-radius: 8px;
  border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); color: var(--vp-c-text-1);
}
textarea { resize: vertical; }
.botao {
  display: inline-block; text-align: center; padding: 12px 18px; border-radius: 20px;
  background: var(--vp-c-brand-3); color: var(--vp-c-white) !important; font-weight: 600; text-decoration: none !important;
}
.botao.desligado { background: var(--vp-c-gray-2); color: var(--vp-c-text-2) !important; }
.nova-area { font-weight: 400; color: var(--vp-c-text-2); }
.aviso { color: var(--vp-c-warning-1); }
.arquivo, .dica { margin: 0; font-size: 14px; color: var(--vp-c-text-2); }
</style>
