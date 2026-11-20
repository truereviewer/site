<template>
  <DocumentationSection id="installation">
    <template #header> Installation </template>
    <template #content>
      <p>
        You can install TrueReviewer in your monolithic Laravel project(server-side rendering) or
        API project(with a separate back-end and vue.js front-end).
      </p>

      <div class="space-y-6">
        <h3 id="installation-monolithic" class="mb-6 !text-2xl">
          Monolithic (server-side rendering)
          <a
            href="#installation-monolithic"
            class="section-permalink"
            aria-label="Link to this section"
            >#</a
          >
        </h3>
        <AlertComponent type="notice">
          <p>
            You should have read-only access to the reviewer repositories. For more information,
            please refer to the
            <a class="no-underline text-orange-400 inline-block pb-1" href="/#sponserware"
              >Sponserware</a
            >
            section.
          </p>
        </AlertComponent>

        <iframe
          class="aspect-video border w-full"
          src="https://www.youtube.com/embed/Jdp7xRmY7r4?si=akKGe2cM33hedxNk"
          title="TrueReviewer installation walkthrough video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>

        <AlertComponent type="notice">
          <p>
            If you are using token-based authentication (classic token with full repo scope) for
            GitHub in a development environment, you might not need to follow
            <a
              class="underline"
              href="#installation-step1"
              aria-label="Step 1 of the Monolithic installation"
              >step1</a
            >
            and
            <a
              class="underline"
              href="#installation-step2"
              aria-label="Step 2 of the Monolithic installation"
              >step2</a
            >
          </p>
        </AlertComponent>

        <div class="space-y-4">
          <h3 id="installation-step1">
            Step-1
            <a
              href="#installation-step1"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h3>
          <p>
            Obtain a <b>classic</b> personal access token (fine-grained tokens won't support) with
            repo scope (Full control of private repositories) access to the following TrueReviewer
            Repositories.
          </p>
          <ul class="!mt-2 ml-2 list-disc list-inside">
            <li>
              <a
                class="underline"
                href="https://github.com/truereviewer/sdk"
                target="_blank"
                rel="noopener"
                >TrueReviewer SDK</a
              >
            </li>
            <li>
              <a
                class="underline"
                href="https://github.com/truereviewer/vur-front"
                target="_blank"
                rel="noopener"
              >
                TrueReviewer vue-front
              </a>
            </li>

            <li>
              <a
                class="underline"
                href="https://github.com/truereviewer/reviewer"
                target="_blank"
                rel="noopener"
              >
                TrueReviewer Reviewer
              </a>
            </li>
          </ul>

          <p class="flex flex-col gap-y-4 !mb-8">
            <code class="code-inline"
              >Settings &rarr; Developer settings &rarr; Personal access tokens &rarr; Tokens
              (classic)</code
            >
            <img
              class="lg:object-none"
              :src="PATToken"
              alt="GitHub personal access token scope selection with the repo scope, Full control of private repositories, checked"
            />
          </p>
        </div>

        <div class="space-y-4">
          <h3 id="installation-step2">
            Step-2
            <a
              href="#installation-step2"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h3>
          <p>
            Create <code class="code-inline">auth.json</code> in the root of your project and
            include the token.
          </p>

          <CodeBlock language="bash" :code="authJson" />

          <AlertComponent type="danger">
            <p>
              You should never add auth.json file to a VCS. Make sure you have add it to the
              <code class="code-inline">.gitignore</code>
            </p>
            <div>
              <CodeBlock language="bash" code="auth.json" />
            </div>
          </AlertComponent>
        </div>

        <div class="space-y-4">
          <h3 id="installation-step3">
            Step-3
            <a
              href="#installation-step3"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h3>
          <p>Next, add the repository URL to your composer.json file.</p>

          <CodeBlock language="bash" :code="addRepo" />
        </div>

        <div class="space-y-4">
          <h3 id="installation-step4">
            Step-4
            <a
              href="#installation-step4"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h3>
          <p>Install the reviewer via composer.</p>

          <CodeBlock language="bash" code="composer require truereviewer/reviewer" />
        </div>
        <div class="space-y-4">
          <h3 id="installation-step5">
            Step-5
            <a
              href="#installation-step5"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h3>
          <p>Run below command to setup the package.</p>

          <CodeBlock language="bash" code="php artisan reviewer:setup" />
        </div>

        <div class="space-y-4">
          <h3 id="installation-step6">
            Step-6
            <a
              href="#installation-step6"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h3>
          <p>
            Add <code class="code-inline">id</code> attribute to the root element and assign it
            value <code class="code-inline">reviewer</code>. Then include the reviewer assets in
            your template by adding <code class="code-inline">@reviewerStyles</code> and
            <code class="code-inline">@reviewerScripts</code> as shown below.
          </p>

          <CodeBlock language="html" :code="includeAssets" />
        </div>

        <div class="space-y-4">
          <h3 id="installation-step7">
            Step-7
            <a
              href="#installation-step7"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h3>
          <p>
            The Reviewable model must extend the Reviewable class. Since this class extends the
            <code class="code-inline">Model</code>
            class, you can leverage all the features and functionality provided by the base model.
          </p>

          <CodeBlock language="php" :code="extendClass" />
        </div>

        <div class="space-y-4">
          <h3 id="installation-step8">
            Step-8
            <a
              href="#installation-step8"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h3>
          <p>
            Use the components wherever needed. Refer to the Components section for detailed
            guidance. Each component requires <code>id</code> and <code>modelType</code> props.
          </p>

          <CodeBlock language="php" :code="useComponent" />
        </div>
      </div>

      <div class="!mt-12">
        <h3 id="installation-api" class="mb-6 !text-2xl">
          API (with a separate back-end and vue.js front-end)
          <a href="#installation-api" class="section-permalink" aria-label="Link to this section"
            >#</a
          >
        </h3>

        <AlertComponent type="notice">
          <p>
            You should have read-only access to the reviewer repository. For more information,
            please refer to the
            <a class="no-underline text-orange-400 inline-block pb-1" href="/#sponserware"
              >Sponserware</a
            >
            section.
          </p>
        </AlertComponent>

        <div class="mb-6">
          <h3 id="installation-api-front-end">
            Front-End (Vue.js)
            <a
              href="#installation-api-front-end"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h3>
          <div class="!mt-4">
            <div class="space-y-4">
              <div>
                <h4 id="installation-api-front-end-step1" class="!text-lg">
                  Step-1
                  <a
                    href="#installation-api-front-end-step1"
                    class="section-permalink"
                    aria-label="Link to this section"
                    >#</a
                  >
                </h4>
                <p class="!mt-2">
                  Obtain a classic personal access token with full repo scope to the
                  <a
                    class="underline"
                    href="https://github.com/truereviewer/vue-front"
                    target="_blank"
                    rel="noopener"
                    >Reviewer vue-front repository
                  </a>
                  &nbsp; as described in
                  <a
                    class="underline"
                    href="#installation-step1"
                    aria-label="Step 1 of the Monolithic installation"
                    >step-1</a
                  >.
                </p>
              </div>
              <div>
                <h4 id="installation-api-front-end-step2" class="!text-lg">
                  Step-2
                  <a
                    href="#installation-api-front-end-step2"
                    class="section-permalink"
                    aria-label="Link to this section"
                    >#</a
                  >
                </h4>
                <p class="!mt-2">
                  Add the package to the dependencies array in the following format.
                </p>
                <CodeBlock language="js" :code="addRepoPackageJson" />
              </div>
              <div>
                <h4 id="installation-api-front-end-step3" class="!text-lg">
                  Step-3
                  <a
                    href="#installation-api-front-end-step3"
                    class="section-permalink"
                    aria-label="Link to this section"
                    >#</a
                  >
                </h4>
                <p class="!mt-2">Install the package.</p>
                <CodeBlock language="bash" code="npm install @truereviewer/vue-front" />
              </div>
              <div>
                <h4 id="installation-api-front-end-step4" class="!text-lg">
                  Step-4
                  <a
                    href="#installation-api-front-end-step4"
                    class="section-permalink"
                    aria-label="Link to this section"
                    >#</a
                  >
                </h4>
                <p class="!mt-2">Setup the reviewer.</p>
                <CodeBlock language="js" :code="setupFrontend" />
              </div>
              <div>
                <h4 id="installation-api-front-end-step5" class="!text-lg">
                  Step-5
                  <a
                    href="#installation-api-front-end-step5"
                    class="section-permalink"
                    aria-label="Link to this section"
                    >#</a
                  >
                </h4>
                <p class="!mt-2">Use the components.</p>
                <p class="font-bold text-base !mt-2">Globally</p>
                <CodeBlock language="js" :code="useComponentsGlobaly" />

                <p class="font-bold text-base !mt-4">Locally</p>
                <CodeBlock language="js" :code="useComponentsLocally" />
              </div>
            </div>
          </div>
        </div>

        <div class="!mt-8">
          <h3 id="installation-api-back-end">
            Back-End
            <a
              href="#installation-api-back-end"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h3>

          <p class="!mt-4">
            Obtain a personal access token (fine-grained) with read-only access to the
            <a
              class="underline"
              href="https://github.com/truereviewer/sdk"
              target="_blank"
              rel="noopener"
              >Reviewer sdk repository
            </a>
            &nbsp; as described in
            <a
              class="underline"
              href="#installation-step1"
              aria-label="Step 1 of the Monolithic installation"
              >step-1</a
            >.
          </p>

          <p class="!mt-4">
            The steps
            <a
              class="text-[var(--main-text-color)] font-bold"
              href="#installation-step1"
              aria-label="Step 1 of the Monolithic installation for the API back-end"
              >Step-1</a
            >,
            <a
              class="text-[var(--main-text-color)] font-bold"
              href="#installation-step2"
              aria-label="Step 2 of the Monolithic installation for the API back-end"
              >Step-2</a
            >,
            <a
              class="text-[var(--main-text-color)] font-bold"
              href="#installation-step3"
              aria-label="Step 3 of the Monolithic installation for the API back-end"
              >Step-3</a
            >,
            <a
              class="text-[var(--main-text-color)] font-bold"
              href="#installation-step4"
              aria-label="Step 4 of the Monolithic installation for the API back-end"
              >Step-4</a
            >,
            <a
              class="text-[var(--main-text-color)] font-bold"
              href="#installation-step5"
              aria-label="Step 5 of the Monolithic installation for the API back-end"
              >Step-5</a
            >
            and
            <a
              class="text-[var(--main-text-color)] font-bold"
              href="#installation-step7"
              aria-label="Step 7 of the Monolithic installation for the API back-end"
              >Step-7</a
            >
            should be followed in order.
          </p>

          <div>
            <p class="!mt-4">
              <a
                class="text-[var(--main-text-color)] font-bold"
                href="#installation-step4"
                aria-label="Step 4 of the Monolithic installation for the API back-end"
                >Step-4</a
              >
              is slighly differ.
            </p>
            <CodeBlock language="bash" code="composer require truereviewer/sdk" />
          </div>
        </div>
      </div>
      <div class="space-y-6 !mt-12">
        <h3 id="installation-production" class="mb-2 !text-3xl">
          Production
          <a
            href="#installation-production"
            class="section-permalink"
            aria-label="Link to this section"
            >#</a
          >
        </h3>
        <p>This section will guide you for the production deployment.</p>
      </div>

      <div class="space-y-2 !mt-6">
        <h3 id="installation-production-shared-hosting" class="mb-2">
          Shared Hosting
          <a
            href="#installation-production-shared-hosting"
            class="section-permalink"
            aria-label="Link to this section"
            >#</a
          >
        </h3>
        <p>
          You don't need to to do anything particularly. You're good to go as long as you copy
          essential files.
        </p>
      </div>

      <div class="space-y-2 !mt-6">
        <h3 id="installation-production-vps" class="mb-4">
          VPS
          <a
            href="#installation-production-vps"
            class="section-permalink"
            aria-label="Link to this section"
            >#</a
          >
        </h3>
        <h4>Prerequisites</h4>
        <ul class="!mb-6 list-disc list-inside">
          <li>Git client</li>
          <li>Read/Write aceess to the project</li>
        </ul>

        <div class="!mb-8">
          <p>
            If you're using a VPS, make sure to complete
            <a
              class="text-[var(--main-text-color)] font-bold"
              aria-label="Step 2 of the Monolithic installation for the VPS deployment"
              href="#installation-step2"
              >Step-2</a
            >
            before installing composer dependencies. You can easily do this by automating a post
            deployment task as simillar following.
          </p>
          <CodeBlock language="bash" :code="authjsCreatecmd" />
        </div>

        <p class="!mb-8">
          After that, schedule the post-installation (one time after a new deployment) command:
        </p>
        <div>
          <CodeBlock language="bash" code="php artisan reviewer:setup" />
        </div>

        <AlertComponent type="notice">
          <p>
            Scheduling above commands simillar to the way you schedule Laravel's, post installation
            commands like
            <code class="code-inline">php artisan migrate</code> etc.
          </p>
        </AlertComponent>
      </div>
    </template>
  </DocumentationSection>
</template>

<script lang="ts" setup>
import AlertComponent from '../AlertComponent.vue'
import CodeBlock from '../CodeBlock.vue'
import DocumentationSection from './DocumentationSection.vue'
import PATToken from '@/assets/img/reviewer-pat-scope.png'

const addRepo = `
 "repositories": [
      {
          "type": "vcs",
          "url": "https://github.com/truereviewer/reviewer"
      }
  ]
`
const includeAssets = `
  <!doctype html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <link rel="icon" href="/favicon.ico" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Reviewer</title>

      @reviewerStyles
    </head>
    <body>
      <div id="reviewer"></div>
  
      @reviewerScripts
    </body>
  </html>
  `

const useComponent = `
  <reviewer id="{{$product->getKey()}}" model-type="{{$product->getMorphClass()}}"></reviewer>
  `

const extendClass = `
  <?php

  namespace App\\Models;

  use LakM\\Reviewer\\Models\\Reviewable;
  use TrueReviewer\\Reviewer\\Models\\Contracts\\ReviewableContract;
  use TrueReviewer\\Reviewer\\Models\\Concerns\\Reviewable;

  class Product implements ReviewableContract
  {
     use Reviewable;
  }
  `

const authJson = `
  {
    "github-oauth": {
        "github.com": "YOUR_TOKEN"
    }
  }
  `

const addRepoPackageJson = `
  "dependencies": {
    "@truereviewer/vue-front": "git+https://truereviewer:<GITHUB_TOKEN>@github.com/truereviewer/vue-front.git"
  }

  /* 
    if the token is e135191e-e1ca-43a8-b24b-03782bb83ea6
    "@truereviewer/vue-front": "git+https://truereviewer:e135191e-e1ca-43a8-b24b-03782bb83ea6@github.com/truereviewer/vue-front.git"
  */
  `

const setupFrontend = `
  \import { createApp } from 'vue'
  \import App from './App.vue'
  \import { TrueReviewer } from '@truereviewer/vue-front'

  \import '@truereviewer/vue-front/style.css'

  const app = createApp(App)
  /*
   * If your backend domain is https//demo.com 
   * REVIEWER_BACKEND_API_URL is https//demo.com/api 
   * You can change prefix here https://github.com/truereviewer/sdk/blob/4012f47187470fe485447cb7d2617b38513dce8c/config/reviewer.php#L63
   */
  app.use(TrueReviewer, { url: <REVIEWER_BACKEND_API_URL> }) // app.use(TrueReviewer, { url: https//demo.com/api })
  app.mount('#app')
`

const useComponentsGlobaly = `
  \import { TrueReviewer, ReviewWidget,RatingDistribution,SubRatingDistribution, ReviewMediaGallery, ReviewList, Reviewer } from '@truereviewer/vue-front'

  app
  .component('ReviewWidget', ReviewWidget)
  .component('RatingDistribution', RatingDistribution)
  .component('RatingDistribution', RatingDistribution)
  .component('SubRatingDistribution', SubRatingDistribution)
  .component('ReviewMediaGallery', ReviewMediaGallery)
  .component('ReviewList', ReviewList)
  .component('Reviewer', Reviewer)

  <template>
  <div>
    <Reviewer :id="1" modelType="App\\Models\\Product" />
  </div>
  </template>
`

const useComponentsLocally = `
<template>
  <div>
    <Reviewer :id="1" modelType="App\\Models\\Product" />
  </div>
</template>

\<script setup lang="ts">
\import { Reviewer, ReviewWidget } from '@truereviewer/vue-front'
\<script>
`

const authjsCreatecmd = `
cat > auth.json <<EOF
{
    "github-oauth": {
        "github.com": "$GITHUB_TOKEN"
    }
}
EOF
`
</script>
