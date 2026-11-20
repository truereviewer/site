<template>
  <SectionComponent>
    <template #header>{{ rcs.title() }}</template>
    <template #content>
      <div class="flex gap-y-4 not-prose mb-8">
        <div class="shadow border dark:border-[var(--dark-border-primary)]">
          <a
            :href="WidgetImg"
            target="_blank"
            rel="noopener"
            aria-label="Open full-size image of the review widget"
          >
            <img :src="WidgetImg" alt="TrueReviewer review widget" />
          </a>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-2 gap-y-8 w-full">
        <div class="flex flex-col gap-y-4">
          <div
            class="lg:h-[30rem] rounded shadow border dark:border-[var(--dark-border-primary)] pt-2"
          >
            <a
              :href="RatingDistributionImg"
              target="_blank"
              rel="noopener"
              aria-label="Open full-size image of the rating distribution"
            >
              <picture>
                <img
                  :src="RatingDistributionImg"
                  alt="Ratings summary with average score and star distribution bars"
                />
              </picture>
            </a>
          </div>
        </div>

        <div class="flex flex-col gap-y-4">
          <div
            class="lg:h-[30rem] rounded shadow border dark:border-[var(--dark-border-primary)] pt-2"
          >
            <a
              :href="SubRatingDistributionImg"
              target="_blank"
              rel="noopener"
              aria-label="Open full-size image of the sub rating distribution"
            >
              <picture>
                <img
                  :src="SubRatingDistributionImg"
                  alt="Reviewer recommendation percentage with key considerations sub ratings"
                />
              </picture>
            </a>
          </div>
        </div>

        <div class="flex flex-col gap-y-4 md:col-span-2 lg:col-span-1">
          <div
            class="lg:h-[30rem] rounded shadow border dark:border-[var(--dark-border-primary)] pt-2"
          >
            <a
              :href="MediaGalleryImgLg"
              target="_blank"
              rel="noopener"
              aria-label="Open full-size image of the media gallery"
            >
              <picture>
                <source media="(min-width:1024px)" :srcset="MediaGalleryImgLg" />
                <source media="(min-width:768px)" :srcset="MediaGalleryImgMd" />
                <img :src="MediaGalleryImgSm" alt="Media gallery" />
              </picture>
            </a>
          </div>
        </div>
      </div>
      <div class="mt-8 w-full shadow border dark:border-[var(--dark-border-primary)]">
        <div class="border dark:border-[var(--dark-border-primary)] w-full rounded p-4">
          <a
            :href="ReviewListLg41"
            target="_blank"
            rel="noopener"
            aria-label="Open full-size image of the review filters"
          >
            <picture class="!mb-0">
              <source media="(min-width:1024px)" :srcset="ReviewListLg41" />
              <source media="(min-width:768px)" :srcset="ReviewListMd41" />
              <img
                class="object-fill min-[1366px]:object-none"
                :src="ReviewListSm41"
                alt="Review list filters with rating, recommendation and sub-rating options"
              />
            </picture>
          </a>

          <a
            :href="ReviewListLg42"
            target="_blank"
            rel="noopener"
            aria-label="Open full-size image of the review entries"
          >
            <img
              class="hidden lg:inline object-fill min-[1366px]:object-none !mt-0"
              :src="ReviewListLg42"
              alt="Individual reviews with star ratings, sub ratings, reactions and report link"
            />
          </a>
          <a
            :href="ReviewListMd42"
            target="_blank"
            rel="noopener"
            aria-label="Open full-size image of the review entries"
          >
            <img
              class="hidden md:inline lg:hidden !mt-0"
              :src="ReviewListMd42"
              alt="Individual reviews with star ratings, sub ratings, reactions and report link"
            />
          </a>
          <a
            :href="ReviewListSm42"
            target="_blank"
            rel="noopener"
            aria-label="Open full-size image of the review entries"
          >
            <img
              class="inline md:hidden !mt-0"
              :src="ReviewListSm42"
              alt="Individual reviews with star ratings, sub ratings, reactions and report link"
            />
          </a>
        </div>
      </div>
    </template>
  </SectionComponent>
</template>

<script setup lang="ts">
import SectionComponent from '@/components/SectionComponent.vue'
import { ReviewerComponent } from '@/enums/ReviewerComponent'
import { ReviewerComponentService } from '@/services/ReviewerComponentService'
import WidgetImg from '@/assets/img/reviewer/widget.png'
import RatingDistributionImg from '@/assets/img/reviewer/lg/1.png'
import SubRatingDistributionImg from '@/assets/img/reviewer/lg/2.png'
import MediaGalleryImgMd from '@/assets/img/reviewer/md/3.png'
import MediaGalleryImgLg from '@/assets/img/reviewer/lg/3.png'
import MediaGalleryImgSm from '@/assets/img/reviewer/sm/3.png'
import ReviewListLg41 from '@/assets/img/reviewer/lg/4-1.png'
import ReviewListMd41 from '@/assets/img/reviewer/md/4-1.png'
import ReviewListSm41 from '@/assets/img/reviewer/sm/4-1.png'
import ReviewListLg42 from '@/assets/img/reviewer/lg/4-2.png'
import ReviewListMd42 from '@/assets/img/reviewer/md/4-2.png'
import ReviewListSm42 from '@/assets/img/reviewer/sm/4-2.png'

const rcs = new ReviewerComponentService(ReviewerComponent.BIG_PICTURE)
</script>
