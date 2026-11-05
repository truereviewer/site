import type { MetaTags } from '@/interfaces'
import { useHead } from '@unhead/vue'

const SITE_URL = 'https://truereviewer.netlify.app'

export function useMetaTags(tags: MetaTags) {
  const title = tags.title
  const url = `${SITE_URL}${window.location.pathname}`
  const image = `${SITE_URL}/og.png`

  useHead({
    title,
    link: [{ rel: 'canonical', href: url }],
    meta: [
      // Meta tags
      { name: 'description', content: tags.description },

      // OG tags
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'TrueReviewer' },
      { property: 'og:title', content: title },
      { property: 'og:url', content: url },
      { property: 'og:description', content: tags.description },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'TrueReviewer preview image' },

      // Twitter Card
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:site', content: '@Truereviewer_LM' },
      { name: 'twitter:description', content: tags.description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: 'TrueReviewer preview image' }
    ]
  })
}
