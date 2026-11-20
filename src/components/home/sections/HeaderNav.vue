<template>
  <div ref="navRoot">
    <nav
      class="flex text-base justify-end md:hidden relative left-4 z-[300]"
      :aria-label="props.label"
    >
      <div v-if="!showMenu" class="mt-[8px] mr-2">
        <router-link
          class="no-underline !border-0 text-inherit inline-block pb-1"
          :to="{ name: 'home' }"
          aria-label="TrueReviewer home"
        >
          <img class="!p-0 !m-0 w-8" src="/src/assets/img/logo.png" alt="" />
        </router-link>
      </div>

      <button
        v-if="!showMenu"
        ref="navButton"
        type="button"
        class="w-8 !my-0 p-0 border-none bg-transparent cursor-pointer"
        aria-label="Open navigation menu"
        aria-controls="mobile-nav-menu"
        :aria-expanded="showMenu"
        @click="openMenu"
      >
        <img class="w-8 !my-0 pointer-events-none" src="/src/assets/icons/menu.svg" alt="" />
      </button>

      <ul
        v-if="showMenu"
        id="mobile-nav-menu"
        ref="navMenu"
        class="bg-gradient-to-tr space-y-4 from-[oklch(from_var(--secondary-bg-color)_l_c_h_/_25%)] to-[oklch(from_var(--primary-bg-color)_l_c_h_/_50%)] relative min-w-72 px-4 py-2 rounded list-none bg-white top-0 m-0"
      >
        <li v-if="!props.keepOpen" class="flex justify-end">
          <button
            type="button"
            class="w-8 !my-0 p-0 border-none bg-transparent cursor-pointer"
            aria-label="Close navigation menu"
            @click="closeMenu"
          >
            <img class="w-8 !my-0 pointer-events-none" src="/src/assets/icons/cancel.svg" alt="" />
          </button>
        </li>

        <li
          v-for="item in navItems"
          :key="item.label"
          :class="item.block ? 'group block' : 'group'"
        >
          <router-link
            v-if="item.routeName"
            class="no-underline text-inherit inline-block pb-1"
            :class="{ 'main-text-color': item.highlight }"
            :to="{ name: item.routeName }"
            :aria-current="item.current"
            >{{ item.label }}</router-link
          >
          <a
            v-else
            class="no-underline text-inherit inline-block pb-1"
            :class="{ 'main-text-color': item.highlight }"
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener' : undefined"
            :aria-label="item.ariaLabel"
          >
            <img v-if="item.isImage" class="w-12 !my-0" src="/src/assets/img/ai.png" alt="" />
            <template v-else>{{ item.label }}</template>
          </a>
          <hr
            aria-hidden="true"
            class="w-0 !my-0 transition-all ease-in-out duration-300 group-hover:w-full mx-auto h-px max-w-7xl border-none secondary-bg-color"
            :style="`background: ${props.mobileHoverColor}`"
          />
        </li>
      </ul>
    </nav>

    <nav
      class="hidden md:flex flex-wrap items-center justify-center text-base gap-x-4 z-[200] relative cursor-pointer"
      :aria-label="props.label"
    >
      <ul class="flex flex-wrap items-center justify-center gap-x-4 list-none m-0 p-0">
        <li class="group">
          <router-link
            class="no-underline !border-0 text-primary-color inline-block"
            :to="{ name: 'home' }"
            aria-label="TrueReviewer home"
            :aria-current="currentRouteName === 'home' ? 'page' : undefined"
          >
            <img class="!p-0 !m-0 w-10" src="/src/assets/img/logo.png" alt="" />
          </router-link>
        </li>

        <li
          v-for="item in navItems"
          :key="item.label"
          :class="item.block ? 'group block' : 'group'"
        >
          <router-link
            v-if="item.routeName"
            class="no-underline text-inherit inline-block pb-1"
            :class="{ 'main-text-color': item.highlight }"
            :to="{ name: item.routeName }"
            :aria-current="item.current"
            >{{ item.label }}</router-link
          >
          <a
            v-else
            class="no-underline text-inherit inline-block pb-1"
            :class="{ 'main-text-color': item.highlight }"
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener' : undefined"
            :aria-label="item.ariaLabel"
          >
            <img v-if="item.isImage" class="w-12 !my-0" src="/src/assets/img/ai.png" alt="" />
            <template v-else>{{ item.label }}</template>
          </a>
          <hr
            aria-hidden="true"
            class="w-0 !my-0 transition-all ease-in-out duration-300 group-hover:w-full mx-auto h-px max-w-7xl border-none"
            :style="`background: ${props.hoverColor}`"
          />
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  keepOpen: { type: Boolean, required: false, default: false },
  hoverColor: { type: String, default: 'var(--secondary-bg-color)' },
  mobileHoverColor: { type: String, default: 'rgb(239 68 68)' },
  label: { type: String, default: 'Main navigation' }
})

