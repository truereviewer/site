<template>
  <div class="w-full">
    <h3 :id="headingId" class="!my-0">
      <button
        type="button"
        class="cursor-pointer flex gap-x-4 items-center justify-between p-2 border w-full text-left bg-transparent"
        :aria-expanded="expand"
        :aria-controls="panelId"
        @click="expand = !expand"
      >
        <span
          class="!my-0 !text-black dark:!text-[var(--dark-text-color)]"
          :class="expand ? '!text-xl' : '!text-lg'"
        >
          <slot name="header" />
        </span>
        <span class="text-4xl" aria-hidden="true">{{ expand ? '-' : '+' }}</span>
      </button>
    </h3>
    <p
      v-if="expand"
      :id="panelId"
      role="region"
      :aria-labelledby="headingId"
      class="transition-all text-base ease-in-out duration-700 border !mt-0 p-8 h-full"
    >
      <slot name="content" />
    </p>
  </div>
</template>

<script lang="ts">
let accordionSequence = 0
</script>

<script setup lang="ts">
import { ref } from 'vue'

const expand = ref<boolean>(false)

const instanceId = ++accordionSequence
const headingId = `accordion-heading-${instanceId}`
const panelId = `accordion-panel-${instanceId}`
</script>
