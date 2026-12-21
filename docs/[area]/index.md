---
title: Área
editLink: false
---

<script setup>
import { useData } from 'vitepress'
import PostList from '../.vitepress/components/PostList.vue'
const { params } = useData()
</script>

# {{ params.nome }} {#area}

{{ params.descricao }}

<PostList :area="params.area" />