import { computed, nextTick, onBeforeMount, onBeforeUnmount, ref } from 'vue'
import { useRoute } from 'vue-router'

type NavItem = {
  label: string
  routeName?: string
  href?: string
  isImage?: boolean
  external?: boolean
  highlight?: boolean
  block?: boolean
  ariaLabel?: string
  onlyWhenKeptOpen?: boolean
}

const route = useRoute()
const currentRouteName = computed(() => route.name as string)

const navRoot = ref<HTMLElement>()
const navButton = ref<HTMLButtonElement>()
const navMenu = ref<HTMLElement>()

const showMenu = ref(false)

const links: NavItem[] = [
  { label: 'Home', routeName: 'home', onlyWhenKeptOpen: true },
  { label: 'Documentation', routeName: 'documentation' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Claim | Sponserware', href: '/#sponserware', highlight: true, block: true },
  { label: 'Technologies', href: '/#technologies' },
  { label: 'AI', href: '/#ai', isImage: true, ariaLabel: 'AI features' },
  { label: '@developer', routeName: 'aboutDeveloper' },
  { label: 'Contacts', routeName: 'contacts' },
  {
    label: 'Demo',
    href: 'https://reviewer-demo.vercel.app/products/nicce-mens-original-hood',
    external: true,
    ariaLabel: 'Demo (opens in new tab)'
  }
]

const navItems = computed(() =>
  links
    .filter((item) => props.keepOpen || !item.onlyWhenKeptOpen)
    .map((item) => ({
      ...item,
      current: item.routeName && item.routeName === route.name ? ('page' as const) : undefined
    }))
)

function openMenu() {
  showMenu.value = true
  nextTick(() => navMenu.value?.querySelector<HTMLElement>('a, button')?.focus())
}

function closeMenu() {
  showMenu.value = false
  nextTick(() => navButton.value?.focus())
}

const onClickOutside = (event: Event) => {
  if (props.keepOpen || !showMenu.value) {
    return
  }

  if (!navRoot.value?.contains(event.target as Node)) {
    showMenu.value = false
  }
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && showMenu.value && !props.keepOpen) {
    showMenu.value = false
    nextTick(() => navButton.value?.focus())
  }
}

onBeforeMount(() => {
  if (props.keepOpen) {
    showMenu.value = true
    return
  }

  document.addEventListener('click', onClickOutside)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  if (props.keepOpen) {
    return
  }

  document.removeEventListener('click', onClickOutside)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped>
.block:before,
.block:after {
  content: '';
  position: absolute;
  left: -2px;
  top: -2px;
  background: linear-gradient(
    45deg,
    #fb0094,
    #0000ff,
    #00ff00,
    #ffff00,
    #ff0000,
    #fb0094,
    #0000ff,
    #00ff00,
    #ffff00,
    #ff0000
  );
  background-size: 400%;
  width: calc(100% + 4px);
  height: calc(100% + 4px);
  z-index: -1;
  animation: steam 20s linear infinite;
}

@keyframes steam {
  0% {
    background-position: 0 0;
  }
  50% {
    background-position: 400% 0;
  }
  100% {
    background-position: 0 0;
  }
}

.block:after {
  filter: blur(0px);
}

.block {
  position: relative;
  background: #ffffff;
  padding: 0 4px 0 4px;
}

@media (prefers-reduced-motion: reduce) {
  .block:before,
  .block:after {
    animation: none;
  }
}
</style>
