<script setup>
import { AI_TAGS } from '../content.js'

defineProps({
  tags: { type: Array, required: true },
})
</script>

<template>
  <ul class="ai-tags">
    <li
      v-for="tag in tags"
      :key="tag"
      :class="{ 'ai-tag--product': tag === AI_TAGS.product, 'ai-tag--tools': tag === AI_TAGS.tools }"
    >{{ tag }}</li>
  </ul>
</template>
