<script setup>
import { onMounted, ref } from 'vue'

import { Countdown } from 'vue3-flip-countdown'

import ModalComponent from '@/components/ModalComponent.vue'

import BlackFridayImg from '@/assets/img/black-friday.jpg'

import { isDateAhead } from '@/helpers'

const visible = ref(false)

onMounted(() => {
  isDateAhead('2025-12-12') ? (visible.value = true) : false
})
</script>

<template>
  <ModalComponent containerClass="!p-0" size="lg" label="Black Friday offer" :show="visible">
    <div class="relative bg-black">
      <div class="absolute inset-0 top-4 z-50 gap-y-8 flex flex-col justify-center items-center">
        <p class="text-white font-bold text-5xl text-center">Up to 80% off</p>
        <Countdown
          role="timer"
          aria-live="off"
          aria-label="Time remaining until the offer ends"
          class="shadow-xl p-2"
          deadline="2025-12-12 24:00:00"
          :showLabels="true"
          mainColor="white"
          secondFlipColor="red"
          labelColor="white"
          countdownSize="2.5rem"
        />
        <a
          class="cursor-pointer rounded bg-green-600 hover:bg-green-800 py-2 px-4 text-white transition-all shadow-md hover:shadow-lg no-underline text-xl font-bold"
          href="/#sponserware"
          @click="visible = false"
        >
          Explore Offers
        </a>
      </div>
      <img class="w-full opacity-20" :src="BlackFridayImg" alt="" />
    </div>
  </ModalComponent>
</template>
