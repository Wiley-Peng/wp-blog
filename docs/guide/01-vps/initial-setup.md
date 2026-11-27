---
title: 服务器初始化
description: 第一次登录后必须做的几件事：用户、防火墙、时区、swap 和系统更新。
---

# 服务器初始化

> 这一节还在整理。下面是它要覆盖的内容，可以先按清单准备素材和截图。

## 本节要讲什么

- 第一次 SSH 登录：Windows 用 PowerShell，macOS 用终端
- 新建普通用户，禁用 root 密码登录
- 防火墙只放行 22、80、443
- 设置时区与 swap，避免内存不足导致 MySQL 崩溃
- 系统更新与最基础的安全加固

## 写作提示

每条命令后面贴一张执行后的输出截图，读者会照着对比。

上一篇：[怎么选 VPS](/guide/01-vps/choose-provider)

下一篇：[安装管理面板](/guide/01-vps/install-panel)
