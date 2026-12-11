<template>
  <DocumentationSection>
    <template #header>
      API Reference
      <span id="api-reference" aria-hidden="true"></span>
    </template>
    <template #content>
      <div class="api-reference max-w-none !mt-4" v-html="renderedReference"></div>
    </template>
  </DocumentationSection>
</template>

<script lang="ts" setup>
import { marked } from 'marked'
import DocumentationSection from '@/components/documentation/DocumentationSection.vue'
import apiReference from './api-reference.md?raw'

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/<[^>]*>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

marked.use({
  renderer: {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens)
      const id = `api-reference-${slugify(text)}`

      return `<h${depth} id="${id}">${text}<a href="#${id}" class="section-permalink" aria-label="Link to this section">#</a></h${depth}>`
    },
    table({ header, rows }) {
      const renderCells = (cells: typeof header) =>
        cells
          .map((cell) => {
            const tag = cell.header ? 'th' : 'td'
            const scope = cell.header ? ' scope="col"' : ''
            const alignment = cell.align ? ` style="text-align: ${cell.align}"` : ''

            return `<${tag}${scope}${alignment}>${this.parser.parseInline(cell.tokens)}</${tag}>`
          })
          .join('')
      const renderedRows = rows
        .map((row) => `<tr>${renderCells(row)}</tr>`)
        .join('')

      return `<div class="api-table-scroll" tabindex="0" role="region" aria-label="API reference table, scroll horizontally"><table><thead><tr>${renderCells(header)}</tr></thead><tbody>${renderedRows}</tbody></table></div>`
    }
  }
})

const reference = apiReference.replace(/^# .*$/m, '').replace(/^> Generated from.*$\n?/m, '')

const renderedReference = marked.parse(reference)
</script>

<style scoped>
.api-reference :deep(h2),
.api-reference :deep(h3),
.api-reference :deep(h4) {
  scroll-margin-top: 2rem;
  margin: 1.5rem 0 1.5rem 0;
}

.api-reference :deep(h2) {
  margin: 3rem 0 1.5rem 0;
}

.api-reference :deep(h3),
.api-reference :deep(h4) {
  margin: 1rem 0 1rem 0;
}

.api-reference :deep(.api-table-scroll) {
  max-width: 100%;
  overflow-x: auto;
  margin: 1.5rem 0;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
}

.api-reference :deep(table) {
  width: 100%;
  min-width: 42rem;
  border-collapse: collapse;
  font-size: 0.875rem;
  line-height: 1.5;
}

.api-reference :deep(th),
.api-reference :deep(td) {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #e5e7eb;
  border-right: 1px solid #e5e7eb;
  text-align: left;
  vertical-align: top;
  overflow-wrap: anywhere;
}

.api-reference :deep(th:last-child),
.api-reference :deep(td:last-child) {
  border-right: 0;
}

.api-reference :deep(th) {
  background-color: #f3f4f6;
  color: #374151;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.025em;
  text-transform: uppercase;
  white-space: nowrap;
}

.api-reference :deep(tbody tr:nth-child(even)) {
  background-color: #f9fafb;
}

.api-reference :deep(tbody tr:hover) {
  background-color: #f3f4f6;
}

.api-reference :deep(tbody tr:last-child td) {
  border-bottom: 0;
}

@media (prefers-color-scheme: dark) {
  .api-reference :deep(.api-table-scroll) {
    border-color: var(--dark-border-primary);
  }

  .api-reference :deep(th),
  .api-reference :deep(td) {
    border-color: var(--dark-border-primary);
  }

  .api-reference :deep(th) {
    background-color: #374151;
    color: #f3f4f6;
  }

  .api-reference :deep(tbody tr:nth-child(even)) {
    background-color: var(--dark-bg-ternary-color);
  }

  .api-reference :deep(tbody tr:hover) {
    background-color: #374151;
  }
}

.api-reference :deep(h2) {
  font-size: 1.875rem;
}

.api-reference :deep(.section-permalink) {
  margin-left: 0.5rem;
  text-decoration: none;
}
</style>
