<script setup lang="ts">
import DefaultTheme from "vitepress/theme";
import { useData } from "vitepress";
import { computed, ref } from "vue";

const { Layout } = DefaultTheme;
const { frontmatter } = useData();

// 把这两个换成你自己的
const XHS_URL =
  "https://www.xiaohongshu.com/user/profile/6023f67e000000000100085c";
const XHS_NAME = "小红书";
const WECHAT_ID = "Weili-Peng";

const isHome = computed(() => frontmatter.value?.layout === "home");
const copied = ref(false);

async function copyWechat() {
  try {
    await navigator.clipboard.writeText(WECHAT_ID);
  } catch {
    // 不支持时静默失败
  }
  copied.value = true;
  setTimeout(() => (copied.value = false), 1800);
}
</script>

<template>
  <Layout>
    <template #layout-bottom>
      <footer v-if="!isHome" class="site-contact">
        <div class="site-contact__inner">
          <div class="site-contact__links">
            <button
              class="site-contact__link site-contact__link--btn"
              type="button"
              @click="copyWechat"
            >
              <img
                class="site-contact__icon"
                src="/images/contact/wechat-icon.jpg"
                alt="微信"
                width="44"
                height="44"
              />
              <span>{{ copied ? "微信号已复制" : "微信" }}</span>
            </button>
            <a
              class="site-contact__link"
              :href="XHS_URL"
              target="_blank"
              rel="noopener"
            >
              <img
                class="site-contact__icon"
                src="/images/contact/xhs-icon.png"
                alt="小红书"
                width="44"
                height="44"
              />
              <span>{{ XHS_NAME }}</span>
            </a>
          </div>
          <div class="site-contact__text">
            <p class="site-contact__title">欢迎感兴趣的小伙伴一起学习交流</p>
            <p class="site-contact__desc">
              WordPress、VPS、DNS、SEO 等相关问题可以找我
            </p>
          </div>
        </div>
      </footer>
    </template>
  </Layout>
</template>
