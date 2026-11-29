<script setup lang="ts">
import { ref } from 'vue'

const id = 'Weili-Peng'
const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(id)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  }
}
</script>

<template>
  <button class="wx-icon-btn" type="button" :class="{ 'is-copied': copied }" @click="copy">
    <img
      class="wx-icon-btn__img"
      src="/images/contact/wechat-icon.jpg"
      alt="微信"
      width="44"
      height="44"
    />
    <span class="wx-icon-btn__text">
      {{ copied ? '微信号已复制' : '点图标复制微信号' }}
    </span>
  </button>
</template>
