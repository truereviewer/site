<template>
  <div>
    <button
      v-show="showTopNav"
      type="button"
      class="w-8 border dark:text-[var(--dark-text-color)] rounded-full h-[2rem] opacity-100 z-[500] fixed bottom-4 right-4 transition-all cursor-pointer bg-transparent p-0"
      aria-label="Scroll to top of page"
      @click="scrollToTop"
    >
      <v-icon icon="$arrowUp" :src="ScrollToTopImg" aria-hidden="true" />
    </button>
    <button
      v-show="showBottomNav"
      type="button"
      class="w-8 border rounded-full dark:text-[var(--dark-text-color)] h-[2rem] opacity-100 z-[500] fixed top-4 right-4 transition-all cursor-pointer bg-transparent p-0"
      aria-label="Scroll to bottom of page"
      @click="scrollToBottom"
    >
      <v-icon icon="$arrowDown" :src="ScrollToTopImg" aria-hidden="true" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import ScrollToTopImg from '@/assets/icons/up-arrow.svg'

const showTopNav = ref(false)
const showBottomNav = ref(false)

const handleScrollBottom = () => {
  if (window.scrollY > 5000) {
    showTopNav.value = true
    showBottomNav.value = false
  } else if (window.scrollY < 5000) {
    showTopNav.value = false
  }

  if (window.scrollY > 1000 && window.scrollY < 5000) {
    showBottomNav.value = true
  } else if (window.scrollY < 1000) {
    showBottomNav.value = false
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScrollBottom)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScrollBottom)
})

const scrollBehavior = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: scrollBehavior() })
}

const scrollToBottom = () => {
  window.scrollTo({ top: document.body.scrollHeight, behavior: scrollBehavior() })
}
</script>
