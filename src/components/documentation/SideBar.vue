<template>
  <aside ref="sideBar" aria-label="Documentation" class="xl:w-[25%] text-base">
    <button
      v-if="!show"
      ref="showButton"
      type="button"
      class="absolute w-8 top-18 right-2 z-[300] p-0 m-0 border-none bg-transparent cursor-pointer"
      aria-label="Open documentation navigation"
      aria-controls="doc-nav"
      :aria-expanded="show"
      @click="openNav"
    >
      <img class="pointer-events-none" src="/src/assets/icons/right-arrow.svg" alt="" />
    </button>
    <div
      :class="[
        'fixed w-full z-[350] top-0 xl:top-auto sm:w-[75%] md:w-[50%] xl:w-[25%] transition-all',
        { '!z-50 !w-0': !show }
      ]"
    >
      <nav
        id="doc-nav"
        aria-label="Documentation sections"
        :aria-hidden="show ? undefined : 'true'"
        :inert="show ? undefined : true"
        :class="[
          'relative overflow-scroll w-full top-0 right-0 z-50 xl:static dark:bg-[var(--dark-bg-color)] bg-gray-100 xl:bg-white h-svh pb-16 transition-all',
          { '!w-0 opacity-0': !show }
        ]"
      >
        <button
          v-if="show"
          type="button"
          class="flex justify-end p-2 !m-0 xl:hidden w-full border-none bg-transparent cursor-pointer"
          aria-label="Close documentation navigation"
          @click="closeNav"
        >
          <img class="w-6 !m-0 pointer-events-none" src="/src/assets/icons/cancel.svg" alt="" />
        </button>

        <div class="flex justify-left pl-8 py-8 text-wrap">
          <div class="space-y-6">
            <div class="flex flex-col">
              <span role="heading" aria-level="2" class="no-underline main-text-color font-bold"
                >Getting Started
              </span>
              <div class="mt-2">
                <div class="ml-2 mb-2">
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#requirements'
                    }"
                    href="#requirements"
                    :aria-current="currentSection === '#requirements' ? 'true' : undefined"
                    ><span v-if="currentSection === '#requirements'" class="mr-1" aria-hidden="true"
                      >#</span
                    ><span>Requirements</span></a
                  >
                </div>
                <div class="ml-2">
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#installation'
                    }"
                    href="#installation"
                    :aria-current="currentSection === '#installation' ? 'true' : undefined"
                    ><span v-if="currentSection === '#installation'" class="mr-1" aria-hidden="true"
                      >#</span
                    ><span>Installation</span></a
                  >
                </div>
                <ul class="ml-4 mt-2 space-y-2">
                  <li>
                    <a
                      :class="{
                        'text-[var(--main-text-color)]':
                          currentSection === '#installation-monolithic'
                      }"
                      href="#installation-monolithic"
                      :aria-current="
                        currentSection === '#installation-monolithic' ? 'true' : undefined
                      "
                      ><span
                        v-if="currentSection === '#installation-monolithic'"
                        class="mr-1"
                        aria-hidden="true"
                        >#</span
                      ><span>Monolithic</span></a
                    >
                  </li>
                  <li>
                    <div>
                      <a
                        :class="{
                          'text-[var(--main-text-color)]': currentSection === '#installation-api'
                        }"
                        href="#installation-api"
                        :aria-current="currentSection === '#installation-api' ? 'true' : undefined"
                        ><span
                          v-if="currentSection === '#installation-api'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>API</span></a
                      >
                    </div>
                    <div class="ml-2 mt-2 space-y-1 flex flex-col text-sm">
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#installation-api-front-end'
                        }"
                        href="#installation-api-front-end"
                        :aria-current="
                          currentSection === '#installation-api-front-end' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#installation-api-front-end'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Front-End</span></a
                      >
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#installation-api-back-end'
                        }"
                        href="#installation-api-back-end"
                        :aria-current="
                          currentSection === '#installation-api-back-end' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#installation-api-back-end'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Back-End</span></a
                      >
                    </div>
                  </li>
                  <li>
                    <a
                      :class="{
                        'text-[var(--main-text-color)]':
                          currentSection === '#installation-production'
                      }"
                      href="#installation-production"
                      :aria-current="
                        currentSection === '#installation-production' ? 'true' : undefined
                      "
                      ><span
                        v-if="currentSection === '#installation-production'"
                        class="mr-1"
                        aria-hidden="true"
                        >#</span
                      ><span>Production</span></a
                    >

                    <ul class="ml-2 mt-2 space-y-2 text-sm">
                      <li>
                        <a
                          :class="{
                            'text-[var(--main-text-color)]':
                              currentSection === '#installation-production-shared-hosting'
                          }"
                          href="#installation-production-shared-hosting"
                          :aria-current="
                            currentSection === '#installation-production-shared-hosting'
                              ? 'true'
                              : undefined
                          "
                          ><span
                            v-if="currentSection === '#installation-production-shared-hosting'"
                            class="mr-1"
                            >#</span
                          ><span>Shared Hosting</span></a
                        >
                      </li>
                    </ul>
                    <ul class="ml-2 mt-2 space-y-2 text-sm">
                      <li>
                        <a
                          :class="{
                            'text-[var(--main-text-color)]':
                              currentSection === '#installation-production-vps'
                          }"
                          href="#installation-production-vps"
                          :aria-current="
                            currentSection === '#installation-production-vps' ? 'true' : undefined
                          "
                          ><span
                            v-if="currentSection === '#installation-production-vps'"
                            class="mr-1"
                            aria-hidden="true"
                            >#</span
                          ><span>VPS</span></a
                        >
                      </li>
                    </ul>
                  </li>
                </ul>
                <ul class="ml-2 mt-2 space-y-2">
                  <li>
                    <a
                      :class="{
                        'text-[var(--main-text-color)]': currentSection === '#troubleShooting'
                      }"
                      href="#troubleShooting"
                      :aria-current="currentSection === '#troubleShooting' ? 'true' : undefined"
                      ><span
                        v-if="currentSection === '#troubleShooting'"
                        class="mr-1"
                        aria-hidden="true"
                        >#</span
                      ><span>Troubleshooting</span></a
                    >
                  </li>
                </ul>
              </div>
            </div>

            <div class="flex flex-col">
              <span role="heading" aria-level="2" class="no-underline main-text-color font-bold"
                >Basics
              </span>
              <div class="mt-2">
                <div class="ml-2">
                  <a
                    :class="{ 'text-[var(--main-text-color)]': currentSection === '#components' }"
                    href="#components"
                    :aria-current="currentSection === '#components' ? 'true' : undefined"
                    ><span v-if="currentSection === '#components'" class="mr-1" aria-hidden="true"
                      >#</span
                    ><span>Componets</span></a
                  >
                </div>
                <ul class="ml-4 mt-2 space-y-2 text-sm">
                  <li>
                    <a
                      :class="{
                        'text-[var(--main-text-color)]': currentSection === '#components-widget'
                      }"
                      href="#components-widget"
                      :aria-current="currentSection === '#components-widget' ? 'true' : undefined"
                      ><span
                        v-if="currentSection === '#components-widget'"
                        class="mr-1"
                        aria-hidden="true"
                        >#</span
                      ><span>Widget</span></a
                    >
                  </li>
                  <li>
                    <a
                      :class="{
                        'text-[var(--main-text-color)]':
                          currentSection === '#components-ratingDistribution'
                      }"
                      href="#components-ratingDistribution"
                      :aria-current="
                        currentSection === '#components-ratingDistribution' ? 'true' : undefined
                      "
                      ><span
                        v-if="currentSection === '#components-ratingDistribution'"
                        class="mr-1"
                        aria-hidden="true"
                        >#</span
                      ><span>Rating Distribution</span></a
                    >
                  </li>
                  <li>
                    <a
                      :class="{
                        'text-[var(--main-text-color)]':
                          currentSection === '#components-subRatingDistribution'
                      }"
                      href="#components-subRatingDistribution"
                      :aria-current="
                        currentSection === '#components-subRatingDistribution' ? 'true' : undefined
                      "
                      ><span
                        v-if="currentSection === '#components-subRatingDistribution'"
                        class="mr-1"
                        >#</span
                      ><span>Sub Rating Distribution</span></a
                    >

                    <ul class="ml-2 mt-2 space-y-2 text-sm">
                      <li>
                        <a
                          :class="{
                            'text-[var(--main-text-color)]':
                              currentSection === '#components-subRatingDistribution-customTypes'
                          }"
                          href="#components-subRatingDistribution-customTypes"
                          :aria-current="
                            currentSection === '#components-subRatingDistribution-customTypes'
                              ? 'true'
                              : undefined
                          "
                          ><span
                            v-if="
                              currentSection === '#components-subRatingDistribution-customTypes'
                            "
                            class="mr-1"
                            >#</span
                          ><span>Customize Types</span></a
                        >
                      </li>
                    </ul>
                  </li>

                  <li>
                    <a
                      :class="{
                        'text-[var(--main-text-color)]':
                          currentSection === '#components-mediaGallery'
                      }"
                      href="#components-mediaGallery"
                      :aria-current="
                        currentSection === '#components-mediaGallery' ? 'true' : undefined
                      "
                      ><span
                        v-if="currentSection === '#components-mediaGallery'"
                        class="mr-1"
                        aria-hidden="true"
                        >#</span
                      ><span>Media Gallery</span></a
                    >
                  </li>

                  <li>
                    <a
                      :class="{
                        'text-[var(--main-text-color)]': currentSection === '#components-reviewList'
                      }"
                      href="#components-reviewList"
                      :aria-current="
                        currentSection === '#components-reviewList' ? 'true' : undefined
                      "
                      ><span
                        v-if="currentSection === '#components-reviewList'"
                        class="mr-1"
                        aria-hidden="true"
                        >#</span
                      ><span>Review List</span></a
                    >
                  </li>

                  <li>
                    <a
                      :class="{
                        'text-[var(--main-text-color)]': currentSection === '#components-reviewer'
                      }"
                      href="#components-reviewer"
                      :aria-current="currentSection === '#components-reviewer' ? 'true' : undefined"
                      ><span
                        v-if="currentSection === '#components-reviewer'"
                        class="mr-1"
                        aria-hidden="true"
                        >#</span
                      ><span>Reviewer</span></a
                    >
                  </li>
                </ul>
              </div>
            </div>

            <div class="flex flex-col">
              <span role="heading" aria-level="2" class="no-underline main-text-color font-bold"
                >Config</span
              >
              <ul class="mt-2 ml-2 space-y-2">
                <li>
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#config-publish'
                    }"
                    href="#config-publish"
                    :aria-current="currentSection === '#config-publish' ? 'true' : undefined"
                    ><span
                      v-if="currentSection === '#config-publish'"
                      class="mr-1"
                      aria-hidden="true"
                      >#</span
                    ><span>Publish</span></a
                  >
                </li>

                <li>
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#config-table'
                    }"
                    href="#config-table"
                    :aria-current="currentSection === '#config-table' ? 'true' : undefined"
                    ><span v-if="currentSection === '#config-table'" class="mr-1" aria-hidden="true"
                      >#</span
                    ><span>Change table/model</span></a
                  >
                </li>

                <li>
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#config-decimalRating'
                    }"
                    href="#config-decimalRating"
                    :aria-current="currentSection === '#config-decimalRating' ? 'true' : undefined"
                    ><span
                      v-if="currentSection === '#config-decimalRating'"
                      class="mr-1"
                      aria-hidden="true"
                      >#</span
                    ><span>Decimal Rating</span></a
                  >
                </li>

                <li>
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#config-subRating'
                    }"
                    href="#config-subRating"
                    :aria-current="currentSection === '#config-subRating' ? 'true' : undefined"
                    ><span
                      v-if="currentSection === '#config-subRating'"
                      class="mr-1"
                      aria-hidden="true"
                      >#</span
                    ><span>Sub Rating Types</span></a
                  >
                </li>

                <li>
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#config-media'
                    }"
                    href="#config-media"
                    :aria-current="currentSection === '#config-media' ? 'true' : undefined"
                    ><span v-if="currentSection === '#config-media'" class="mr-1" aria-hidden="true"
                      >#</span
                    ><span>Media</span></a
                  >

                  <ul class="ml-2 mt-2 space-y-2 text-sm">
                    <li>
                      <a
                        :class="{
                          'text-[var(--main-text-color)]': currentSection === '#config-mediaSize'
                        }"
                        href="#config-mediaSize"
                        :aria-current="currentSection === '#config-mediaSize' ? 'true' : undefined"
                        ><span
                          v-if="currentSection === '#config-mediaSize'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Media Size</span></a
                      >
                    </li>
                    <li>
                      <a
                        :class="{
                          'text-[var(--main-text-color)]': currentSection === '#config-mediaType'
                        }"
                        href="#config-mediaType"
                        :aria-current="currentSection === '#config-mediaType' ? 'true' : undefined"
                        ><span
                          v-if="currentSection === '#config-mediaType'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Media Types</span></a
                      >
                    </li>
                    <li>
                      <a
                        :class="{
                          'text-[var(--main-text-color)]': currentSection === '#config-mediaLimit'
                        }"
                        href="#config-mediaLimit"
                        :aria-current="currentSection === '#config-mediaLimit' ? 'true' : undefined"
                        ><span
                          v-if="currentSection === '#config-mediaLimit'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Media Limit</span></a
                      >
                    </li>
                  </ul>
                </li>

                <li class="mt-2">
                  <div>
                    <a
                      :class="{
                        'text-[var(--main-text-color)]': currentSection === '#config-pagination'
                      }"
                      href="#config-pagination"
                      :aria-current="currentSection === '#config-pagination' ? 'true' : undefined"
                      ><span
                        v-if="currentSection === '#config-pagination'"
                        class="mr-1"
                        aria-hidden="true"
                        >#</span
                      ><span>Pagination</span></a
                    >
                  </div>
                  <ul class="ml-4 mt-2 space-y-2 text-sm">
                    <li>
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#config-pagePagination'
                        }"
                        href="#config-pagePagination"
                        :aria-current="
                          currentSection === '#config-pagePagination' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#config-pagePagination'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Page Pagination</span></a
                      >
                    </li>

                    <li>
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#config-scrollPagination'
                        }"
                        href="#config-scrollPagination"
                        :aria-current="
                          currentSection === '#config-scrollPagination' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#config-scrollPagination'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Infinite Pagination</span></a
                      >
                    </li>
                  </ul>
                </li>

                <li>
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#config-permissions'
                    }"
                    href="#config-permissions"
                    :aria-current="currentSection === '#config-permissions' ? 'true' : undefined"
                    ><span
                      v-if="currentSection === '#config-permissions'"
                      class="mr-1"
                      aria-hidden="true"
                      >#</span
                    ><span>Permissions</span></a
                  >
                </li>

                <li>
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#config-otherOptions'
                    }"
                    href="#config-otherOptions"
                    :aria-current="currentSection === '#config-otherOptions' ? 'true' : undefined"
                    ><span
                      v-if="currentSection === '#config-otherOptions'"
                      class="mr-1"
                      aria-hidden="true"
                      >#</span
                    ><span>Other Options</span></a
                  >
                </li>
              </ul>
            </div>

            <div class="flex flex-col">
              <span role="heading" aria-level="2" class="no-underline main-text-color font-bold"
                >Theming
              </span>
              <ul class="mt-2 space-y-2">
                <li class="ml-2">
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#theming-basics'
                    }"
                    href="#theming-basics"
                    :aria-current="currentSection === '#theming-basics' ? 'true' : undefined"
                    ><span
                      v-if="currentSection === '#theming-basics'"
                      class="mr-1"
                      aria-hidden="true"
                      >#</span
                    ><span>Basics</span></a
                  >

                  <ul class="ml-4 mt-2 space-y-2 text-sm">
                    <li class="ml-2">
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#theming-basics-preset'
                        }"
                        href="#theming-basics-preset"
                        :aria-current="
                          currentSection === '#theming-basics-preset' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#theming-basics-preset'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Preset</span></a
                      >
                    </li>
                  </ul>
                  <ul class="ml-4 mt-2 space-y-2 text-sm">
                    <li class="ml-2">
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#theming-basics-colors'
                        }"
                        href="#theming-basics-colors"
                        :aria-current="
                          currentSection === '#theming-basics-colors' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#theming-basics-colors'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Colors</span></a
                      >
                    </li>
                  </ul>
                  <ul class="ml-4 mt-2 space-y-2 text-sm">
                    <li class="ml-2">
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#theming-basics-darkMode'
                        }"
                        href="#theming-basics-darkMode"
                        :aria-current="
                          currentSection === '#theming-basics-darkMode' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#theming-basics-darkMode'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Dark Mode</span></a
                      >
                    </li>
                  </ul>
                </li>
              </ul>
              <ul class="mt-2 space-y-2">
                <li class="ml-2">
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#theming-advanced'
                    }"
                    href="#theming-advanced"
                    :aria-current="currentSection === '#theming-advanced' ? 'true' : undefined"
                    ><span
                      v-if="currentSection === '#theming-advanced'"
                      class="mr-1"
                      aria-hidden="true"
                      >#</span
                    ><span>Advanced</span></a
                  >

                  <ul class="ml-4 mt-2 space-y-2 text-sm">
                    <li class="ml-2">
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#theming-frontendtech'
                        }"
                        href="#theming-frontendtech"
                        :aria-current="
                          currentSection === '#theming-frontendtech' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#theming-frontendtech'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Frontend Technologies</span></a
                      >
                    </li>
                    <li class="ml-2">
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#theming-publishAssets'
                        }"
                        href="#theming-publishAssets"
                        :aria-current="
                          currentSection === '#theming-publishAssets' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#theming-publishAssets'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Publish Assets</span></a
                      >
                    </li>

                    <li class="ml-2">
                      <a
                        :class="{
                          'text-[var(--main-text-color)]': currentSection === '#theming-buildAssets'
                        }"
                        href="#theming-buildAssets"
                        :aria-current="
                          currentSection === '#theming-buildAssets' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#theming-buildAssets'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Build Assets</span></a
                      >
                    </li>
                  </ul>
                </li>
                <li class="ml-4 text-sm">
                  <div class="ml-2">
                    <a
                      :class="{
                        'text-[var(--main-text-color)]': currentSection === '#customization'
                      }"
                      href="#customization"
                      :aria-current="currentSection === '#customization' ? 'true' : undefined"
                      ><span
                        v-if="currentSection === '#customization'"
                        class="mr-1"
                        aria-hidden="true"
                        >#</span
                      ><span>Customization</span></a
                    >
                  </div>
                  <ul class="ml-4 mt-2 space-y-2 text-sm">
                    <li>
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#customization-components'
                        }"
                        href="#customization-components"
                        :aria-current="
                          currentSection === '#customization-components' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#customization-components'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Components</span></a
                      >
                    </li>
                    <li>
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#customization-presets'
                        }"
                        href="#customization-presets"
                        :aria-current="
                          currentSection === '#customization-presets' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#customization-presets'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Presets</span></a
                      >
                    </li>
                  </ul>
                </li>
              </ul>
            </div>

            <div class="flex flex-col">
              <span role="heading" aria-level="2" class="no-underline main-text-color font-bold"
                >AI Integration</span
              >
              <ul class="mt-2 space-y-2">
                <li class="ml-2">
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#ai-integration'
                    }"
                    href="#ai-integration"
                    :aria-current="currentSection === '#ai-integration' ? 'true' : undefined"
                    ><span
                      v-if="currentSection === '#ai-integration'"
                      class="mr-1"
                      aria-hidden="true"
                      >#</span
                    ><span>Intro</span></a
                  >
                </li>

                <li class="ml-2">
                  <a
                    :class="{
                      'text-[var(--main-text-color)]':
                        currentSection === '#ai-integration-requirements'
                    }"
                    href="#ai-integration-requirements"
                    :aria-current="
                      currentSection === '#ai-integration-requirements' ? 'true' : undefined
                    "
                    ><span
                      v-if="currentSection === '#ai-integration-requirements'"
                      class="mr-1"
                      aria-hidden="true"
                      >#</span
                    ><span>Requirements</span></a
                  >
                </li>

                <li class="mt-2">
                  <div class="ml-2">
                    <a
                      :class="{
                        'text-[var(--main-text-color)]':
                          currentSection === '#ai-integration-enable-features'
                      }"
                      href="#ai-integration-enable-features"
                      :aria-current="
                        currentSection === '#ai-integration-enable-features' ? 'true' : undefined
                      "
                      ><span
                        v-if="currentSection === '#ai-integration-enable-features'"
                        class="mr-1"
                        >#</span
                      ><span>Enable Features</span></a
                    >
                  </div>
                  <ul class="ml-4 mt-2 space-y-2 text-sm">
                    <li>
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#ai-integration-enable-sentiment-detector-feature'
                        }"
                        href="#ai-integration-enable-sentiment-detector-feature"
                        :aria-current="
                          currentSection === '#ai-integration-enable-sentiment-detector-feature'
                            ? 'true'
                            : undefined
                        "
                        ><span
                          v-if="
                            currentSection === '#ai-integration-enable-sentiment-detector-feature'
                          "
                          class="mr-1"
                          >#</span
                        ><span>Enable Sentiment Detector</span></a
                      >
                    </li>
                    <li>
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#ai-integration-enable-integrty-checks'
                        }"
                        href="#ai-integration-enable-integrty-checks"
                        :aria-current="
                          currentSection === '#ai-integration-enable-integrty-checks'
                            ? 'true'
                            : undefined
                        "
                        ><span
                          v-if="currentSection === '#ai-integration-enable-integrty-checks'"
                          class="mr-1"
                          >#</span
                        ><span>Enable Integrity Checks</span></a
                      >
                    </li>
                  </ul>
                </li>
              </ul>
            </div>

            <div class="flex flex-col">
              <span role="heading" aria-level="2" class="no-underline main-text-color font-bold"
                >API</span
              >
              <div class="mt-2">
                <div class="ml-2">
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#api-reference'
                    }"
                    href="#api-reference"
                    :aria-current="currentSection === '#api-reference' ? 'true' : undefined"
                    ><span
                      v-if="currentSection === '#api-reference'"
                      class="mr-1"
                      aria-hidden="true"
                      >#</span
                    ><span>API Reference</span></a
                  >
                </div>
                <div class="ml-2 mt-2">
                  <a
                    :class="{
                      'text-[var(--main-text-color)]': currentSection === '#api-traits'
                    }"
                    href="#api-traits"
                    :aria-current="currentSection === '#api-traits' ? 'true' : undefined"
                    ><span v-if="currentSection === '#api-traits'" class="mr-1" aria-hidden="true"
                      >#</span
                    ><span>Traits</span></a
                  >
                  <ul class="ml-4 mt-2 space-y-2 text-sm">
                    <li>
                      <a
                        :class="{
                          'text-[var(--main-text-color)]':
                            currentSection === '#api-traits-reviewable'
                        }"
                        href="#api-traits-reviewable"
                        :aria-current="
                          currentSection === '#api-traits-reviewable' ? 'true' : undefined
                        "
                        ><span
                          v-if="currentSection === '#api-traits-reviewable'"
                          class="mr-1"
                          aria-hidden="true"
                          >#</span
                        ><span>Reviewable</span></a
                      >
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isWideViewport = () => document.documentElement.clientWidth >= 1280

