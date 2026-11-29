---
title: 安装宝塔面板
description: 一条命令装好宝塔面板，放行端口、选中 LNMP 环境，附五个真实踩坑与修复方法。
outline: [1, 3]
---

# 安装宝塔面板

上一节你已经拿到了服务器的 IP、root 密码，也能用终端连上去。这一节把「一台空服务器」变成「有面板、有运行环境、能建站」的状态。

## 本节要讲什么

- 面板、CloudPanel、纯命令行三条路怎么选，以及面板的代价是什么
- 用一条命令装好宝塔面板（稳定版 12）
- 抄下面板地址、账号、密码，并在防火墙放行端口
- 第一次登录面板，装好 LNMP 环境
- 装完立刻要做的安全设置
- 五个真实踩坑：SSH 断线、MySQL 红点、503、重启后不自启、面板 SSL 打不开

## 先想清楚：为什么用面板

不用面板也能建 WordPress，三条命令就能装完 Nginx、PHP、MySQL。面板的价值只有一个：**把「改配置文件」变成「点按钮」**。

具体省掉的是这些事：

- 建站点时自动写 Nginx 的 server 块、建目录、配 PHP-FPM
- 申请和续期 SSL 证书，不用记 certbot 的参数
- 改 PHP 版本、改上传大小、改伪静态，点选即可
- 数据库、备份、计划任务、防火墙规则都在一个界面里

代价也很明确，装之前要认：

| 代价 | 具体表现 |
| --- | --- |
| 吃内存 | 面板自身常驻几十到一百多 MB，1G 机器上留给 WordPress 的余量本来就紧 |
| 多一个攻击面 | 面板本身是跑在公网上的 Web 服务，且以 root 执行命令。它被打穿，等于整台服务器被打穿 |
| 黑盒 | 面板会改系统配置（防火墙、cron、`/www` 目录结构）。出问题时你不知道它动过什么，得靠日志反推 |

所以这是一道取舍题，不是对错题：**要快、要中文、机器小，用面板；要可控、要极简、有运维基础，纯命令行。**

> 面板历史上出现过未授权访问一类的漏洞，官方也发过多次安全更新。用了面板就要保持更新，并且把端口、安全入口、密码这三样当回事。

## 三条路对比

| | 宝塔面板（含国际版 aaPanel） | CloudPanel | 纯命令行 LNMP |
| --- | --- | --- | --- |
| 上手难度 | 低，全中文界面 | 中，英文界面，概念偏"工程师思维" | 高，要会读配置文件和日志 |
| 官方最低内存 | 512MB（推荐 768MB 以上） | 2GB | 无硬性要求，实际 512MB 起 |
| 面板自身占用 | 约 60–150MB | 界面很轻，但整套要求 2GB 起 | 0 |
| 是否免费 | 是 | 是 | 是 |
| 一键装 WordPress | 有 | 没有，需要手动建站再导入 | 没有 |
| 中文资料 | 多 | 少，以英文文档为主 | 多但零散 |
| 面板访问端口 | 安装时随机生成 | 固定 `8443` | 无面板 |
| 适合谁 | 新手、1G 小机器、跟着中文教程走 | 多站点、有 2GB 以上、能读英文 | 有运维经验、追求极简和可控 |

> **宝塔国际版（aaPanel）和国内版是同一套代码的两个发行版**：国际版免费、纯英文、不绑账号，适合海外机器；国内版功能更全、中文文档多，部分功能需要绑定账号。这台机器在硅谷，但教程面向中文新手，所以下面用**国内稳定版 12** 演示——它能正常装、也不需要绑定账号。

**我们为什么选它**：这台机器只有 1G 内存、教程读者是第一次建站、后面还要用一键部署 WordPress 和 phpMyAdmin。CloudPanel 的 2GB 起步在这台机器上直接出局，纯命令行对新手门槛太高。

## 第 0 步：先看一眼 swap

```bash
free -h
```

如果 `Swap` 那一行已经有 `3.0Gi`，**这一步跳过**。

Vultr 的 Ubuntu 镜像自带 3G swap 文件。这时候再按网上教程跑 `fallocate -l 2G /swapfile`，会依次报：

```text
fallocate: Text file busy
mkswap: error: /swapfile is mounted; will not make swapspace
swapon: /swapfile: swapon failed: Device or resource busy
```

不是你的问题，是本来就有。只有在 `Swap` 显示 `0B` 时才需要自己加。

## 第 1 步：更新系统

先连上服务器：

![用 cmd 通过 ssh 连接服务器](/images/vps/panel-01-ssh.jpg)

```bash
apt update && apt upgrade -y
```

![apt 更新的输出](/images/vps/panel-02-apt.jpg)

