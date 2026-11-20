<template>
  <SectionComponent class="flex flex-col items-start justify-center">
    <template #header>Components </template>
    <template #content>
      <div class="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 hover:cursor-pointer">
        <div
          ref="info"
          v-for="(img, name, index) in components"
          :key="name"
          class="text-center relative h-[25rem] border shadow rounded dark:border-[var(--dark-border-primary)]"
        >
          <div
            class="relative flex flex-col items-center justify-start w-full h-full overflow-hidden"
          >
            <h3
              :id="`component-card-title-${index}`"
              class="!px-4 !mt-4 flex justify-center items-center uppercase"
            >
              {{ img.title }}
            </h3>
            <div>
              <img
                :style="`width: ${img.width}`"
                :class="'w-[15rem] !my-2 ' + img.objectFit"
                :src="img.src"
                :alt="img.alt"
              />
            </div>
          </div>

          <button
            type="button"
            :aria-labelledby="`component-card-title-${index}`"
            class="absolute inset-0 z-10 m-0 p-0 border-none bg-transparent cursor-pointer"
            @click="showInfoDialog(img.component, img.title, index)"
          ></button>

          <v-icon
            class="absolute bottom-0 right-0"
            icon="$information"
            size="1.6rem"
            aria-hidden="true"
          />
        </div>
      </div>

      <v-dialog
        v-model="showDialog"
        :activator="dialogActivator"
        :aria-label="activeTitle ? `${activeTitle} details` : undefined"
        @afterLeave="onDialogLeave"
      >
        <template v-slot:default="{ isActive }">
          <v-card :title="activeTitle">
            <component class="prose lg:prose-lg max-w-none" :is="activeInfoComponent" />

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

<script setup lang="ts">
import { ref, useTemplateRef, shallowRef } from 'vue'
import type { Component } from 'vue'
import SectionComponent from '@/components/SectionComponent.vue'
import WidgetImg from '@/assets/img/reviewer/full-widget.png'
import StatsImg from '@/assets/img/reviewer/lg/1.png'
import RecommendationImg from '@/assets/img/reviewer/lg/2.png'
import SubRatingImg from '@/assets/img/reviewer/sub_rating.png'
import MediaGalleryImg from '@/assets/img/reviewer/media_gallery/1.jpeg'
import ModalImg from '@/assets/img/reviewer/review_modal_sm.png'
import ReviewImg from '@/assets/img/reviewer/review.png'
import FiltersImg from '@/assets/img/reviewer/filters_sm.png'
import FormImg from '@/assets/img/reviewer/form.png'
import WidgetInfo from '@/components/informations/WidgetInfo.vue'
import RatingDistributionInfo from '@/components/informations/RatingDistributionInfo.vue'
import SubRatingDistributionInfo from '@/components/informations/SubRatingDistributionInfo.vue'
import MediaGalleryInfo from '@/components/informations/MediaGalleryInfo.vue'
import ReviewListInfo from '@/components/informations/ReviewListInfo.vue'
import FiltersInfo from '@/components/informations/FiltersInfo.vue'
import FormInfo from '@/components/informations/FormInfo.vue'
import ModalInfo from '@/components/informations/ModalInfo.vue'

interface ImgComponent {
  name?: string
  component: Component
  src: string
  alt: string
  title: string
  objectFit: string
  id: string
  width: string
}

const components: Record<string, ImgComponent> = {
  widget: {
    name: 'widget',
    component: WidgetInfo,
    src: WidgetImg,
    alt: 'widget',
    title: 'widget',
    objectFit: 'object-none',
    id: 'component__widget',
    width: '15rem'
  },
  stats: {
    component: RatingDistributionInfo,
    src: StatsImg,
    alt: 'stats',
    title: 'Review Statistics',
    objectFit: 'object-contain',
    id: 'component__rating_distribution',
    width: '17rem'
  },
  recommendations: {
    component: SubRatingDistributionInfo,
    src: RecommendationImg,
    title: 'Recommendations',
    alt: 'recommendations',
    objectFit: 'object-contain',
    id: 'component__sub_rating_distribution',
    width: '15rem'
  },
  dynamicSubRatings: {
    component: SubRatingDistributionInfo,
    src: SubRatingImg,
    alt: 'dynamic sub ratings',
    title: 'dynamic sub ratings',
    objectFit: 'object-none',
    id: 'component__sub_rating_distribution',
    width: '100rem'
  },
  mediaGallery: {
    component: MediaGalleryInfo,
    src: MediaGalleryImg,
    alt: 'media gallery',
    title: 'Media Gallery',
    objectFit: 'object-contain',
    id: 'media__gallery',
    width: '25rem'
  },
  modal: {
    component: ModalInfo,
    src: ModalImg,
    alt: 'review modal',
    title: 'Review Modal',
    objectFit: 'object-contain',
    id: '',
    width: '14rem'
  },
  list: {
    component: ReviewListInfo,
    src: ReviewImg,
    alt: 'detailed review list',
    title: 'Detailed Review List',
    objectFit: 'object-contain',
    id: 'component__list',
    width: '18rem'
  },
  filters: {
    component: FiltersInfo,
    src: FiltersImg,
    alt: 'advanced filters',
    title: 'Advanced Filters',
    objectFit: 'object-contain',
    id: '',
    width: '18rem'
  },
  forms: {
    component: FormInfo,
    src: FormImg,
    alt: 'forms',
    title: 'Elegant Forms',
    objectFit: 'object-contain',
    id: '',
    width: '16rem'
  }
}

const infoRefs = useTemplateRef<HTMLDivElement[]>('info')

const dialogActivator = ref()
const showDialog = ref(false)

const activeInfoComponent = shallowRef()
const activeTitle = ref('')

function showInfoDialog(component: Component, title: string, index: number) {
  dialogActivator.value = infoRefs.value![index]
  activeInfoComponent.value = component
  activeTitle.value = title
  showDialog.value = true
}

function onDialogLeave() {
  dialogActivator.value = undefined
  activeInfoComponent.value = undefined
  activeTitle.value = ''
  showDialog.value = false
}
</script>

<style scoped>
h3 {
  font-size: 1.6rem !important;
  font-weight: normal !important;
}
</style>
