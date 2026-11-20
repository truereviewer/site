<template>
  <div class="font-sans">
    <div
      class="px-4 prose max-w-none flex justify-end bg-gradient-to-br from-green-800 to-green-600"
    >
      <HeaderNav class="fixed w-full md:static md:w-auto" />
    </div>

    <main id="main">
      <div
        class="flex justify-center items-center px-4 h-64 bg-gradient-to-br from-green-900 via-[30%] to-green-700"
      >
        <div class="prose text-white lg:prose-lg">
          <h1 class="text-white">Contact us</h1>
          <p>
            Don't hesitate to contact us. We do our best to respond and resolve your issues as soon
            as possible.
          </p>
        </div>
      </div>
      <div
        class="prose lg:prose-lg max-w-none min-h-[calc(100svh-256px-66px-64px)] flex justify-start my-8 lg:ml-12"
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
