import { defineConfig } from "vitepress";

// 上线后把这里改成你的真实域名，sitemap 依赖它
const SITE = "https://aizean.com";

// 还没写的占位页：不进 sitemap，也不让搜索引擎收录
const UNFINISHED = [
  "/guide/04-gutenberg/choose-theme",
  "/guide/04-gutenberg/global-styles",
  "/guide/04-gutenberg/homepage",
  "/guide/04-gutenberg/patterns",
  "/guide/05-plugins/principles",
  "/guide/05-plugins/b2b-forms",
  "/guide/05-plugins/woocommerce",
  "/guide/05-plugins/performance-security",
  "/guide/06-seo/keyword-structure",
  "/guide/06-seo/rank-math",
  "/guide/06-seo/images-alt",
  "/guide/06-seo/cache-cwv",
  "/guide/06-seo/cloudflare",
  "/guide/07-analytics/ga4-structure",
  "/guide/07-analytics/gtm-setup",
  "/guide/07-analytics/events-conversion",
  "/guide/07-analytics/funnel",
  "/guide/08-google-ads/account-conversion",
  "/guide/08-google-ads/first-campaign",
  "/guide/08-google-ads/first-data-review",
];
const guide = [
  { text: "教程目录", link: "/guide/" },
  {
    text: "开始之前",
    collapsed: false,
    items: [{ text: "零成本练手（WP Local）", link: "/guide/wp-local" }],
  },
  {
    text: "01 购买与部署 VPS",
    collapsed: false,
    items: [
      { text: "模块导读", link: "/guide/01-vps/" },
      { text: "怎么选 VPS", link: "/guide/01-vps/choose-provider" },
      { text: "IP 类型怎么选", link: "/guide/01-vps/ip-types" },
      { text: "服务器初始化", link: "/guide/01-vps/initial-setup" },
      { text: "安装管理面板", link: "/guide/01-vps/install-panel" },
    ],
  },
  {
    text: "02 域名购买与解析",
    collapsed: true,
    items: [
      { text: "模块导读", link: "/guide/02-domain/" },
      { text: "在哪买域名", link: "/guide/02-domain/buy-domain" },
      { text: "DNS 解析", link: "/guide/02-domain/dns-basics" },
    ],
  },
  {
    text: "03 绑定服务器与域名",
    collapsed: true,
    items: [
      { text: "模块导读", link: "/guide/03-bind/" },
      { text: "一键部署 WordPress", link: "/guide/03-bind/install-wordpress" },
      { text: "配置 SSL 证书", link: "/guide/03-bind/ssl" },
    ],
  },
  {
    text: "04 用 Gutenberg 装修站点",
    collapsed: true,
    items: [
      { text: "模块导读", link: "/guide/04-gutenberg/" },
      { text: "选一个块主题", link: "/guide/04-gutenberg/choose-theme" },
      { text: "全局样式", link: "/guide/04-gutenberg/global-styles" },
      { text: "搭建首页", link: "/guide/04-gutenberg/homepage" },
      { text: "复用模板与区块", link: "/guide/04-gutenberg/patterns" },
    ],
  },
  {
    text: "05 插件安装指南",
    collapsed: true,
    items: [
      { text: "模块导读", link: "/guide/05-plugins/" },
      { text: "选插件的三条原则", link: "/guide/05-plugins/principles" },
      { text: "B2B 必备：表单插件", link: "/guide/05-plugins/b2b-forms" },
      { text: "B2C 必备：WooCommerce", link: "/guide/05-plugins/woocommerce" },
      {
        text: "性能、安全与备份",
        link: "/guide/05-plugins/performance-security",
      },
    ],
  },
  {
    text: "06 SEO 与打开速度",
    collapsed: true,
    items: [
      { text: "模块导读", link: "/guide/06-seo/" },
      { text: "关键词与站点结构", link: "/guide/06-seo/keyword-structure" },
      { text: "Rank Math 基础设置", link: "/guide/06-seo/rank-math" },
      { text: "图片压缩与 alt 写法", link: "/guide/06-seo/images-alt" },
      { text: "缓存与 Core Web Vitals", link: "/guide/06-seo/cache-cwv" },
      { text: "接入 Cloudflare", link: "/guide/06-seo/cloudflare" },
    ],
  },
  {
    text: "07 GA4 与 GTM",
    collapsed: true,
    items: [
      { text: "模块导读", link: "/guide/07-analytics/" },
      { text: "GA4 的数据结构", link: "/guide/07-analytics/ga4-structure" },
      { text: "用 GTM 部署追踪", link: "/guide/07-analytics/gtm-setup" },
      { text: "事件与转化设置", link: "/guide/07-analytics/events-conversion" },
      { text: "漏斗分析与复盘", link: "/guide/07-analytics/funnel" },
    ],
  },
  {
    text: "08 Google Ads 第一笔数据",
    collapsed: true,
    items: [
      { text: "模块导读", link: "/guide/08-google-ads/" },
      {
        text: "开户与转化跟踪",
        link: "/guide/08-google-ads/account-conversion",
      },
      {
        text: "跑通第一个广告系列",
        link: "/guide/08-google-ads/first-campaign",
      },
      {
        text: "第一笔真实数据复盘",
        link: "/guide/08-google-ads/first-data-review",
      },
    ],
  },
];

export default defineConfig({
  lang: "zh-CN",
  title: "从 0 到 1 搭建 WordPress 跨境电商独立站",
  description:
    "从部署服务器 VPS、域名解析到 Gutenberg 装修、插件、SEO、GA4 与 Google Ads，一套可复现的 WordPress 建站流程。",
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ["link", { rel: "icon", href: "/logo.svg" }],
    ["meta", { name: "author", content: "Wiley" }],
    // Bing Webmaster 验证
    ["meta", { name: "msvalidate.01", content: "AE4104F018422D1C5AA112D3753D569C" }],
    // 百度搜索资源平台验证
    ["meta", { name: "baidu-site-verification", content: "codeva-pFkXOAG46C" }],
  ],
  transformHead({ pageData }) {
    const path =
      "/" + pageData.relativePath.replace(/index\.md$/, "").replace(/\.md$/, "");
    if (UNFINISHED.includes(path)) {
      return [["meta", { name: "robots", content: "noindex,follow" }]];
    }
    return [];
  },
  sitemap: {
    hostname: SITE,
    // 这里拿到的 url 是相对路径（如 "404"、"about"），不是完整地址
    transformItems: (items) =>
      items.filter((item) => {
        const path = "/" + item.url.replace(/^\/+/, "").replace(/\.html$/, "");
        if (path.includes("/404")) return false;
        return !UNFINISHED.some((u) => path === u || path === u + "/");
      }),
  },
  themeConfig: {
    outline: { level: [1, 3], label: "本页目录" },
    sidebarMenuLabel: "菜单",
    returnToTopLabel: "返回顶部",
    darkModeSwitchLabel: "主题",
    siteTitle: "从 0-1 搭建WordPress独立站",
    nav: [
      { text: "教程", link: "/guide/", activeMatch: "/guide/" },
      { text: "关于", link: "/about" },
    ],
    sidebar: { "/guide/": guide },
    search: {
      provider: "local",
      options: {
        translations: {
          button: { buttonText: "搜索", buttonAriaLabel: "搜索" },
          modal: {
            noResultsText: "没有找到结果",
            resetButtonTitle: "清空",
            footer: {
              selectText: "选择",
              navigateText: "切换",
              closeText: "关闭",
            },
          },
        },
      },
    },
    docFooter: { prev: "上一篇", next: "下一篇" },
    lastUpdated: { text: "最后更新于" },
  },
});






