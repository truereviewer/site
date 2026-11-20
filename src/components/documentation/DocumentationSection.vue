<template>
  <section
    class="flex flex-col items-start justify-center"
    :aria-labelledby="$slots.header ? headingId : undefined"
  >
    <h2 v-if="$slots.header" :id="headingId" class="text-4xl mt-6 mb-2 inline-block">
      <span class="w-6 mr-2" aria-hidden="true">#</span><slot name="header"></slot>
    </h2>
    <div class="w-full space-y-6 content">
      <slot name="content"> </slot>
    </div>
    <hr
      aria-hidden="true"
      class="mx-auto !mt-8 my-4 h-px w-full max-w-7xl border-none bg-gradient-to-r from-transparent via-[var(--primary-shadow-color)] to-transparent"
    />
  </section>
</template>

<script lang="ts">
let headingSequence = 0
</script>

<script setup lang="ts">
const headingId = `doc-section-heading-${++headingSequence}`
</script>

<style scoped>
p {
  margin-top: 0 !important;
}
</style>