const show = ref<boolean>(isWideViewport())

const sideBar = ref<HTMLElement>()
const showButton = ref<HTMLButtonElement>()

const currentSection = computed(() => {
  return route.hash
})

function openNav() {
  show.value = true
  nextTick(() => document.querySelector<HTMLElement>('#doc-nav a')?.focus({ preventScroll: true }))
}

function closeNav() {
  show.value = false
  nextTick(() => showButton.value?.focus())
}

const onClickOutside = (event: Event) => {
  if (isWideViewport()) {
    return
  }

  if (showButton.value?.contains(event.target as Node)) {
    show.value = true
    return
  }

  if (!sideBar.value?.contains(event.target as Node)) {
    show.value = false
  }
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && show.value && !isWideViewport()) {
    closeNav()
  }
}

const onResize = () => {
  show.value = isWideViewport()
}

watch(
  () => route.hash,
  () => {
    if (!isWideViewport()) {
      show.value = false
    }
  }
)

onMounted(() => {
  document.addEventListener('click', onClickOutside)
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onClickOutside)
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
})
</script>

<style scoped>
a {
  text-decoration: none;
}

a:hover {
  color: var(--main-text-color);
}

aside * a {
  text-decoration: none !important;
}

.font-bold {
  font-weight: bold !important;
}
</style>
