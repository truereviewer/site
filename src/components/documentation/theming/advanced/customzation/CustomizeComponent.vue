<template>
  <div id="customization" class="!mt-8">
    <h3>Customization</h3>
    <div>
      <AlertComponent class="mt-4" type="notice">
        You should've published the reviewer assets. You can refer the instruction
        <a class="font-bold" href="#theming-publishAssets"> here. </a>
      </AlertComponent>
      <p>
        Reviewer leverge the primevue ui components package. So you can customize reviewer
        components as described in the
        <a
          class="font-bold"
          href="https://primevue.org/theming/styled/"
          target="_blank"
          rel="noopener"
        >
          documentation.
        </a>
      </p>

      <div class="space-y-6">
        <div class="space-y-4">
          <h4 id="customization-components">
            Components
            <a
              href="#customization-components"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h4>
          <p>
            All the reviewer components are published at
            <code class="code-inline">/resources/reviewer/ts</code>
            you are free to cunstomize components as you wish but make sure to
            <a class="font-bold" href="#theming-buildAssets">build assets.</a>
          </p>
        </div>

        <div class="space-y-4">
          <h4 id="customization-presets">
            Presets
            <a
              href="#customization-presets"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h4>
          <p>
            Reviewer support serveral
            <a
              class="font-bold"
              href="https://primevue.org/theming/styled/#presets"
              target="_blank"
              rel="noopener"
              >presets.
            </a>
            Reviewer uses Aura theme by default. You can change it in
            <code class="code-inline">app.ts</code> file, in
            <code class="code-inline">/resources/reviewer/ts/app.ts</code> path.
          </p>
          <div>
            <CodeBlock language="ts" :code="defaultTheme" />
          </div>
        </div>

        <div class="space-y-4">
          <h4 id="customization-customizing-presets">
            Customizing Presets
            <a
              href="#customization-customizing-presets"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h4>
          <p>
            With primevue, customizing presets are super easy. Let's imaging your site's main theme
            color indigo. You can change reviewer to match your main theme color(indigo) with below
            simple steps.

            <a
              class="font-bold"
              href="https://primevue.org/theming/styled/#presets"
              target="_blank"
              rel="noopener"
              >presets.
            </a>
          </p>
          <CodeBlock language="ts" :code="customPreset" />

          <div>
            <p>
              You can find predifined color sets
              <a
                class="font-bold"
                href="https://primevue.org/theming/styled/#colors"
                target="_blank"
                rel="noopener"
                >here.</a
              >
            </p>

            <p>
              Please consult primevue
              <a class="font-bold" href="https://primevue.org/theming/styled/#customization"
                >documentation</a
              >
              for more customization options.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import AlertComponent from '@/components/AlertComponent.vue'
import CodeBlock from '@/components/CodeBlock.vue'

const defaultTheme = `
  \import Lara from 'primevue/themes/aura'

  createApp({})
  ...
  .use(PrimeVue, {
    theme: {
      preset: Lara, // Changing to Lara preset
    },
  })
  ...
  .mount('#app')
`

const customPreset = `
  \import Aura from 'primevue/themes/aura'

  const MyPreset = definePreset(Aura, {
      semantic: {
          primary: {
              50: '{indigo.50}', // youcan use rgb color codes (#eef2ff)
              100: '{indigo.100}',
              200: '{indigo.200}',
              300: '{indigo.300}',
              400: '{indigo.400}',
              500: '{indigo.500}',
              600: '{indigo.600}',
              700: '{indigo.700}',
              800: '{indigo.800}',
              900: '{indigo.900}',
              950: '{indigo.950}'
          }
      }
  });

  createApp({})
    ...
    .use(PrimeVue, {
      theme: {
        preset: MyPreset, // Changing to MyPreset
      },
    })
    ...
    .mount('#app')
`
</script>
