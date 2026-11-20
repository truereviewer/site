<template>
  <!-- Backdrop -->
  <div
    v-if="showModal"
    class="fixed inset-0 bg-black/25 flex items-center justify-center z-50"
    @click="closeOnBackdrop ? close() : null"
  >
    <!-- Modal container -->
    <div
      ref="panel"
      role="dialog"
      aria-modal="true"
      tabindex="-1"
      :aria-labelledby="$slots.title ? titleId : undefined"
      :aria-label="$slots.title ? undefined : label"
      :class="`bg-white rounded-lg shadow-2xl w-full p-6 relative mx-4 ${size} ${containerClass}`"
      @click.stop
      @keydown="onPanelKeydown"
    >
      <!-- Close button -->
      <button
        v-if="showClose"
        class="absolute right-3 top-2 z-[100] text-2xl font-bold bg-gray-200 px-[5px] rounded-full hover:bg-gray-400"
        aria-label="Close dialog"
        @click="close"
      >
        <span aria-hidden="true">✕</span>
      </button>

      <!-- Title Slot -->
      <h2 v-if="$slots.title" :id="titleId" class="text-xl font-semibold">
        <slot name="title" />
      </h2>

      <!-- Default Slot -->
      <slot />

      <!-- Footer Slot -->
      <div v-if="$slots.footer" class="flex justify-end gap-2">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>

<script>
let modalSequence = 0
</script>

<script setup>
import { watch, ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  containerClass: { type: String, default: '' },
  size: { type: String, default: 'md' },
  show: { type: Boolean, default: false },
  closeOnBackdrop: { type: Boolean, default: true },
  showClose: { type: Boolean, default: true },
  label: { type: String, default: 'Dialog' }
})

const showModal = ref(props.show)

const panel = ref()
let opener = null

const focusable = () =>
  Array.from(
    panel.value?.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    ) ?? []
  ).filter((element) => element.offsetParent !== null)

watch(showModal, async (open) => {
  if (open) {
    opener = document.activeElement
    await nextTick()
    const [first] = focusable()
    ;(first ?? panel.value)?.focus()
  } else if (typeof opener?.focus === 'function') {
    opener.focus()
    opener = null
  }
})

const size = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'max-w-sm'
    case 'lg':
      return 'max-w-3xl'
    case 'xl':
      return 'max-w-5xl'
    default:
      return 'max-w-xl'
  }
})

const titleId = `modal-title-${++modalSequence}`

watch(
  () => props.show,
  (newVal) => {
    showModal.value = newVal
  }
)

const emit = defineEmits(['update:modelValue', 'close'])

function close() {
  emit('update:modelValue', false)
  emit('close')
  showModal.value = false
}

function onPanelKeydown(event) {
  if (event.key !== 'Tab') {
    return
  }

  const targets = focusable()

  if (targets.length === 0) {
    event.preventDefault()
    return
  }

  const first = targets[0]
  const last = targets[targets.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

function onEsc(event) {
  if (event.key === 'Escape' && showModal.value) {
    close()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onEsc)

  if (showModal.value) {
    const [first] = focusable()
    ;(first ?? panel.value)?.focus()
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onEsc)
})
</script>
