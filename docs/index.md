---
layout: page
---

<script setup lang="ts">
import { onMounted } from 'vue'
import { withBase } from 'vitepress'

const zhLink = withBase('/zh/')
const enLink = withBase('/en/')

onMounted(() => {
  const lang = (navigator.language || 'en').toLowerCase()
  window.location.replace(lang.startsWith('zh') ? zhLink : enLink)
})
</script>

<div class="locale-redirect">
  <p>正在跳转… / Redirecting…</p>
  <p><a :href="zhLink">简体中文</a> · <a :href="enLink">English</a></p>
</div>

<style>
.locale-redirect {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 8px;
  color: var(--vp-c-text-2);
}
</style>
