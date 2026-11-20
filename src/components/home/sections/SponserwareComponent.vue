<script setup lang="ts">
import SectionComponent from '@/components/SectionComponent.vue'

import { Contact } from '@/enums/Contact'
import { ref } from 'vue'

const dialogActivator = ref()
const shouldShowInfoDialog = ref(false)

function showInfoDialog() {
  shouldShowInfoDialog.value = true
}

function onDialogLeave() {
  shouldShowInfoDialog.value = false
}
</script>

<template>
  <SectionComponent id="sponserware" class="mt-16">
    <template #content>
      <div class="text-center w-full">
        <div class="flex items-center justify-center w-full mb-12">
          <h2 class="relative inline !m-0 !mr-8">
            <span>Sponsorware</span>
            <button
              ref="dialogActivator"
              type="button"
              class="absolute -top-1 -right-4 p-0 m-0 border-none bg-transparent"
              aria-label="What is sponsorware?"
              @click="showInfoDialog"
            >
              <v-icon
                class="hover:cursor-pointer dark:text-[var(--dark-text-color)]"
                icon="$information"
                size="1.4rem"
                color="black"
                aria-hidden="true"
              />
            </button>
          </h2>
          <img class="w-8 !m-0" src="/src/assets/img/give-love.png" alt="" />
        </div>

        <div class="flex flex-wrap items-center lg:flex-row justify-center gap-8 w-full">
          <div
            class="p-2 lg:p-4 shadow dark:border-[var(--dark-border-primary)] border rounded lg:w-[35rem] dark:bg-none dark:bg-[var(--dark-bg-secondary-color)] bg-gradient-to-r from-[oklch(from_var(--secondary-bg-color)_l_c_h_/_10%)] to-[oklch(from_var(--primary-bg-color)_l_c_h_/_70%)]"
          >
            <ul
              class="text-start max-w-lg text-gray-800 dark:text-[var(--text-dark-color)] list-inside !pl-0"
            >
              <li class="flex flex-col justify-center !pl-0">
                <span class="flex items-center">
                  <svg
                    class="w-3.5 h-3.5 me-4 flex-shrink-0"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="var(--main-text-color)"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z"
                    />
                  </svg>
                  Read-Only Access to the Following Repositories (Issues and discussions are
                  granted)
                </span>

                <div class="flex ml-8 flex-col text-base">
                  <span><span aria-hidden="true">&#9900;</span> TrueReviewer SDK</span>
                  <span><span aria-hidden="true">&#9900;</span> TrueReviewer vue-front</span>
                  <span><span aria-hidden="true">&#9900;</span> TrueReviewer Reviewer</span>
                </div>
              </li>
              <li class="flex items-center !pl-0">
                <svg
                  class="w-3.5 h-3.5 me-4 flex-shrink-0"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="var(--main-text-color)"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z"
                  />
                </svg>
                Unlimited Projects
              </li>
              <li class="flex items-center !pl-0">
                <svg
                  class="w-3.5 h-3.5 me-4 flex-shrink-0"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="var(--main-text-color)"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z"
                  />
                </svg>
                Free Updates Forever
              </li>
              <li class="flex items-center !pl-0">
                <svg
                  class="w-3.5 h-3.5 me-4 flex-shrink-0"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="var(--main-text-color)"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z"
                  />
                </svg>
                Active customer support
              </li>

              <li class="flex items-center !pl-0">
                <svg
                  class="w-3.5 h-3.5 me-4 flex-shrink-0"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="var(--main-text-color)"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z"
                  />
                </svg>
                Read-Only access to the repository
              </li>
              <li class="flex items-center !pl-0">
                <svg
                  class="w-3.5 h-3.5 me-4 flex-shrink-0"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="var(--main-text-color)"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z"
                  />
                </svg>
                <span>Only personal accounts, Not support organization</span>
              </li>
              <li class="flex items-center !pl-0">
                <svg
                  class="w-3.5 h-3.5 me-4 flex-shrink-0"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="var(--main-text-color)"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z"
                  />
                </svg>
                <span>No hidden agendas</span>
              </li>
            </ul>

            <!-- <p class="font-bold text-blue-800 mt-12 !mb-2">
              * These special prices only valid for first 10 customers.
            </p>
            <div
              class="flex flex-col md:flex-row justify-between gap-4 items-center text-start overflow-hidden"
            >
              <a
                class="no-underline"
                href="https://github.com/sponsors/Lakshan-Madushanka/sponsorships?sponsor=Lakshan-Madushanka&tier_id=483369"
                target="_blank"
              >
                <ButtonComponent
                  class="flex overflow-hidden justify-between items-center gap-x-4 lg:gap-x-8 !py-[0.6rem] !text-lg !from-green-500 !to-green-800 hover:!to-green-600"
                >
                  <span>Forever</span>
                  <span>
                    <span>$199 (9 left)</span> &nbsp; <span class="line-through"> $499</span></span
                  >
                </ButtonComponent>
              </a>

              <a
                class="no-underline"
                href="https://github.com/sponsors/Lakshan-Madushanka/sponsorships?sponsor=Lakshan-Madushanka&tier_id=455855"
                target="_blank"
              >
                <ButtonComponent
                  class="flex justify-between items-center gap-x-4 lg:gap-x-8 !py-[0.6rem] !text-lg !from-green-500 !to-green-800 hover:!to-green-600"
                >
                  <span>Monthly</span>
                  <span
                    ><span>$15 (7 left)</span> &nbsp; <span class="line-through">$25</span></span
                  >
                </ButtonComponent>
              </a>
            </div> -->

            <!--            <div class="flex flex-col gap-y-2 my-4">
              <p class="font-bold text-xl !my-0">Black Friday offers end in:</p>
              <Countdown
                class="shadow-lg p-2"
                deadline="2025-12-12 24:00:00"
                :showLabels="true"
                mainColor="white"
                secondFlipColor="red"
                labelColor="black"
                labelSize="0.9rem"
                countdownSize="1.5rem"
              />
            </div>-->

            <div
              class="flex flex-col md:flex-row justify-between gap-4 items-center text-start overflow-hidden my-8"
            >
              <a
                class="no-underline w-full cursor-pointer rounded bg-gradient-to-r from-green-400/60 to-green-400/40 py-2 px-4 text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-green-700 focus:shadow-none active:bg-green-700 hover:bg-green-700 active:shadow-none flex flex-col overflow-hidden justify-between items-center gap-x-4 lg:gap-x-8 !py-[0.6rem] !text-lg !from-[oklch(from_var(--primary-bg-color)_l_c_h_/_100%)] !to-[oklch(from_var(--primary-bg-color)_l_c_h_/_100%)] hover:!to-[var(--hover-bg-color)]"
                href="https://github.com/sponsors/Lakshan-Madushanka/sponsorships?sponsor=Lakshan-Madushanka&frequency=one-time&amount=100"
                target="_blank"
                rel="noopener"
                aria-label="Forever $100 (80% off), one-time sponsorship for lifetime access, discounted from $499 (opens in new tab)"
              >
                <span class="space-x-4">
                  <span>Forever</span>
                  <span class="font-bold text-xl"
                    >$100 <span class="line-through text-base"> $499</span></span
                  >
                </span>
                <span> (80% off) </span>
              </a>

              <a
                class="no-underline w-full cursor-pointer rounded bg-gradient-to-r from-green-400/60 to-green-400/40 py-2 px-4 text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-green-700 focus:shadow-none active:bg-green-700 hover:bg-green-700 active:shadow-none flex justify-between items-center border primary-border-color flex-col w-full gap-x-4 lg:gap-x-8 !py-[0.6rem] !text-lg !from-[oklch(from_var(--primary-bg-color)_l_c_h_/_100%)] !to-[oklch(from_var(--primary-bg-color)_l_c_h_/_100%)] hover:!to-[var(--hover-bg-color)]"
                href="https://github.com/sponsors/Lakshan-Madushanka/sponsorships?sponsor=Lakshan-Madushanka&frequency=recurring&amount=10"
                target="_blank"
                rel="noopener"
                aria-label="Monthly $10 (35% off), recurring sponsorship discounted from $15 per month (opens in new tab)"
              >
                <span class="space-x-4">
                  <span>Monthly</span>
                  <span class="font-bold text-xl"
                    >$10 <span class="line-through text-base"> $15</span></span
                  >
                </span>
                <span> (35% off) </span>
              </a>
            </div>

            <div class="justify-self-start mt-4">
              <a :href="'mailto:' + Contact.EMAIL" class="main-text-color"
                >Contact us for team support</a
              >
            </div>
          </div>
          <p class="text-red-500 text-base font-semibold !mt-0 max-w-[50rem] mx-auto !mb-0">
            * It can take up to 24 hours to get your subscription activated since this is a manual
            process. If you haven’t been granted access, please
            <a :href="'mailto:' + Contact.EMAIL" class="text-red-500 italic">contact us </a>.
          </p>
        </div>
      </div>

      <v-dialog
        @afterLeave="onDialogLeave"
        v-model="shouldShowInfoDialog"
        :activator="dialogActivator"
        aria-label="About sponsorware"
        class="max-w-4xl"
      >
        <template v-slot:default="{ isActive }">
          <v-card title="Dialog">
            <template #title>
              <h2 class="!text-3xl font-bold flex gap-4">
                <span>Sponserware</span>
                <img class="w-8 !m-0" src="/src/assets/img/give-love.png" alt="" />
              </h2>
            </template>

            <div class="prose lg:prose-lg p-4 dark:prose-invert">
              <p class="!mb-4 w-full">
                This is a
                <a
                  class="no-underline secondary-text-color inline-block pb-1"
                  href="https://github.com/sponsorware/docs"
                  target="_blank"
                  rel="noopener"
                  >sponserware</a
                >, meaning only those who sponsor to the GitHub account gain access to this
                repository.
              </p>

              <div class="max-w-[50rem] mb-4 mx-auto text-start">
                <div>
                  <h3 class="!my-0 font-normal !text-2xl">Perks of this approach</h3>
                  <ul>
                    <li class="!mb-0">
                      Clients get uninterrupted usage since we don’t check license validity during
                      use.
                    </li>
                    <li class="!mt-0">
                      Grace periods and other flexible options
                      <a :href="'mailto:' + Contact.EMAIL" class="italic font-normal"
                        >(contact us) </a
                      >.
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 class="!my-0 font-normal !text-2xl">Drawbacks</h3>
                  <ul>
                    <li class="!mb-0">It can take a while to get your subscription activated.</li>
                    <li class="!mt-0">
                      You have to obtain a GitHub api key for the TrueReviewer package
                      <a class="font-normal italic" href="/documentation#installation-step1"
                        >(details)</a
                      >.
                    </li>
                  </ul>
                </div>

                <p class="font-bold italic">
                  If you can't afford following prices please don't hesitate to contact us
                  <a class="font-normal italic" href="/documentation#installation-step1">through</a
                  >. As mentioned above we provide flexible options and grace periods. That's why we
                  call this a <span class="text-[var(--main-text-color)]">sponserware</span>.
                </p>

                <p>
                  Need a guarentee? refer
                  <a href="/@developer" aria-label="read about the developer">here</a>
                </p>
              </div>
            </div>

            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn @click="isActive.value = false" variant="tonal">Close</v-btn>
            </v-card-actions>
          </v-card>
        </template>
      </v-dialog>
    </template>
  </SectionComponent>
</template>
