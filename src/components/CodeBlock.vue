<template>
  <div ref="region" class="text-base !mt-4">
    <VCodeBlock
      class="max-h-svh"
      :code="props.code"
      highlightjs
      :lang="props.language"
      theme="neon-bunny"
    >
      <template #copyButton="{ copyStatus }">
        <button type="button" class="copy-code-button">
          {{
            copyStatus === 'copied'
              ? 'Copied'
              : copyStatus === 'failed'
                ? 'Copy failed'
                : 'Copy code'
          }}
        </button>
      </template>
    </VCodeBlock>
  </div>
</template>

<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'
import VCodeBlock from '@wdns/vue-code-block'

const props = defineProps({
  language: {
    type: String,
    required: true
  },
  code: {
    type: String
  }
})

const region = useTemplateRef<HTMLDivElement>('region')

onMounted(() => {
  // The library copies fall-through attributes onto both the wrapper and the
  // pre, so the scrollable pre has to be made focusable directly to keep a
  // single tab stop per code sample.
  const pre = region.value?.querySelector('pre')
  if (!pre) return
  pre.setAttribute('tabindex', '0')
  pre.setAttribute('role', 'region')
  pre.setAttribute('aria-label', `${props.language} code sample`)
})
</script>

<style scoped>
.copy-code-button {
  background: transparent;
  border: 0;
  color: inherit;
  cursor: pointer;
  font-size: 0.75rem;
  padding: 0;
}
</style>
