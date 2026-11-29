import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import CopyWechat from './components/CopyWechat.vue'
import mediumZoom from 'medium-zoom'
import { onMounted, watch, nextTick } from 'vue'
import { useRoute } from 'vitepress'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('CopyWechat', CopyWechat)
  },
  setup() {
    const route = useRoute()

    // 只放大正文图片，避开 logo 和图标
    const initZoom = () => {
      mediumZoom('.vp-doc img:not(.no-zoom)', {
        background: 'var(--vp-c-bg)',
        margin: 24
      })
    }

    onMounted(initZoom)
    watch(
      () => route.path,
      () => nextTick(initZoom)
    )
  }
}
