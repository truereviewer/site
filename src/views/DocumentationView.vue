<template>
  <div
    class="max-w-none overflow-hidden font-serif text-lg antialiased documentation dark:bg-[var(--dark-bg-color)]"
  >
    <header
      class="relative px-6 bg-gradient-to-b dark:from-[oklch(from_var(--dark-bg-color)_l_c_h_/_40%)] dark:to-[oklch(from_var(--dark-bg-ternary-color)_l_c_h_/_90%)] from-[oklch(from_var(--primary-bg-color)_l_c_h_/_40%)] to-[oklch(from_var(--primary-bg-color)_l_c_h_/_90%)]"
    >
      <div class="flex justify-end">
        <HeaderNav hoverColor="rgb(239 68 68)" />
      </div>
    </header>
    <div class="flex">
      <SideBar />
      <main id="main" class="w-full xl:w-[75%] mt-4 space-y-8">
        <h1 class="mt-6 mb-2 px-4 lg:!px-16 text-[var(--main-text-color)]">
          TrueReviewer Documentation
        </h1>
        <RequirementsSection />
        <InstallationSection />
        <TroubleShooting />

        <ComponentsSection />

        <!--Config-->
        <PublishConfigs />
        <ChangeTable />
        <DecimalRating />
        <SubRating />
        <MediaGallery />
        <ReviewPagination />
        <ReviewPermissions />
        <OtherOptions />

        <!--Theming-->
        <BasicSection />
        <AdvancedSection />

        <AIComponent />

        <!--API-->
        <ApiReferenceComponent />
        <TraitComponent />

        <FooterComponent />

        <TopButtonNavigation />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import ComponentsSection from '@/components/documentation/ComponentsSection.vue'
import ChangeTable from '@/components/documentation/config/ChangeTable.vue'
import DecimalRating from '@/components/documentation/config/DecimalRating.vue'
import PublishConfigs from '@/components/documentation/config/PublishConfigs.vue'
import SubRating from '@/components/documentation/config/SubRating.vue'
import InstallationSection from '@/components/documentation/InstallationSection.vue'
import SideBar from '@/components/documentation/SideBar.vue'
import AdvancedSection from '@/components/documentation/theming/AdvancedSection.vue'
import HeaderNav from '@/components/home/sections/HeaderNav.vue'
import MediaGallery from '@/components/documentation/config/MediaGallery.vue'
import ReviewPagination from '@/components/documentation/config/ReviewPagination.vue'
import ReviewPermissions from '@/components/documentation/config/ReviewPermissions.vue'
import OtherOptions from '@/components/documentation/config/OtherOptions.vue'
import AIComponent from '@/components/documentation/AIComponent.vue'
import ApiReferenceComponent from '@/components/documentation/api/ApiReferenceComponent.vue'
import TraitComponent from '@/components/documentation/api/TraitComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'
import { useMetaTags } from '@/composables/useMetaTags'
import TopButtonNavigation from '@/components/TopButtonNavigation.vue'
import RequirementsSection from '@/components/documentation/RequirementsSection.vue'
import BasicSection from '@/components/documentation/theming/BasicSection.vue'
import TroubleShooting from '@/components/documentation/TroubleShooting.vue'

useMetaTags({
  title: 'Documentation - TrueReviewer',
  description:
    'Install, configure, and use TrueReviewer in your Laravel project. Full guide for reviews, ratings, API traits, and troubleshooting.'
})
</script>

<style lang="css">
hr {
  margin: 2px 0 !important;
}
</style>
