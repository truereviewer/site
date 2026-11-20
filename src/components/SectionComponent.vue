<template>
  <section
    class="flex flex-col items-start justify-center"
    :aria-labelledby="$slots.header ? headingId : undefined"
  >
    <h2 v-if="$slots.header" :id="headingId">
      <slot name="header"></slot>
    </h2>

    <slot name="content"></slot>
    <hr
      aria-hidden="true"
      class="mx-auto !mt-16 !mb-0 h-px w-full max-w-7xl border-none bg-gradient-to-r from-transparent via-[var(--primary-shadow-color)] to-transparent"
    />
  </section>
</template>

<script lang="ts">
let sectionHeadingSequence = 0
</script>

<script setup lang="ts">
const headingId = `section-heading-${++sectionHeadingSequence}`
</script>
