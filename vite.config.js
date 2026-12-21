import { defineConfig } from 'vite'
import injectHTML from 'vite-plugin-html-inject'
import path from 'path'
import { fileURLToPath } from 'url'
import browserslist from 'browserslist'
import { browserslistToTargets } from 'lightningcss'
import { minify as minifyHtml } from 'html-minifier-terser'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  server: {
    open: true
  },

  css: {
    transformer: 'lightningcss',
    lightningcss: {
      targets: browserslistToTargets(browserslist()),

      drafts: {
        mediaQueries: false
      }
    },
    preprocessorOptions: {
      scss: {
        additionalData: `@use "/src/assets/styles/base/reset" as *;
                         @use "/src/assets/styles/base/fonts" as *;
                         @use "/src/assets/styles/base/variables" as *;
                         @use "/src/assets/styles/base/settings" as *;`
      }
    }
  },

  build: {
    // Минификация CSS
    cssMinify: 'lightningcss',
    // Минификация JavaScript
    minify: 'terser',
    terserOptions: {
      format: {
        comments: false
      }
    }
  },
  plugins: [
    injectHTML(),
    // Удаление HTML-комментариев только при build
    {
      name: 'remove-html-comments',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        async handler(html) {
          return await minifyHtml(html, {
            removeComments: true
          })
        }
      }
    }
  ]
})