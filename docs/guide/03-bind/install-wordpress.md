---
title: 一键部署 WordPress
description: 宝塔面板一步建站：软件商店 → 一键部署 → WordPress，站点、数据库、程序一次装好，两分钟进后台。
outline: [1, 3]
---

# 一键部署 WordPress

上一节域名已经指向服务器了。这一节把 WordPress 装上去，全程在面板里点，不敲命令、不传文件。

宝塔的「一键部署」是**建站 + 建数据库 + 装程序**三件事一起做。所以你不用先去「添加站点」——它自己会建。

## 本节要讲什么

- 装之前必须做的一件事：绑定宝塔账号
- 一键部署的四个字段怎么填
- 部署完为什么还要走一遍安装向导
- 装完必须改的设置：固定链接

## 一、先绑定宝塔账号（不绑就没有列表）

打开面板，看左上角。如果写着：

```text
未绑定帐号，点击绑定
```

先点它，用手机号注册或登录。

![面板左上角的「未绑定帐号，点击绑定」，点开后填宝塔官网账号](/images/bind/bind-03-bind-account.jpg)

**不绑会怎样**：软件商店和一键部署的列表是空的，搜索 `wordpress` 什么都搜不到，页面还提示「云端连接失败，无法获取最新软件列表」。

![一键部署页面报云端连接失败，列表为空](/images/bind/bind-17-cloud-fail.png)

这个提示很有误导性——它跟你的网络、跟服务器在哪、跟防火墙都没关系，就是没绑账号。很多人（包括我）在这上面浪费过时间。

## 二、软件商店 → 一键部署

面板左侧「软件商店」，上方选「一键部署」，搜索框输 `wordpress`。

列表第一条就是：

```text
WordPress    最多人用的博客程序
```

点右边的「一键部署」。

![软件商店的一键部署里搜索 wordpress，找到 WordPress 那一行点一键部署](/images/bind/bind-01-deploy-entry.jpg)

## 三、四个字段怎么填

弹窗里只有四项：

| 字段     | 填什么                                                    |
| -------- | --------------------------------------------------------- |
| 域名     | 你的域名，`pxfamily.xyz` 这样，不带 `www`、不带 `http://` |
| 根目录   | 默认就好，会自动建                                        |
| 数据库   | 自动生成，不用改                                          |
| PHP 版本 | 选 `PHP-82`                                               |

![一键部署表单：域名填你的域名，根目录和数据库自动生成，PHP 选 8.2](/images/bind/bind-02-deploy-form.jpg)

点提交，等一到两分钟。

部署过程中会看到进度在滚，别关页面。

## 四、走安装向导

浏览器打开你的域名，会进 WordPress 的安装向导，一共三步。

**第一步：选语言。** 列表拉到最下面，点「简体中文」，再点 Continue。

![WordPress 安装向导第一步，语言列表底部选简体中文](/images/bind/bind-04-install-language.jpg)

**第二步：点「现在就开始！」** 这一页只是告诉你要准备哪五个信息。

![欢迎页，告知需要数据库名、用户名、密码、主机和表前缀](/images/bind/bind-05-welcome.jpg)

**第三步：填数据库信息。**

这里填的就是刚才一键部署生成的那套。部署弹窗关掉也没关系，去「数据库」页面能看到库名和用户名。

![安装向导的数据库表单：库名、用户名、密码、主机 localhost、表前缀 wp_](/images/bind/bind-06-db-info.jpg)

| 字段       | 填什么                                                         |
| ---------- | -------------------------------------------------------------- |
| 数据库名   | 部署时生成的，`pxfamily` 这样                                  |
| 用户名     | 同上                                                           |
| 密码       | 部署弹窗里那串，**没存也没关系，在宝塔面板「数据库」页能找到** |
| 数据库主机 | `localhost`，不用改                                            |
| 表前缀     | `wp_`，不用改                                                  |

点提交，看到「WordPress 现在已可以连接数据库了」就对了。

![数据库连接成功，点运行安装程序](/images/bind/bind-07-db-ok.jpg)

**第四步：填站点信息。**

![填站点标题、管理员用户名、密码、邮箱，并勾选不索引](/images/bind/bind-08-site-info.jpg)

- **站点标题**：填你品牌名
- **用户名**：别用 `admin`，用你自己的名字拼写
- **密码**：生成的那个强密码可以留着，也可以换成你记得住的
- **电子邮箱**：填真实的，找回密码要用
- **建议搜索引擎不索引本站点**：现在先勾着，等站装修好、内容写完再取消（模块 06 讲）

点「安装 WordPress」，几秒钟后出现「成功！」。

![安装完成，显示用户名和你选择的密码](/images/bind/bind-09-success.jpg)

::: tip 看到的是「站点创建成功」怎么办
说明默认页没被覆盖。去「文件」进站点根目录，删掉 `index.html`，刷新。
:::

## 五、登录后台，改固定链接

后台地址：

```text
你的域名/wp-admin
```

用刚设的用户名和密码登录，看到仪表盘就算装好了。

![WordPress 后台仪表盘，左侧是文章、媒体、页面、外观等菜单](/images/bind/bind-10-dashboard.jpg)

接着改固定链接：左侧「设置」→「固定链接」，选 **文章名**。

![固定链接设置页，选中「文章名」这一项](/images/bind/bind-12-permalink.jpg)

选完别急着走，页面最下面还有个 **「保存更改」**，不点它不生效。

![拉到页面最底部点保存更改，红色批注提醒不点不生效](/images/bind/bind-13-permalink-save.jpg)

改完文章地址会从 `?p=123` 变成 `/your-post-title`。带问号的地址搜索引擎不喜欢，人看着也像临时页面。

