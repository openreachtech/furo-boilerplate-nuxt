import {
  defineNuxtConfig,
} from 'nuxt/config'

import furoEnv from './app/globals/furo-env'

// Reference: https://nuxt.com/docs/api/nuxt-config.
export default defineNuxtConfig({
  // `app/` holds the application code of furo, so the Nuxt directories stay at the root.
  // Reference: https://nuxt.com/docs/getting-started/upgrade#new-directory-structure.
  srcDir: '.',
  dir: {
    app: 'app',
  },

  // Nuxt App configuration: https://nuxt.com/docs/api/nuxt-config#app.
  app: {
    head: {
      title: '⋯', // Loading title, can not be empty.
      htmlAttrs: {
        lang: 'en',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },

  // Global CSS: https://nuxt.com/docs/api/nuxt-config#css.
  //
  // furo-nuxt 2.0.0 ships no stylesheet at all, so nothing here comes from the package.
  // Every entry is the application's own file, and no design decision is inherited.
  //
  // Nothing declares `@layer` either. If the application writes layered CSS, it states
  // its own layer order first; without a declaration, layers order by first appearance.
  //
  // furo-nuxt 1.12.0's stylesheets are the last version that shipped any, and they are
  // still readable if one of them is wanted as a starting point:
  //
  //   https://github.com/openreachtech/furo-nuxt/tree/1.12.0/lib/assets/css
  //
  //   `0000.furo.css`                          - a `reset, base, furo, app` @layer declaration
  //   `0010.variables-palette-color-scale.css` - a palette of named colour scales
  //   `0020.variables-z-index.css`             - z-index custom properties
  //   `0100.reset.css`                         - a reset for native HTML elements
  //   `0200.base.css`                          - a design for bare <button>, <h1>~<h3>,
  //                                              <input>, <p> and <section>
  //   `0300.gimmick.css`                       - locking <body> behind an open <dialog>
  //
  // The boilerplate copies none of them in. What a reset, a palette or a z-index scale
  // should be is the application's to decide.
  css: [
    '@openreachtech/furo-vue/lib/assets/css/furo.css',

    '~/assets/css/variables.css',

    '~/assets/css/main.css',
  ],

  // Plugins to run before rendering page: https://nuxt.com/docs/api/nuxt-config#plugins-1.
  // NOTE: Plugins at the top level of `~/plugins/` directory are auto-registered. You will only need
  // to use this if you have nested files. E.g. `~/plugins/bar/foo.ts` <- This won't be auto-registered.
  plugins: [
  ],

  // Configure Nuxt component auto-registration: https://nuxt.com/docs/api/nuxt-config#components.
  components: {
    dirs: [],
  },

  // Disable auto-import: https://nuxt.com/docs/guide/concepts/auto-imports#disabling-auto-imports.
  imports: {
    autoImport: false,
  },

  // Modules: https://nuxt.com/docs/api/nuxt-config#modules-1.
  modules: [
    '@nuxt/icon',
    '@openreachtech/furo-vue/nuxt',
  ],

  // Shared build configuration: https://nuxt.com/docs/api/nuxt-config#build.
  build: {
    transpile: [
    ],
  },

  hooks: {
    'pages:extend' (pages) {
      kickOutJsFilesFromPages({
        pages,
      })
    },
  },

  // Runtime configuration: https://nuxt.com/docs/api/nuxt-config#runtimeconfig
  runtimeConfig: {
    // on server
    ...furoEnv,

    // on client
    public: {
      ENDPOINT_URL: furoEnv.ENDPOINT_URL,
      WEBSOCKET_URL: furoEnv.WEBSOCKET_URL,
      RENCHAN_RESTFUL_API_BASE_URL: furoEnv.RENCHAN_RESTFUL_API_BASE_URL,
    },
  },

  // To enable Server-Side Rendering or not: https://nuxt.com/docs/api/nuxt-config#ssr
  ssr: false,

  // Vite: https://nuxt.com/docs/api/nuxt-config#vite
  vite: {
    build: {
      // 'esnext' is chosen as the build target to leverage the latest JavaScript features
      // and ensure compatibility with modern browsers. This helps optimize performance
      // and reduce polyfill usage in the final build.
      target: 'esnext',
    },
  },

  // Restart dev server when changed: https://nuxt.com/docs/api/nuxt-config#watch
  watch: [
    '.furo-env.development',
  ],
})

/**
 * Kick out `.js` files from `/pages`.
 *
 * @param {{
 *   pages: Array<import('@nuxt/schema').NuxtPage>
 * }} params - Parameters.
 * @returns {void}
 */
function kickOutJsFilesFromPages ({
  pages,
}) {
  pages.splice(
    0,
    pages.length,
    ...filterJsPages({
      pages,
    })
  )
}

/**
 * Filter js pages.
 *
 * @param {{
 *   pages: Array<import('@nuxt/schema').NuxtPage>
 * }} params - Parameters.
 * @returns {Array<import('@nuxt/schema').NuxtPage>}
 */
function filterJsPages ({
  pages,
}) {
  return pages
    .filter(page => !page.file?.endsWith('.js'))
    .map(page => ({
      ...page,
      children: Array.isArray(page.children)
        ? filterJsPages({
          pages: page.children,
        })
        : page.children,
    }))
}
