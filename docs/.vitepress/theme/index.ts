import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Stars from '../components/Stars.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // register your custom global components
    app.component('Stars', Stars)
  },
} satisfies Theme