中途如果问是否保留配置文件，直接回车选默认即可。

升级完可能看到这样一段：

```text
Pending kernel upgrade!
Running kernel version: 7.3.0-10-generic
```

这表示内核已更新、但要重启才生效，**不影响继续装面板**，可以最后再统一重启。

## 第 2 步：安装面板

Ubuntu 用这条命令（稳定版 12，不需要绑定账号）：

```bash
wget -O install.sh https://download.bt.cn/install/installStable_12.sh && sudo bash install.sh 3Tmtilpm
```

运行后会问一句：

```text
Do you want to install Bt-Panel to the /www directory now?(y/n):
```

输入 `y` 回车。

![安装脚本开始运行](/images/vps/panel-03-install.jpg)

然后等 2–5 分钟。屏幕上会刷大量这样的行：

```text
Rule added
Rule added (v6)
```

这是宝塔在写防火墙规则，**不是卡死**，让它刷完。

> 如果你的机器在硅谷、连不上国内源导致下载不动，换欧美线路重装：
>
> ```bash
> if [ -f /usr/bin/curl ];then curl -sSO https://cf1-node.aapanel.com/install/install_panel.sh;else wget -O install_panel.sh https://cf1-node.aapanel.com/install/install_panel.sh;fi;bash install_panel.sh ed8484bec
> ```

> **看到 `client_loop: send disconnect: Connection reset` 别慌。** 这是 SSH 连接断了，不是安装失败。重新连上去执行 `ps aux | grep BT-Task`，能看到进程就说明装好了。

## 第 3 步：抄下面板信息

安装结束会打印一个方框：

```text
外网面板地址: https://你的IP:端口/随机字符串
内网面板地址: https://内网IP:端口/随机字符串
username: xxxxxxxx
password: xxxxxxxxxxxx
```

![安装结束时打印的面板信息](/images/vps/panel-04-info.jpg)

**立刻复制到记事本。** 密码只显示这一次。

没抄也没关系，服务器上执行：

```bash
bt default
```

想改密码：

```bash
bt 5
```

> 注意两个细节：
>
> - 端口是**随机五位数**（比如 `21920`）
> - 安全入口也是一串随机字符，比如 `/63e7f40f`
>
> 这两层遮蔽是默认就有的，**不需要再改端口**。

## 第 4 步：放行面板端口

**面板打不开，九成是端口没放行。**

先确认端口：

```bash
cat /www/server/panel/data/port.pl
```

![查询面板端口](/images/vps/panel-05-port.jpg)

然后去 **Vultr 控制台 → Network → Firewall → 你的防火墙组 → Add Rule**：

![在防火墙里添加规则](/images/vps/panel-06-firewall-add.jpg)

填成这样：

| Protocol | Port                      | Source               |
| -------- | ------------------------- | -------------------- |
| TCP      | 21920（换成你的实际端口） | Anywhere / 0.0.0.0/0 |

![填写端口和来源](/images/vps/panel-07-firewall-rule.jpg)

保存后立即生效，不用重启服务器：

![规则已出现在列表中](/images/vps/panel-08-firewall-list.jpg)

> 必须加在**和 22、80、443 同一个防火墙组**里，别新建组、别绑错实例。

## 第 5 步：浏览器打开面板

**第一次一定要用 `http://`，不能用 `https://`。**

因为面板此时还没配 SSL，浏览器强行用 https 去握手，只会得到：

```text
ERR_SSL_PROTOCOL_ERROR
```

地址改成：

```text
http://你的IP:21920/安全入口
```

![面板首次访问页](/images/vps/panel-09-login.jpg)

滚动到底部勾选协议，再点进入。

> 用 Chrome、Edge 或 Firefox。国产浏览器容易卡在协议勾选那一步。

## 第 6 步：首次登录后装环境

**1. 绑定宝塔账号**

稳定版 12 可以直接跳过，不绑定也能用全部基础功能。

![绑定账号弹窗，可以跳过](/images/vps/panel-10-bind.jpg)

**2. 选择运行环境**

第一次进面板会推荐一键安装 LNMP，按这个选：

| 组件       | 选哪个             | 为什么                   |
| ---------- | ------------------ | ------------------------ |
| Nginx      | 1.28（按默认即可） | 稳定，WordPress 兼容好   |
| MySQL      | **5.7**            | 1G 内存装 8.0 会直接 OOM |
| PHP        | 8.2（或 8.1）      | WordPress 6.x 官方支持   |
| phpMyAdmin | 勾上               | 后面导数据库要用         |
| Pure-FTPd  | 取消               | 用不到，少开一个端口     |
| 安装方式   | **极速安装**       | 编译安装要 40 分钟以上   |

