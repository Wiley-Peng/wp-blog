# 上线清单

> 目标站点：从 0 到 1 搭建 WordPress 独立站（VitePress + Cloudflare Pages）
> 受众：国内想做独立站 / 跨境的人
> 当前进度：模块 00–03 已完成，04–08 待写

---

## 一、上线前必须先改的占位

| 位置 | 现在 | 改成 |
| --- | --- | --- |
| `docs/.vitepress/config.mts` 的 `const SITE` | `https://example.com` | 你的正式域名 |
| `docs/public/robots.txt` 的 sitemap 地址 | `example.com` | 同上 |
| 页脚 `Layout.vue` 里的微信号 | `Weili-Peng` | 确认无误（这是对外唯一联系方式） |
| `docs/about.md` / `docs/services.md` 的联系段 | 已改好 | 无需动 |

改完跑一次 `npm run docs:build`，任何死链都会在这一步报出来。

---

## 二、Cloudflare Pages 部署

### 1. 建项目

```text
Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git
仓库：Wiley-Peng/wp-blog
分支：main
```

### 2. 构建配置

```text
Framework preset     VitePress
Build command        npm run docs:build
Build output         docs/.vitepress/dist
Root directory       留空
```

### 3. 环境变量（必加，否则构建失败）

```text
NODE_VERSION = 22
```

Vite 要求 Node 20.19+ / 22.12+，Cloudflare 默认版本不够。

### 4. 绑定域名

```text
Pages 项目 → Custom domains → Set up a domain
```

在阿里云域名控制台加一条 CNAME，指向 `<项目名>.pages.dev`。

### 5. 验收

```text
https://你的域名            200，页面正常
https://你的域名/guide/     侧边栏正常，无 404
https://你的域名/sitemap.xml 能打开，里面的域名正确
```

---

## 三、搜索引擎与统计（第 1 周）

顺序很重要：**先提交搜索引擎，再装统计**。收录要时间，统计随时能补。

### 1. 百度搜索资源平台

```text
https://ziyuan.baidu.com/
```

```text
① 添加站点 → 验证（推荐文件验证）
   把下载的 baidu_verify_xxxx.html 放进 docs/public/，重新部署

② 数据引入 → 链接提交 → sitemap → 填 https://你的域名/sitemap.xml

③ 普通收录 → API 提交
   每天手动推一次新链接，配额够个人站用
```

预期：2 周到 2 个月开始有收录，别天天查。

### 2. Bing Webmaster Tools

```text
https://www.bing.com/webmasters
```

支持从 Google Search Console 直接导入，也可以手动提交 sitemap。

Bing 收录比百度快，且对 Cloudflare 托管站点友好。

### 3. 百度统计

```text
https://tongji.baidu.com/
```

拿到代码后加到 `docs/.vitepress/config.mts` 的 `head` 里：

```ts
head: [
  ["script", {}, `
    var _hmt = _hmt || [];
    (function() {
      var hm = document.createElement("script");
      hm.src = "https://hm.baidu.com/hm.js?你的ID";
      var s = document.getElementsByTagName("script")[0];
      s.parentNode.insertBefore(hm, s);
    })();
  `],
],
```

### 4. Cloudflare Web Analytics

```text
Cloudflare Dashboard → Analytics → Web Analytics → 添加站点
```

不需要在页面里塞脚本，走边缘日志，**零性能成本**，也不受国内网络影响。

### 5. GA4 —— 暂缓

```text
原因：googletagmanager.com 在国内经常加载失败，数据会缺一大块
什么时候装：模块 07 写 GA4 教程时，一边写一边装，截图当素材
```

---

## 四、未完成模块的处理

上线时 04–08 还没写，按这个原则处理：**保留结构，改成预告页，不让搜索引擎收录。**

### 1. 每个未完成模块写 100–200 字预告

四段结构：

```text
## 这个模块解决什么   一句话，用痛点说
## 会讲这几件事       3–5 条，就是 sidebar 里的篇名
## 更新时间           给具体月份，不写「敬请期待」
## 现在可以先做       指向已完成的模块
```

### 2. 加 noindex

在这些页面的 frontmatter 里加：

```yaml
head:
  - - meta
    - name: robots
      content: noindex,follow
```

`noindex` 不进搜索，`follow` 保留站内权重。

**写完后必须删掉这行**，否则永远不收录。用下表跟踪：

| 模块 | 页面 | noindex 已加 | 正文已写 | noindex 已删 |
| --- | --- | --- | --- | --- |
| 04 Gutenberg | `docs/guide/04-gutenberg/index.md` | ☐ | ☐ | ☐ |
| 05 插件 | `docs/guide/05-plugins/index.md` | ☐ | ☐ | ☐ |
| 06 SEO | `docs/guide/06-seo/index.md` | ☐ | ☐ | ☐ |
| 07 GA4 | `docs/guide/07-analytics/index.md` | ☐ | ☐ | ☐ |
| 08 Ads | `docs/guide/08-google-ads/index.md` | ☐ | ☐ | ☐ |

（各模块下面的正文页同样处理，别只改 index。）

### 3. 首页卡片加状态

8 张卡片现在长得一样。加一个小标签区分：

```text
01–03   已上线
04–08   更新中
```

只加标签，不动布局。

---

## 五、更新节奏

```text
第 1 周    部署 + 搜索引擎提交 + 百度统计 + 预告页
第 2 周    模块 04 Gutenberg（决定站好不好看，是接单门面）
第 3–4 周  模块 05 插件（表单 + WooCommerce）
第 5 周起  06 SEO / 07 GA4 / 08 Ads
```

先写 04 而不是按顺序写。原因：访客判断你专不专业，看的是站长得怎么样，不是目录有多全。

---

## 六、每周固定动作（30 分钟）

```text
周一   写一篇正文（1–2 小时）
周三   发小红书（把写好的博客改成口语版）
周五   看数据
```

看三个数就够：

| 指标 | 在哪看 | 说明 |
| --- | --- | --- |
| 收录页数 | 百度资源平台 → 索引量 | 涨得慢是正常的 |
| 访问来源 | 百度统计 → 来源分析 | 小红书来的多，说明内容对路 |
| 停留时长 | 百度统计 → 页面分析 | < 30 秒说明标题和内容不符 |

---

## 七、上线后 30 天检查

```text
☐ sitemap 能打开，域名正确
☐ 百度已收录首页（site:你的域名）
☐ Bing 已收录首页
☐ 百度统计有数据，不是 0
☐ 移动端打开正常（手机浏览器实测）
☐ 所有已上线页面没有 404
☐ 页脚微信能复制、小红书能跳转
☐ 未完成页面在搜索结果里查不到（noindex 生效）
```

---

## 八、已知风险

| 风险 | 影响 | 应对 |
| --- | --- | --- |
| Cloudflare 免费版国内速度不稳 | 部分用户加载慢 | 先接受；接到客户或流量起来后迁国内对象存储 |
| 无备案 | 不影响收录，影响速度与部分推广资格 | 暂时不做；要投国内广告时再备案 |
| 新站收录慢 | 2 周–2 个月无收录 | 持续更新 + 主动推送，别删站重发 |
| 未删 noindex | 写完的模块永远不收录 | 用第四节的表格跟踪 |