::: warning 保存时提示要配伪静态
先去面板「网站」，找到你的域名，点右边的「设置」。

![面板网站列表，点站点这一行的「设置」](/images/bind/bind-14-site-settings.jpg)

左边选「伪静态」，上方的规则下拉里选 `wordpress`，规则会自动填好，不用改，直接点保存。

![伪静态里选 wordpress，规则自动生成，直接保存](/images/bind/bind-15-rewrite.jpg)

回来再点一次保存固定链接。
:::

## 六、确认装好了

打开域名，应该能看到一个干净的首页，带一篇「世界，您好！」：

![装好后的前台首页，默认主题加一篇示例文章](/images/bind/bind-11-frontend.jpg)

三个检查点：

- 打开域名，能看到 WordPress 首页
- 打开 `域名/wp-admin`，能登录
- 后台「文章」里有一篇「世界，你好！」

三个都对，这一节就完成了。

## 踩坑记录

### 搜不到 WordPress，显示「云端连接失败」

**原因**：没绑定宝塔账号。列表接口需要账号身份才返回数据。

**解决**：点左上角「未绑定帐号，点击绑定」，绑完刷新页面。

顺带说一句，这个报错跟以下这些**都没关系**，不用去折腾：网络、DNS、防火墙、面板缓存、系统时间、服务器在海外。

### 提示「您添加的域名已存在」

**原因**：这个域名已经在「网站」里建过站点了。一键部署会再建一个新站，面板不让同一个域名挂两个站。

**解决**：去「网站」把旧站点删掉（连同数据库），再回来一键部署。

如果你旧站点里已经有内容，就别删，改用上传安装包的方式装进那个站。

### 部署成功，但打开域名是 403

**原因**：根目录里没有 `index.php`，或者默认页还在。

**解决**：进「文件」看站点根目录，确认有 `wp-admin`、`wp-content`、`index.php` 三样，并且删掉 `index.html`。

### 部署成功，但弹出「数据库创建失败」

现象：一键部署的绿勾和红字同时出现——

![部署成功弹窗里，数据库名后面跟着红字「创建失败」](/images/bind/bind-16-db-fail.png)

```text
部署成功
数据库【pxfamily_xyz】创建失败，请检查是否存在同名数据库
```

打开域名能进安装向导，但填完数据库信息连不上；面板「数据库」页是空的。

这不是 WordPress 的问题，是 **MySQL 没在跑**。看面板「数据库」页 MySQL 标签：

- 绿色 ▶：MySQL 正常，只是库没建成，直接「添加数据库」手建一个
- 红色 ‖：MySQL 没启动，往下看

### MySQL 起不来，点启动、修复、卸载重装都没用

按顺序来，一般第二步就好。

**第一步：确认程序本身没问题。** 面板「终端」里跑：

```bash
cd /www/server/mysql/bin && timeout 10 ./mysqld --user=mysql --console 2>&1 | head -20; pkill -9 -f mysqld
```

开头能看到 `InnoDB: 5.7.44 started`，说明**程序是好的**，问题在启动脚本。

::: tip 别漏了最后那个 pkill
手动启动的进程会占住数据文件，之后每次启动都报 `Unable to lock /www/server/data/ibdata1`。跑完一定要清掉。
:::

**第二步：补一个 systemd 服务文件。**

面板启动 MySQL 时最后是调 `systemctl start mysqld`，但系统里没有这个服务，所以永远报：

```text
Failed to start mysqld.service: Unit mysqld.service not found.
```

补上就好：

```bash
cat > /etc/systemd/system/mysqld.service <<'EOF'
[Unit]
Description=MySQL Server (BT Panel)
After=network.target

[Service]
Type=simple
User=mysql
Group=mysql
ExecStart=/www/server/mysql/bin/mysqld --defaults-file=/etc/my.cnf
Restart=on-failure
RestartSec=5
LimitNOFILE=65535

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable --now mysqld
systemctl status mysqld --no-pager -l | head -5
```

看到 `Active: active (running)` 就成了，面板里也能正常启动、停止、重启了。

::: warning 为什么卸载重装一百次也没用
重装只换程序文件和启动脚本，**不补 systemd 服务**，所以错还是同一个。
:::

### 面板提示「root 用户连接失败，请重置 root 密码」

点「添加数据库」时报：

```text
127.0.0.1: root用户连接失败，请尝试重置数据库root密码后重新添加
```

重装 MySQL 会重新初始化数据目录，root 密码跟着变了，但面板手里还是旧的。而那个「root密码」按钮**本身要用旧密码登录**才能改，所以也是失败的。

最省事的路子是绕开面板，直接命令行建库：

```bash
PW='你的root密码'
/www/server/mysql/bin/mysql -uroot -p"$PW" -e "CREATE DATABASE IF NOT EXISTS pxfamily DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci; CREATE USER IF NOT EXISTS 'pxfamily'@'localhost' IDENTIFIED BY 'WpPass123456'; GRANT ALL PRIVILEGES ON pxfamily.* TO 'pxfamily'@'localhost'; FLUSH PRIVILEGES;"
```

然后用这套账号密码去走安装向导，一样能装好。

装好后面板「数据库」页还是显示「暂无数据」——它没权限读而已，不影响使用。

::: tip 现在就把密码存起来
安装向导会再要一次数据库密码。装完立刻存进密码管理器，别等要重装的时候才发现找不到了。
:::

## 下一步

站能打开了，但地址栏还是 `http://`，浏览器会标「不安全」。下一节配 HTTPS。

上一篇：[模块导读](/guide/03-bind/)

下一篇：[配置 SSL 证书](/guide/03-bind/ssl)
