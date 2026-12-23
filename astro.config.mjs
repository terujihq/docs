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
      // The pages in the order of the list. Each is a file in src/content/docs.
      sidebar: [
        { label: 'Use Teruji', items: ['index', 'how-it-works'] },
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
        defaultProps: { frame: 'none' },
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
