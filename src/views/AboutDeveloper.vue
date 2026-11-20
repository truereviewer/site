<template>
  <div class="font-sans">
    <div
      class="px-4 dark:prose-invert prose max-w-none flex justify-end bg-gradient-to-b dark:from-[oklch(from_var(--dark-bg-color)_l_c_h_/_40%)] dark:to-[oklch(from_var(--dark-bg-ternary-color)_l_c_h_/_90%)] from-[oklch(from_var(--primary-bg-color)_l_c_h_/_40%)] to-[oklch(from_var(--primary-bg-color)_l_c_h_/_90%)]"
    >
      <HeaderNav />
    </div>

    <main id="main">
      <div
        class="flex justify-center items-center min-h-[16rem] p-4 bg-gradient-to-b dark:from-[oklch(from_var(--dark-bg-color)_l_c_h_/_40%)] dark:to-[oklch(from_var(--dark-bg-ternary-color)_l_c_h_/_90%)] from-[oklch(from_var(--primary-bg-color)_l_c_h_/_40%)] to-[oklch(from_var(--primary-bg-color)_l_c_h_/_90%)]"
      >
        <div class="prose lg:prose-lg dark:prose-invert !max-w-max">
          <h1
            class="!text-[var(--white-text-color)] dark:!text-[var(--dark-text-color)] !text-4xl !mb-0"
          >
            Hi 👋 I'am Lakshan Madhushanka (LakM)
          </h1>
          <div class="flex items-center ms-8">
            <blockquote class="prose lg:prose-lg dark:prose-invert">
              I develop high-quality web applications with passion, applying everything I've learned
              over the past 5+ years. Learn more about me
              <a href="https://lakm.lovestoblog.com/" target="_blank" rel="noopener" class=""
                ><span class="sr-only">Learn more about me </span>here
                <span class="sr-only">(opens in new tab)</span></a
              >
              on my personal site.
            </blockquote>
            <img
              :src="DeveloperImg"
              alt="Portrait of Lakshan Madhushanka"
              class="w-24 rounded-full border py-2 px-1"
            />
          </div>
        </div>
      </div>
      <div
        class="mx-4 lg:mx-12 prose lg:prose-lg dark:prose-invert max-w-none min-h-[calc(100svh-256px-66px-64px)] flex flex-col justify-start my-8 lg:ml-12"
      >
        <div>
          <h2>Motivation</h2>
          <p>
            I've worked on many e-commerce and SaaS projects over the years. Most of them required
            two key reusable features: a commenting system and a review system. We often had to rely
            on paid third party plugins because there were no suitable open source solutions that
            covered both the frontend and back-end effectively. A few packages handled the backend
            only. Frankly, building the backend isn't that time consuming thanks to Laravel's
            powerful capabilities. However, creating a polished, user friendly frontend requires
            significant time, effort, and creativity. So, I decided to tackle this problem for
            myself and for others. I'am a heavy user of open souce technologies so I also wanted to
            give someting back to the community. I started with the commenting system. After a huge
            effort, I was able to release
            <a
              href="https://github.com/Lakshan-Madushanka/laravel-comments"
              target="_blank"
              rel="noopener"
              >Commenter</a
            >
            to the community. With 350+ stars and over 10,000 downloads, it’s clear that the effort
            paid off.
            <a
              href="https://github.com/Lakshan-Madushanka/laravel-comments"
              target="_blank"
              rel="noopener"
              >Commenter</a
            >
            is full open-source and actively maintained.
          </p>
          <p>
            Then I began developing a review system. Commenter was built with Livewire, which made
            it cumbersome to use outside Livewire based projects. So, this time, I wanted to build
            something that works with any Laravel projects regardless of the technologies used. The
            plan was to make it open source from the start, but I ended up spending far more time
            and effort than I had anticipated. I had to sacrifice a lot of my personal and
            professional work to get it done. Because of that, I made the difficult decision to
            release it as sponsorware. I hope you find it fair to charge a small fee for the effort
            involved and I still hope to make it fully open source in the future, based on community
            feedback. I believe Reviewer is one of the most advanced review systems available for
            Laravel. I hope you enjoy using it and that it meets your needs. Reviewer will be
            actively maintained, and you're welcome to contact me with any questions at
            <a :href="'mailto:' + Contact.EMAIL" class="text-green-500">{{ Contact.EMAIL }}</a
            >.
          </p>
        </div>
        <div>
          <h2>Related Open-Source Projects</h2>
          <ul>
            <li><a href="https://github.com/Lakshan-Madushanka/laravel-comments">Commenter</a></li>
          </ul>
        </div>
        <div>
          <div>
            <h2 class="!mb-">Still doubting ?</h2>
            <p>Contact me through <a href="/contacts">@contacts</a></p>
          </div>
          <p>
            You can browse my
            <a href="https://github.com/Lakshan-Madushanka" target="_blank" rel="noopener"
              >GitHub repo<span class="sr-only"> on GitHub (opens in new tab)</span></a
            >
            track my contributions to open source.
          </p>
        </div>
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
import DeveloperImg from '@/assets/img/developer.png'

useMetaTags({
  title: 'About the Developer - TrueReviewer',
  description:
    'Meet the developer behind TrueReviewer, a Laravel review and rating system, and learn what else they are building.'
})
</script>
