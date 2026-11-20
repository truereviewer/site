<template>
  <div class="font-sans text-[var(--white-text-color)] dark:text-[var(--dark-text-color)]">
    <div
      class="px-4 prose dark:prose-invert max-w-none flex justify-end bg-gradient-to-b dark:from-[oklch(from_var(--dark-bg-color)_l_c_h_/_40%)] dark:to-[oklch(from_var(--dark-bg-ternary-color)_l_c_h_/_90%)] from-[oklch(from_var(--primary-bg-color)_l_c_h_/_40%)] to-[oklch(from_var(--primary-bg-color)_l_c_h_/_90%)]"
    >
      <HeaderNav class="fixed w-full md:static md:w-auto dark:!text-[var(--dark-text-color)]" />
    </div>

    <main id="main">
      <div
        class="flex justify-center items-center px-4 h-64 bg-gradient-to-b dark:from-[oklch(from_var(--dark-bg-color)_l_c_h_/_40%)] dark:to-[oklch(from_var(--dark-bg-ternary-color)_l_c_h_/_90%)] from-[oklch(from_var(--primary-bg-color)_l_c_h_/_40%)] to-[oklch(from_var(--primary-bg-color)_l_c_h_/_90%)]"
      >
        <div class="prose dark:prose-invort lg:prose-lg">
          <h1
            class="!text-[var(--white-text-color)] dark:!text-[var(--dark-text-color)] !text-4xl !mb-0"
          >
            Contact us
          </h1>
          <p class="font-semibold dark:text-white">
            Don't hesitate to contact us. We do our best to respond and resolve your issues as soon
            as possible.
          </p>
        </div>
      </div>
      <div
        class="prose lg:prose-lg dark:prose-invort max-w-none min-h-[calc(100svh-256px-66px-64px)] flex justify-start my-8 lg:ml-12"
      >
        <h2 class="sr-only">Contact channels</h2>
        <ul class="list list-none ps-0 md:ps-8">
          <li class="flex items-center gap-2 md:gap-8">
            <span class="!text-black w-full md:w-[8rem] text-xl font-bold !my-0">Email:</span>
            <a :href="'mailto:' + Contact.EMAIL" class="text-green-500">{{ Contact.EMAIL }}</a>
          </li>
          <li class="flex items-center gap-2 md:gap-8">
            <span class="!text-black w-full md:w-[8rem] text-xl font-bold !my-0">Discord:</span>
            <a :href="Contact.DISCORD" target="_blank" rel="noopener" class="text-green-500">
              {{ Contact.DISCORD }}
              <span class="sr-only">(opens in new tab)</span>
            </a>
          </li>

          <li class="flex items-center gap-2 md:gap-8">
            <span class="!text-black w-full md:w-[8rem] text-xl font-bold !my-0">X(Twitter):</span>
            <a :href="Contact.X" target="_blank" rel="noopener" class="text-green-500">
              {{ Contact.X }}
              <span class="sr-only">(opens in new tab)</span>
            </a>
          </li>
          <li class="flex items-center gap-2 md:gap-8">
            <span class="!text-black w-full md:w-[8rem] text-xl font-bold !my-0">Github:</span>
            <a :href="Contact.GITHUB" target="_blank" rel="noopener" class="text-green-500">
              {{ Contact.GITHUB }}
              <span class="sr-only">(opens in new tab)</span>
            </a>
          </li>
        </ul>
      </div>
    </main>

    <FooterComponent />
  </div>
</template>

<script setup lang="ts">
import FooterComponent from '@/components/FooterComponent.vue'
import HeaderNav from '@/components/home/sections/HeaderNav.vue'
import { useMetaTags } from '@/composables/useMetaTags'
import { Contact } from '@/enums/Contact'

useMetaTags({
  title: 'Contacts - TrueReviewer',
  description:
    'Reach out to the TrueReviewer team for support, feature requests, or any questions about the Laravel review and rating package.'
})
</script>
