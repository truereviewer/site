<template>
  <DocumentationSection id="config-pagination">
    <template #header> Pagination </template>
    <template #content>
      <p>Reviews are paginated by page. Reviewer support both page and infinite paginations.</p>
      <div class="space-y-12">
        <div class="space-y-2">
          <h3 id="config-pagePagination">
            Page Pagination
            <a
              href="#config-pagePagination"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h3>
          <p>Page numbers are displayed.</p>
          <CodeBlock language="javascript" :code="page" />
        </div>
        <div class="space-y-2">
          <h3 id="config-scrollPagination">
            Infinite Pagination
            <a
              href="#config-scrollPagination"
              class="section-permalink"
              aria-label="Link to this section"
              >#</a
            >
          </h3>
          <p>
            Load more button is displayed. Performance increase as
            <a
              class="font-bold"
              href="https://laravel.com/docs/11.x/pagination#cursor-pagination"
              target="_blank"
              rel="noopener"
              >cursor pagination</a
            >
            is used.
          </p>
          <CodeBlock language="javascript" :code="scroll" />
        </div>
      </div>
    </template>
  </DocumentationSection>
</template>

<script lang="ts" setup>
import CodeBlock from '@/components/CodeBlock.vue'
import DocumentationSection from '@/components/documentation/DocumentationSection.vue'

const page = `
    /**
     * Available options, page, scroll
     */
   'pagination' => 'page',
`

const scroll = `
  /**
   * Available options, page, scroll
   */
  'pagination' => 'scroll',
`
</script>
