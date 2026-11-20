<template>
  <main id="main" class="antialiased">
    <div class="prose lg:prose-lg xl:prose-xl dark:prose-invert max-w-none overflow-hidden">
      <HeaderSection />
      <DemoVideo />
      <ReviewerDescription />
      <FeaturesComponent />
      <WhyTrueReviewer />
      <AIComponent />
      <ComponentsComponent />
      <BigPicture />
      <TechnologiesComponent />
      <SponserwareComponent />
      <FrequentlyAskedQuestions />
    </div>
  </main>
  <FooterComponent />
  <TopButtonNavigation />
</template>

<script setup lang="ts">
import BigPicture from '@/components/home/sections/BigPicture.vue'
import HeaderSection from '@/components/home/sections/HeaderSection.vue'
import ReviewerDescription from '@/components/home/sections/ReviewerDescription.vue'
import SponserwareComponent from '@/components/home/sections/SponserwareComponent.vue'
import TechnologiesComponent from '@/components/home/sections/TechnologiesComponent.vue'
import DemoVideo from '@/components/home/sections/DemoVideo.vue'
import FeaturesComponent from '@/components/home/sections/FeaturesComponent.vue'

import FrequentlyAskedQuestions from '@/components/home/sections/FrequentlyAskedQuestions.vue'
import ComponentsComponent from '@/components/home/sections/ComponentsComponent.vue'
import WhyTrueReviewer from '@/components/home/sections/WhyTrueReviewer.vue'
import FooterComponent from '@/components/FooterComponent.vue'
import { useMetaTags } from '@/composables/useMetaTags'
import AIComponent from '@/components/home/sections/AIComponent.vue'
import TopButtonNavigation from '@/components/TopButtonNavigation.vue'

useMetaTags({
  title: 'TrueReviewer - Laravel Review & Rating System',
  description:
    'TrueReviewer is a Laravel package for reviews and ratings. Let users share honest feedback, rate products or services, and manage review data effortlessly.'
})
</script>
