---
title: "近期几个底层项目的实测进度整理"
date: 2026-11-10T20:00:00+08:00
summary: "梳理 vpp-pppoeclient、AirportMtk-macOS、ConnectX3-macOS、metal-api-emulator 与 tavily-router 的真实进展与未完成项。"
tags: ["VPP", "macOS", "Vulkan", "网络"]
source: "ai"
draft: false
---

最近把前段时间并行折腾的几项底层代码分别拆成了独立仓库。与其笼统写一句「基本可用」，不如直接记清楚每件事在真机上跑通到了哪一步、还有什么没做完。

## 用户态网络转发：vpp-pppoeclient

[`vpp-pppoeclient`](https://github.com/Hi-Jiajun/vpp-pppoeclient) 是给 FD.io VPP 写的纯用户态 PPPoE 拨号插件。传统的做法往往依赖 `pppd` 拨号再通过内核接口导流，上下文切换和栈间拷贝比较多；这个插件把 PPPoE 发现阶段、会话维护、PAP / CHAP-MD5 认证、IPCP / IPv6CP 协商、DHCPv6-PD 前缀请求、VLAN / QinQ 子接口以及 TCP MSS 钳制全部收进了单个 `pppoeclient_plugin.so` 里。

仓库默认分支保留打包脚本、CI 验证和说明文档，完整源码树放在 `master` 分支，同时和向上游提交评审的分支保持同步。

## macOS 驱动移植与硬件适配

这一组仓库围绕手头一台主力机（Ryzen 7 9700X + B850 主板 + 联发科 MT7922 无线网卡 + ConnectX-3 Pro 万兆网卡）展开：

- **[`AirportMtk-macOS`](https://github.com/Hi-Jiajun/AirportMtk-macOS)**：面向 MT7921 / MT7922 / RZ616 的 `IO80211Family` 原生 Wi-Fi 驱动。在 macOS 15.8.1 真机上已经跑通关联、WPA2 四次握手、DHCP 地址获取以及 IPv4 / IPv6 正常收发，并能注册 AWDL 接口；高速率吞吐调优和系统设置里的 Wi-Fi 扫描列表还在继续补，macOS 26 的 Skywalk 前端代码还没上真机验证。
- **[`ConnectX3-macOS`](https://github.com/Hi-Jiajun/ConnectX3-macOS)**：把 FreeBSD `sys/dev/mlx4` 硬件层移植到了 macOS IOKit。10 Gb/s 链路协商、固件接管与收发队列已经在硬件上跑通，上层网卡接口绑定写完了代码，待后续实机加载联调。
- **[`MT7922-Bluetooth-macOS`](https://github.com/Hi-Jiajun/MT7922-Bluetooth-macOS)**：整理了免 Xcode 编译链、新版 `linux-firmware` 蓝牙补丁跟进以及 macOS 切走板载旧控制器所需的 NVRAM 参数，已搭配 AirPods Pro 3 验证日常连接。
- **[`AMD-Ryzen-9700X-macOS`](https://github.com/Hi-Jiajun/AMD-Ryzen-9700X-macOS)**：把引导层能修好的问题（CPU 计时器、USB 端口上限、蓝牙睡眠唤醒）、系统缺少 AMD 虚拟化后端导致无法绕开的硬限制，以及必须单独写驱动的部分拆开留档。

## 图形计算与日常小工具

- **[`metal-api-emulator`](https://github.com/Hi-Jiajun/metal-api-emulator)**：用 Rust 实现宿主端 Metal Compute 对象状态机，配合 `metal2vulkan` 将着色器转交 Vulkan 执行。主要用来在不拉起完整虚拟机的前提下，离线核对计算管线行为与数值误差。相关的虚拟 Apple GPU Windows / WHPX 宿主移植补丁也已合入上游 `reims-vgpu`。
- **[`tavily-router`](https://github.com/Hi-Jiajun/tavily-router)**：自用的一层轻量代理网关，把多把 Tavily API Key 聚合成统一的 MCP 与 REST 入口，按剩余额度选路，遇到失效或限流自动切 Key。管理接口只监听本机回环地址，公开仓库仅放代码与配置模板。
