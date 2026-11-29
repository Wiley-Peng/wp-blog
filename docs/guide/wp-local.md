---
title: 零成本用 WP Local 搭建并装修站点
description: 不买服务器、不买域名，在自己电脑上装一套完整 WordPress，把后台、区块编辑器和插件先练熟。
outline: [1, 3]
---

# 零成本用 WP Local 搭建并装修站点

如果你现在的目标只是**先搞懂 WordPress 是怎么用的**，不想先花钱，那没必要买服务器和域名。

在自己电脑上装一套 WordPress，除了「别人访问不到」之外，后台、主题、区块编辑器、插件——和线上完全一样。

## 这篇适合谁

- 初学者、预算有限，想先摸清流程再决定要不要投入
- 已经会建站，但想先练后台操作 Gutenberg 和插件，不想在线上试错
- 帮别人建站前，想先在本地把方案搭一版给人看

**不适合**：要正式上线、要接真实域名和 SSL、要测 GA4 / GTM / Google Ads、要看真实访问速度——这些必须用真服务器，回到[模块 01](/guide/01-vps/)。

## WP Local 是什么

[Local](https://localwp.com/) 是 WP Engine 出的免费本地建站工具。装好之后，它会帮你在电脑上跑起 PHP 和数据库，一键创建一个 WordPress 站点，不用自己配 Nginx、MySQL、PHP。

Windows、macOS、Linux 都能装。

## 大致流程

整个流程大约 15 分钟，其中一半时间会花在下载上。

### 第 0 步：先明确它是什么

LocalWP 是 WP Engine 出品的本地 WordPress 开发工具，Windows / macOS / Linux 通用。下载后按向导创建站点即可，不需要手动配置 PHP、MySQL、Nginx。

**不用买服务器、不用域名、不联网也能用。**

### 第 1 步：下载

两种方式，任选一种。

**方式一：官网下载（推荐新手）**

1. 打开 `https://localwp.com`，点 **Download for free**

   ![Local 官网首页，Download for free 按钮](/images/wp-local/wp-local-01-download.jpg)

2. 选择你的系统，以 Windows 为例

   ![选择操作系统，以 Windows 为例](/images/wp-local/wp-local-02-os.jpg)

3. 填名字 → 身份选 **Independent Freelancer/Consultant** → 填常用邮箱 → 点 **GET IT NOW**

   ![填写下载表单并点击 GET IT NOW](/images/wp-local/wp-local-03-form.jpg)

4. 在浏览器下载列表里看进度

   ![浏览器里的下载进度](/images/wp-local/wp-local-04-browser.jpg)

> 安装包约 815MB，国内下载可能偏慢，卡住就等一会儿，不用换源。

**方式二：winget（Windows 10 / 11）**

如果官网下载太慢，用系统自带的包管理器，通常比浏览器下载稳定。

1. 开始菜单搜索 `PowerShell`，右键选择**以管理员身份运行**
2. 执行：

```powershell
winget install --id Flywheel.Local --exact
```

![用 winget 安装 Local 的命令与输出](/images/wp-local/wp-local-19-winget.png)

不写版本号会装最新版。要固定版本就加 `--version 10.2.0`，但没必要——本地环境，新版反而少踩坑。

**方式三：macOS 用 Homebrew（终端命令）**

Mac 用户不用打开浏览器，一条命令就能装。

1. 打开「终端」：Launchpad 里搜 `终端`，或者 `Command + 空格` 搜 `Terminal`
2. 先确认装了 Homebrew（没装的话先跑下面这条，装过的跳过）：

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

3. 安装 Local：

```bash
brew install --cask local
```

装完在「启动台」或 `/Applications` 里能找到 Local。

> 国内网络如果 `curl` 卡住，说明 Homebrew 的安装脚本下载慢，可以先用国内镜像装 Homebrew，再执行第 3 步。

### 第 2 步：安装

双击 exe，一路 **Next**：许可协议勾选同意、安装路径用默认、快捷方式用默认。

装完会自动启动，第一次显示的是下面这个界面。

![Local 安装完成后启动的界面](/images/wp-local/wp-local-05-welcome.jpg)

> **不需要注册账号**，直接跳过即可，本地功能不受影响。

### 第 3 步：创建站点

选择 **Create a new site** 然后点右下角的 `continue`）。

![点击 Create a new site 开始创建站点](/images/wp-local/wp-local-06-create.jpg)

**3.1 站点名**

填 `wp-blog-demo` 或你喜欢的名字。这个名字会变成网址的一部分：`http://wp-blog-demo.local`。

![填写站点名称](/images/wp-local/wp-local-07-site-name.jpg)

**3.2 选择环境**

选 **Custom**（推荐配置）。点开后能看到具体版本，大致是 PHP 8.x、Nginx、MySQL 8.x。

![环境选择界面，展示 PHP、Nginx、MySQL 版本](/images/wp-local/wp-local-08-env.jpg)

**3.3 WordPress 管理员账号**

填用户名、密码、邮箱。

> 这里**不要用你真实的常用密码**，本地环境而已。邮箱填 `test@example.com` 就行。

![填写 WordPress 管理员账号](/images/wp-local/wp-local-09-admin.jpg)

**3.4 创建**

点 **Create site**，等 1–2 分钟。它会下载 WordPress、建数据库、配好环境。

![站点创建进度](/images/wp-local/wp-local-10-creating.jpg)

### 第 4 步：打开前台和后台

左侧会出现你的站点，右边有两个入口：

| 按钮          | 作用                                    |
| ------------- | --------------------------------------- |
| **Open site** | 打开网站前台，你改完内容在这里看效果    |
| **WP Admin**  | 打开 WordPress 后台，所有编辑都在这里做 |

**先看前台**：点 **Open site**，浏览器会打开你的站点首页。

![站点创建完成后的界面](/images/wp-local/wp-local-11-frontend.jpg)

默认主题长这样，很朴素——这正是[模块 04](/guide/04-gutenberg/)要装修的原因。

![默认主题的前台首页](/images/wp-local/wp-local-12-frontend-home.jpg)

**再进后台**：点 **WP Admin**，用第 3 步设的账号密码登录。

![WordPress 登录页](/images/wp-local/wp-local-13-admin-login.jpg)

![输入创建站点时设置的账号密码](/images/wp-local/wp-local-14-admin-login2.jpg)

进来就是后台仪表盘，和线上 WordPress 一模一样。

![WordPress 后台仪表盘](/images/wp-local/wp-local-15-dashboard.jpg)

后台左侧菜单分别管什么：

| 菜单 | 英文       | 用途                               |
| ---- | ---------- | ---------------------------------- |
| 文章 | Posts      | 博客、资讯这类按时间发布的内容     |
| 媒体 | Media      | 上传的图片、PDF 都在这里           |
| 页面 | Pages      | 首页、关于、服务、联系这类固定页面 |
| 外观 | Appearance | 主题、菜单、小工具、自定义样式     |
| 插件 | Plugins    | 安装、停用、删除插件               |
| 用户 | Users      | 账号与权限                         |
| 工具 | Tools      | 导入导出、站点健康检查             |
| 设置 | Settings   | 站点标题、固定链接、阅读设置       |

### 第 5 步：停掉站点

站点面板右上角有 **Stop** / **Start** 开关。用完点 Stop，它就不占内存了，下次点 Start 继续。

![站点面板上的 Stop / Start 开关](/images/wp-local/wp-local-16-stop.jpg)

### 第 6 步：删掉重来

右键站点 → **Delete** → 确认。

![右键站点选择 Delete](/images/wp-local/wp-local-17-delete.jpg)

![删除确认弹窗](/images/wp-local/wp-local-18-delete-confirm.jpg)

**整个站点、数据库、上传的文件会全部删除**，回到干净状态。这就是本地环境最大的价值：随便试，不怕搞坏。

## 几个值得早点知道的功能

### 站点文件在哪里

右键站点 → **Site folder**（站点名右边的 `...` 菜单里也有同一个入口）。

![右键菜单和 ... 菜单里的 Site folder](/images/wp-local/wp-local-20-site-folder.jpg)

打开后看到 `app/public`，这个目录相当于服务器上的网站根目录。以后要装主题、改代码、传图片，都在 `wp-content` 里：

![wp-content 下面就是主题、插件和上传的图片](/images/wp-local/wp-local-21-wp-content.jpg)

```text
app/
  public/            ← 网站根目录，等于线上的 public_html
    wp-content/
      themes/        ← 主题
      plugins/       ← 插件
      uploads/       ← 你上传的图片
```

### 换一个 PHP 版本

站点面板 → **Overview** → 找到 **PHP version** 下拉框 → 选 8.2 或 8.3 → 点 **Apply**。

几秒钟就重启完成。线上换 PHP 版本要联系服务商或用面板操作，本地点一下就行——这就是练手环境的意义。

### 看看数据库里有什么

站点面板 → **Database** 标签 → 点 **Open AdminNeo**（旧版叫 Adminer，也可以连 Sequel Pro / TablePlus）。

![Database 标签里的 Open AdminNeo 入口](/images/wp-local/wp-local-22-database.jpg)

默认数据库名是 `local`，账号密码都是 `root`。进去之后重点看两张表：

![AdminNeo 里的表结构，左侧能看到 wp_posts、wp_options](/images/wp-local/wp-local-23-adminneo.jpg)

- `wp_posts`：文章、页面、菜单都在这里
- `wp_options`：站点地址、标题、启用的插件等配置

不用改，看一眼就够——知道 WordPress 的数据长什么样，以后排查问题会快很多。

### 导出站点，以后搬到线上

右键站点 → **Export**，会生成一个 zip，里面是网站文件和数据库导出。

![右键菜单或 ... 菜单里的 Export](/images/wp-local/wp-local-24-export.jpg)

等你在模块 03 有了真服务器，可以用 **All-in-One WP Migration** 之类的插件把这份数据导入线上，省掉重新装修一遍的功夫。

### 临时给别人看看：Live Link

站点面板中间切到 **Tools** → **Live Links**。没登录时右边是灰的，中间会提示先登录：

![未登录状态下，Live Links 显示 Log in to use](/images/wp-local/wp-local-27-login.jpg)

点 **Log in to use**（或左上角头像 → **Log in to Local**），浏览器会打开 Local 账号登录页：

![Local 账号登录页，可以用 Google、GitHub 或邮箱登录](/images/wp-local/wp-local-25-login.jpg)

可以用 Google、GitHub，也可以填邮箱密码。**没有账号就点右上角的 Create an account 现场注册**：

![登录页右上角的 Create an account](/images/wp-local/wp-local-28-create-account.jpg)

![注册表单：名字、邮箱、两次密码](/images/wp-local/wp-local-29-signup-form.jpg)

注册或登录成功后，页面显示 Success，点绿色按钮把授权交回客户端：

![登录成功，点 Open Local to continue 返回 Local](/images/wp-local/wp-local-30-login-success.jpg)

回到 Local，live links显示如下表示登录成功：

![Local 账号页，可以传头像、填写名字](/images/wp-local/wp-local-33-live-link-off.jpg)

打开开关后，会生成一个临时网址和一组成对的账号密码：
保存好账号/密码/Open live Link

![Live Links 打开后生成 URL、用户名、密码](/images/wp-local/wp-local-32-live-link-on.jpg)

把这组信息发给对方，对方输入账号密码就能看你的站。看完把开关关掉，链接立刻失效：

- 适合给客户看方案、给朋友看效果
- 关掉就失效，不适合长期挂着
- 免费额度有限，别拿它当正式环境

#### 踩坑：浏览器显示登录成功，Local 里还是「未登录」

**现象**：浏览器那一步明明显示 `Success! You're logged in`，点完 `Open Local to continue` 回到客户端，界面依旧是「Log in to your Local account to use Live Links」，开关还是灰的。

**原因不在浏览器，也不是缓存。** Local 拿到登录令牌后，会立刻用这个令牌去拉一次账号资料（头像、名字等）。如果账号资料是空的，这一步请求会抛异常，而客户端没有对这条请求做容错，于是把刚拿到的登录状态一起丢掉——表现出来就是「登录了，但没登录上」。

```text
fetch failed
No handler found for deep link URL plainUrl:"flywheel-local://"
```

**解法：先让账号有一份完整资料，再登录。**

1. 在登录页点 **Create an account**，新建一个账号（或登录已有账号）
2. 进入账号页，上传一张头像，填好 First Name / Last Name
3. 回到 Local，重新点 **Log in to use**，完整走一遍授权
   ![关掉开关后，链接失效](/images/wp-local/wp-local-31-account.jpg)

资料补齐后，客户端那次资料请求能正常返回，登录状态就留住了，Live Links 也就解锁了。

> 如果这时候本地 MySQL 又起不来，报 `ibdata1` 被占用之类，是上一个 `mysqld.exe` 没退干净。Windows 下执行 `taskkill /f /im mysqld.exe` 杀掉残留进程，再在 Local 里重新启动站点即可。

```bash
taskkill /f /im mysqld.exe
```

![服务器启动报错](/images/wp-local/wp-local-34-database-error.png)

## 它做不到的事

这一点要提前知道，免得练完之后产生误解：

| 做不到                          | 原因                                      |
| ------------------------------- | ----------------------------------------- |
| 别人访问你的站                  | 站点只在你本机，除非开 Live Link 临时分享 |
| 用真实域名                      | 地址是 `xxx.local` 这种本地域名           |
| 测 SSL、CDN、缓存插件的真实效果 | 没有真实 HTTPS 和网络链路                 |
| 测真实的打开速度                | 本地没有网络延迟，数字没有参考价值        |
| 接 GA4 / GTM / Google Ads       | 没有公网地址，抓不到数据                  |

## 练完之后

如果确认要继续做，就回到[模块 01：购买与部署 VPS](/guide/01-vps/)，从一台真服务器开始。本地练过的主题、装修思路、插件组合，都可以直接搬过去。

如果只是想先把装修练熟，可以接着看[模块 04：用 Gutenberg 装修站点](/guide/04-gutenberg/)。

---

下一篇：[模块 01：购买与部署 VPS](/guide/01-vps/)