![LNMP 组件选择](/images/vps/panel-11-lnmp.jpg)

点「一键安装」，然后去喝杯茶，10–20 分钟。

![安装进行中](/images/vps/panel-12-installing.jpg)

装完在「软件商店」里，四项应该都是**运行中**：

![四个组件全部运行中](/images/vps/panel-13-services.jpg)

### 如果 MySQL 是红点

这是最容易卡住人的一步。现象：

- 软件商店里 MySQL 状态是红色的 `‖`
- `systemctl status mysqld` 报 `Unit mysqld.service could not be found.`
- `/etc/init.d/mysqld status` 报同样的错
- 但 `ldd /www/server/mysql/bin/mysqld | grep "not found"` 没有任何输出

这说明**二进制和数据目录都是好的**，只是服务启动脚本没注册。手动前台跑一次就能验证：

```bash
/www/server/mysql/bin/mysqld --user=mysql --console
```

日志最后出现 `ready for connections` 就证明它没问题。按 `Ctrl + C` 停掉。

**解决：点面板首页右上角的「修复」按钮。** 等 1–3 分钟，MySQL 会自动变绿。

## 第 7 步：装完先做安全设置

面板默认对公网开放，装好当天就该处理。

**1. 开面板 SSL**

路径：`设置 → 面板SSL → 开启`

证书类型选 **自签证书**，因为 Let's Encrypt 不给 IP 签发证书，选了也验证不过。

![面板 SSL 设置](/images/vps/panel-14-ssl.jpg)

![证书类型选自签](/images/vps/panel-15-ssl-dialog.jpg)

开启后必须用 `https://` 访问，浏览器会警告「连接不是私密连接」，点「高级 → 继续前往」即可。

> **如果开了之后 https 打不开（报 `ERR_SSL_PROTOCOL_ERROR` 或 `wrong version number`）**，说明这个版本在你这台系统上没配成功。回退：
>
> ```bash
> rm -f /www/server/panel/data/ssl.pl
> bt restart
> ```
>
> 用回 `http://` 就行。面板 SSL 不是必选项，等有域名后用 Let's Encrypt 域名证书更干净。

**2. 限制访问 IP（可选）**

`设置 → 授权IP`，填你家宽带的公网 IP。缺点是家宽 IP 一变就得回来改，**动态 IP 不要开**，改用面板自带的 BasicAuth。

**3. 端口不用改**

你的端口本来就是随机五位数，安全入口也是随机的，保持原样即可。

## 第 8 步：验证

服务器上执行：

```bash
bt
```

会列出所有管理命令，常用的记三个：

| 命令         | 作用                     |
| ------------ | ------------------------ |
| `bt default` | 查看面板地址、账号、密码 |
| `bt restart` | 重启面板                 |
| `bt 5`       | 修改面板密码             |

再看环境版本：

```bash
nginx -v
mysql --version
php -v
```

三条都有版本号输出，环境就齐了。

### 顺手把开机自启修好

Ubuntu 24/26 默认关闭了 `rc.local`，宝塔靠它开机拉起面板。不修的话，`reboot` 之后面板就是连不上。

```bash
ls -l /etc/rc.local
systemctl status rc-local --no-pager
```

如果不存在或没执行权限：

```bash
printf '#!/bin/sh -e\n/etc/init.d/bt start\nexit 0\n' > /etc/rc.local
chmod +x /etc/rc.local
systemctl enable rc-local
```

## 卡住了对照表

| 现象                        | 原因                        | 处理                           |
| --------------------------- | --------------------------- | ------------------------------ |
| 安装脚本下载不动            | 连不上国内源                | 换欧美线路那条命令             |
| 浏览器打不开面板            | 端口没放行                  | 回第 4 步                      |
| 报 `ERR_SSL_PROTOCOL_ERROR` | 面板还没配 SSL 就用了 https | 改用 `http://`                 |
| 报 `HTTP ERROR 503`         | 面板正在重启                | 等 60 秒再刷新                 |
| 装完 MySQL 是红点           | 服务启动脚本未注册          | 点面板「修复」                 |
| `reboot` 后连不上面板       | rc.local 开机自启被关       | 见第 8 步，`bt start` 后修自启 |
| 忘记密码                    | —                           | `bt 5` 重置                    |
| 忘记面板地址                | —                           | `bt default`                   |
| 面板空白或报错              | 面板进程挂了                | `bt restart`                   |
| 装 MySQL 时 SSH 断开        | 1G 内存 + 网络波动          | 重连，`bt status` 确认面板还在 |

上一篇：[服务器初始化](/guide/01-vps/initial-setup)

下一篇：[模块 02：域名购买与解析](/guide/02-domain/)
