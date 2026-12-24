import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://teruji.dev',
  base: '/docs',
  server: { port: 4322 },
  integrations: [
    starlight({
      title: 'Teruji docs',
      favicon: '/favicon.svg',
      // The picture that a shared link shows is the landing page's: public/dominoes.png in teruji-landing.
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://teruji.dev/dominoes.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'The app makes a promise. “Only its author and editors can see a draft.” Below it, painted wooden dominoes with faces. The blue ones have fallen asleep against a red one, which holds.' } },
      ],
      // The pages in the order of the list. Each is a file in src/content/docs.
      sidebar: [
        { label: 'Use Teruji', items: ['index', 'how-it-works', 'step-by-step'] },
        { label: 'Reference', items: ['commands', 'limits'] },
      ],
      customCss: ['./src/styles/docs.css'],
      components: {
        PageTitle: './src/components/PageTitle.astro',
        Sidebar: './src/components/Sidebar.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        SocialIcons: './src/components/Links.astro',
      },
      expressiveCode: {
        themes: ['github-dark', 'github-light'],
        useStarlightUiThemeColors: false,
        // Commands and reports wrap on a narrow screen. A `text` block is a report to read, so it has no copy button (docs.css).
        defaultProps: { frame: 'none', overridesByLang: { text: { wrap: true }, sh: { wrap: true } } },
        styleOverrides: {
          borderRadius: '10px',
          borderColor: 'var(--line)',
          codeBackground: 'var(--code)',
          codeFontSize: '.875rem',
          frames: {
            frameBoxShadowCssValue: 'none',
            tooltipSuccessBackground: 'var(--ink)',
            tooltipSuccessForeground: 'var(--page)',
          },
        },
        // A block marked `prompt` is a text to copy to an agent. It gets a large box in docs.css.
        shiki: { langAlias: { prompt: 'text' } },
      },
    }),
  ],
})
