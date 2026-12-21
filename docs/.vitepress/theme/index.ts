import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import AcoesDoPost from '../components/AcoesDoPost.vue'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'doc-footer-before': () => h(AcoesDoPost) })
}
