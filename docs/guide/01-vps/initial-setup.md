---
title: 服务器初始化
description: 拿到 IP 和 root 密码之后怎么连上去：Vultr 防火墙放行 22、80、443，Windows 和 Mac 打开终端与 SSH 登录的完整步骤，以及连不上时的排查顺序。
outline: [1, 3]
---

# 服务器初始化

服务器买完，你还进不去。这一页把「从拿到密码到终端里出现命令行」这条路走通。

## 本节要讲什么

- 记下 IP 和 root 密码，这两样丢了要重装
- Vultr 防火墙放行 22、80、443 三个端口
- Windows 和 Mac 分别怎么打开终端、怎么 SSH 登录
- 连不上时的排查顺序

## 一、先记录两样东西

打开 **Server Details**，找到 **root password**，点旁边的眼睛图标显示，复制下来存好。

![在 Vultr 实例右侧菜单选择 Server Details 进入详情页](/images/vps/vultr-09-details.jpg)

![点击眼睛图标显示 root 密码，复制保存](/images/vps/vultr-10-password.jpg)

::: warning 密码只显示这一次
关掉页面就看不到了，只能重置密码（会重启实例）或者重装系统。存到密码管理器或者备忘录里。
:::

你需要记住的只有两个值：

- **IP 地址**，形如 `64.177.42.221`
- **root 密码**，一串随机字符

## 二、放行端口（最容易漏的一步）

Vultr 自带云防火墙。不放行端口，SSH 会直接超时，看起来像「服务器坏了」，其实是被自己的防火墙挡了。

左侧菜单 **Network → Firewall**，点 **Create Firewall Group**，起个名字。

![Vultr 左侧菜单中的 Network 下的 Firewall 入口](/images/vps/firewall-01-menu.jpg)

![创建一个新的防火墙组并命名](/images/vps/firewall-02-create.jpg)

新建的组里一条规则都没有，Rules 显示为 0。

![新建的防火墙组规则数为 0](/images/vps/firewall-03-empty.jpg)

点进这个组，点 **Add Rule**，添加三条规则。**选 IPv4 就行，每个组最多 50 条规则。**

![点击 Add Rule 添加防火墙规则](/images/vps/firewall-04-add-rule.jpg)

| Protocol | Port | Source | 作用 |
| --- | --- | --- | --- |
| SSH | 22 | Anywhere / 0.0.0.0/0 | 让你能连上服务器 |
| HTTP | 80 | Anywhere / 0.0.0.0/0 | 网站普通访问 |
| HTTPS | 443 | Anywhere / 0.0.0.0/0 | 网站加密访问 |

![添加 SSH 协议 22 端口的放行规则](/images/vps/firewall-05-ssh.jpg)

![添加 HTTP 协议 80 端口的放行规则](/images/vps/firewall-06-http.jpg)

![添加 HTTPS 协议 443 端口的放行规则](/images/vps/firewall-07-https.jpg)

三条都在就对了。

![防火墙组内已添加 SSH、HTTP、HTTPS 三条规则](/images/vps/firewall-08-rules.jpg)

最后回到 **Instances → Server Details → Settings → Firewall**，把刚建的组绑上去，点更新。

![在实例设置中绑定防火墙组](/images/vps/firewall-09-bind.jpg)

::: tip 顺序很重要
先建规则，再绑定。空规则组绑上去等于全部封死，包括 SSH，那时候你只能去控制台改。
:::

## 三、打开终端，连上去

### Windows

1. 按 `Win + R`，输入 `powershell`，回车
2. 也可以从开始菜单搜「终端」打开 Windows Terminal，效果一样
3. 在打开的窗口里输入：

```bash
ssh root@你的服务器IP
```

例如 `ssh root@64.177.42.221`。

### macOS

Mac 上终端藏在几个地方，三种打开方式随便挑一个：

- **聚焦搜索**：`Command + 空格`，输入 `Terminal` 或「终端」，回车
- **启动台**：打开启动台 → 其他 → 终端
- **访达**：应用程序 → 实用工具 → 终端

打开后同样是这一行命令：

```bash
ssh root@你的服务器IP
```

Mac 终端里几个常用操作：

| 操作 | 快捷键 |
| --- | --- |
| 清屏 | `Command + K` |
| 新开一个标签页 | `Command + T` |
| 粘贴 | `Command + V` |
| 中断当前命令 | `Control + C` |
| 退出登录 | 输入 `exit` 回车，或 `Command + W` 关窗口 |

### 首次连接会问你两件事

第一，确认主机指纹：

```text
Are you sure you want to continue connecting (yes/no/[fingerprint])?
```

输入 `yes` 回车。

![在 PowerShell 中输入 ssh 命令连接服务器](/images/vps/ssh-01-powershell.jpg)

第二，输入密码。

![首次连接提示确认指纹，输入 yes 继续](/images/vps/ssh-02-password.jpg)

::: warning 输入密码时屏幕没有反应
Linux 终端输密码不显示任何字符，连星号都没有。这是正常的，粘贴完直接回车。

另外，粘贴密码后如果多出一个回车，命令会提前提交，重连一次就行。
:::

连上之后，提示符会变成服务器的主机名，说明你已经进到那台机器里了。

![SSH 连接成功，提示符变为服务器主机名](/images/vps/ssh-03-connected.jpg)

## 四、连不上怎么排查

按这个顺序查，基本能定位：

1. **22 端口没放行**：回第二节，确认防火墙组已经绑定到这台实例
2. **IP 被墙**：在 [tcp.ping.pe](https://tcp.ping.pe/) 或 [ping.chinaz.com](https://ping.chinaz.com/) 测 22 端口通不通
3. **密码错**：回控制台重置 root 密码
4. **实例没起来**：控制台看状态是不是 Running

如果确认是被墙，直接销毁实例重新部署一个，Vultr 按小时计费，损失只有几美分。

## 五、连上之后可以先做这三件事

不强制，但建议：

```bash
# 更新系统软件包
apt update && apt upgrade -y

# 改掉默认的 root 密码
passwd

# 看一眼系统版本和内存
cat /etc/os-release && free -h
```

## 下一步

服务器能连上了，接下来装面板，把 WordPress 的运行环境一次配好。

上一篇：[机房 IP 与住宅 IP](/guide/01-vps/ip-types)

下一篇：[安装宝塔面板](/guide/01-vps/install-panel)
