import { ToolConfig } from '@/types/tool'

export const SITE_URL = 'https://wtkpro.site'
export const AUTHOR_URL = 'https://abusufyan.xyz'

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://netizenlabs.online/#organization',
        'name': 'Netizen Labs',
        'url': 'https://netizenlabs.online',
        'logo': {
          '@type': 'ImageObject',
          'url': `${SITE_URL}/logo-optimized.webp`,
          'width': '512',
          'height': '512'
        },
        'sameAs': [
          'https://github.com/NetizenLabs/webtoolkitpro',
          'https://twitter.com/WebToolKitPro',
          'https://producthunt.com/products/webtoolkit-pro',
          'https://severancecalculator.xyz',
          'https://tradeconvert.pro',
          'https://abusufyan.xyz'
        ]
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#application`,
        'name': 'WebToolkit Pro',
        'url': SITE_URL,
        'applicationCategory': 'DeveloperApplication',
        'operatingSystem': 'All',
        'author': {
          '@type': 'Person',
          'name': 'Abu Sufyan',
          'sameAs': 'https://github.com/abusufyan-netizen'
        },
        'productionCompany': {
          '@id': 'https://netizenlabs.online/#organization'
        }
      }
    ]
  }
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    'url': SITE_URL,
    'name': 'WebToolkit Pro',
    'publisher': {
      '@id': 'https://netizenlabs.online/#organization'
    },
    'potentialAction': {
      '@type': 'SearchAction',
      'target': `${SITE_URL}/tools/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  }
}

export function generatePersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${AUTHOR_URL}/#person`,
    'name': 'Abu Sufyan',
    'url': AUTHOR_URL,
    'jobTitle': 'Founder, Netizen Labs',
    'worksFor': {
      '@id': 'https://netizenlabs.online/#organization'
    },
    'sameAs': [
      'https://www.linkedin.com/in/abusufyan-wtkpro',
      'https://github.com/abusufyan-netizen',
      'https://dev.to/abusufyan909'
    ],
    'knowsAbout': [
      {
        '@type': 'Thing',
        'name': 'Edge Computing',
        'sameAs': 'https://www.wikidata.org/wiki/Q1048805'
      },
      {
        '@type': 'Thing',
        'name': 'Technical SEO',
        'sameAs': 'https://www.wikidata.org/wiki/Q180711'
      },
      {
        '@type': 'Thing',
        'name': 'Software Architecture',
        'sameAs': 'https://www.wikidata.org/wiki/Q189725'
      },
      {
        '@type': 'Thing',
        'name': 'Client-Side Security',
        'sameAs': 'https://www.wikidata.org/wiki/Q11652'
      }
    ],
    'image': {
      '@type': 'ImageObject',
      'url': `${SITE_URL}/author-placeholder.png`
    }
  }
}

export function generateSoftwareSchema(tool: ToolConfig) {
  const url = `${SITE_URL}/tools/${tool.slug}/`
  
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${url}#software`,
    'name': tool.content?.title || tool.name,
    'description': tool.content?.description || `Free online ${tool.name} utility.`,
    'applicationCategory': tool.category,
    'operatingSystem': 'Web Browser',
    'url': url,
    'image': `${SITE_URL}/og-image.jpg`,
    'featureList': tool.content?.features?.join(', ') || 'Secure, fast, private',
    'isAccessibleForFree': true,
    'version': '1.0.0', // releaseDate batch stamps are not a version/freshness signal (Phase 1)
    'author': {
      '@id': `${AUTHOR_URL}/#person`
    },
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD',
      'availability': 'https://schema.org/InStock'
    },
    'publisher': {
      '@id': `${SITE_URL}/#organization`
    }
  }
}

export function generateFAQSchema(questions: { question: string, answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': questions.map(q => ({
      '@type': 'Question',
      'name': q.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': q.answer
      }
    }))
  }
}

export function generateHowToSchema(tool: ToolConfig) {
  if (!tool.content?.steps || tool.content.steps.length === 0) {
    return null;
  }

  const url = `${SITE_URL}/tools/${tool.slug}/`;

  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': `How to use the ${tool.name}`,
    'description': tool.content.how_it_works || tool.content.description,
    'image': `${SITE_URL}/og-image.jpg`,
    'step': tool.content.steps.map((step, idx) => ({
      '@type': 'HowToStep',
      'position': idx + 1,
      'name': step.name,
      'text': step.text,
      'url': `${url}#step-${idx + 1}`
    }))
  };
}
