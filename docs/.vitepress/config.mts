import { defineConfigWithTheme } from 'vitepress'
import baseConfig from 'vitepress-carbon/config'
import type { ThemeConfig } from 'vitepress-carbon/config'

// https://vitepress.dev/reference/site-config
export default defineConfigWithTheme<ThemeConfig>({  extends: baseConfig,
  base: "/Evils-of-Statism/",
  cleanUrls: true,
  sitemap: {
    hostname: 'https://zfentom.github.io/Evils-of-Statism/'
  },
  vite: {
    build: {
      cssMinify: 'lightningcss',
      target: 'esnext',
      sourcemap: false,
    }
},
transformHead() {
  return [
    [
      'style',
      {},
      `html, body, .VPContent, .vp-doc { font-family: 'IBM Plex Sans', sans-serif !important; }`
    ]
  ]
},

transformHtml(html) {
  return html.replace(
    /<link[^>]*href=["']https?:\/\/fonts\.googleapis\.com[^"']*["'][^>]*>/gi,
    ''
  )
},


  title: "Evils of Statism",
  description: "Arguments for why Statism is Evil",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
    //  { text: 'Examples', link: '/markdown-examples' }
    ],

sidebar: [
      {
        text: 'Arguments Against',
        items: [
          {
            text: 'Legal Positivism',
            link: '/arguments/legal-arguments/legal-positivism',
            items: [
              { text: 'Unjust Taxation', link: '/arguments/legal-arguments/unjust-taxation' },
              { text: 'Violation of Freedom', link: '/arguments/legal-arguments/violation-of-freedom' }
            ]
          },
          {
            text: 'Economics',
            link: '/arguments/economic-arguments/economics',
            items: [
              { text: 'ECP', link: '/arguments/economic-arguments/ecp' },
              { text: 'Local Knowledge Problem', link: '/arguments/economic-arguments/local-knowledge-problem' },
              { text: 'Market Distortions', link: '/arguments/economic-arguments/market-distortions' },
              { text: 'Regulatory Costs', link: '/arguments/economic-arguments/regulatory-costs' },
              { text: 'Rent Seeking', link: '/arguments/economic-arguments/rent-seeking' },
              { text: 'Monopolies', link: '/arguments/economic-arguments/monopolies', 
                items: [
                  { text: 'Intellectual Property', link: '/arguments/economic-arguments/intellectual-property' }
                ]
              },
              { text: 'Regulatory Capture', link: '/arguments/economic-arguments/regulatory-caputure' },
              { text: 'Public Choice Theory', link: '/arguments/economic-arguments/public-choice-theory' },
              { text: 'Inflation and Monetary Policy', link: '/arguments/economic-arguments/inflation-and-monetary-policy' }
            ]
          },
          {
            text: 'Political Authority and Individual Rights',
            link: '/arguments/authority-and-rights/political-authority-and-individual-rights',
            items: [
              { text: 'Consent and Coercion', link: '/arguments/authority-and-rights/consent-and-coercion' },
              { text: 'Monopoly on Force', link: '/arguments/authority-and-rights/monopoly-on-force' },
              { text: 'Taxation as Extortion', link: '/arguments/authority-and-rights/taxation' }
            ]
          }
        ]
      },
      {
        text: 'Alternative',
items: [
          {
            text: 'Anarcho-Capitalism',
            link: '/arguments/alternatives/anarcho-capitalism',
            items: [
              { text: 'Objective Law and Natural Rights', link: '/arguments/alternatives/objective-law-natural-rights' },
              { text: 'Free-Market Efficiency', link: '/arguments/alternatives/free-market-efficiency' },
              { text: 'Voluntary Cooperation', link: '/arguments/alternatives/voluntary-cooperation' },
              { text: 'Common Misconceptions', link: '/arguments/alternatives/common-misconceptions', 
                items: [
                  { text: 'Historical Examples', link: '/arguments/alternatives/historical-examples'  }
                ]
              },
              { text: 'Transition Strategy', link: '/arguments/alternatives/transition-strategy' }
            ]
          }
        ]
      },
      {
        items: [
          { text: 'Conclusion', link: '/arguments/conclusion' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Zfentom/Evils-of-Statism.git' }
    ]
  },
  head: [
        ['link', { rel: 'icon', href: '/Evils-of-Statism/scale.svg', type: 'image/svg+xml' }]
  ]
})
