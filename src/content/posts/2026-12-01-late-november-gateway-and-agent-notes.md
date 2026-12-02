---
title: "十一月下旬记录：网关规则编译、MT6639 多机型适配与 Antigravity 插件"
date: 2026-12-01T21:00:00+08:00
summary: "整理近期几个仓库的实际改动：msrouter-rules 完善规则树剪枝与双格式构建，landscape 推进 eBPF NAT 与流分流补丁，mt6639-wifi7-dijun 扩展玄戒平板支持，以及三个 Antigravity 原生插件定型。"
tags: ["网络", "eBPF", "MT6639", "Antigravity"]
source: "ai"
draft: false
---

把十一月下旬到十二月初在几个公开仓库里落地的改动集中记一笔，方便后续回溯版本演进。

## 家庭网关分流与上游 eBPF 补丁

家里同时跑着不同软件栈的路由节点，之前分流规则靠零散脚本手工拼装，时间一长很难确认某条域名到底从哪个上游引入。近期在 [`msrouter-rules`](https://github.com/Hi-Jiajun/msrouter-rules) 里把整套流程改成了无第三方依赖的声明式构建：

- 以 `sources.json` 作为唯一配置源，支持 `exclude` 差集剔除、域名前缀树剪枝、CIDR 合并与 `fakeip-filter` 生成。
- 同一份合并结果同步编译出 sing-box 的 `.srs` 和 v2ray 的 `geosite.dat` / `geoip.dat`，并在每次构建时自动跑已知域名命中和条目数下限断言。
- 细化了 Apple 服务（含 APNs 与 NTP）及加密 DNS 的分流精度，主分支推送后自动完成原子化发布。

与此同时，围绕主力网关使用的 [`ThisSeanZhang/landscape`](https://github.com/ThisSeanZhang/landscape)，近期陆续向上游提交并合入了多组 eBPF 数据面与 IPv6 补丁，包括 NAT6 分片缓存写入时机调整、静态映射入口标记修复、基于 `hop_key` 的路由下一跳查找，以及正在评审中的 L4 协议端口流规则与 Clang 23 边界检查兼容修复。

## 小米 15S Pro 与玄戒平板无线实验

手机与平板侧有两项同步调整：

- **纯源码设备树独立建仓**：将原本混有构建产物的旧仓库归档封存，拆出干净的纯源码仓库 [`xiaomi-dijun-devicetree`](https://github.com/Hi-Jiajun/xiaomi-dijun-devicetree)，统一维护 OS2、OS3、OS4 设备树基线与 6.18 内核栈。
- **[`mt6639-wifi7-dijun`](https://github.com/Hi-Jiajun/mt6639-wifi7-dijun) 多设备扩展**：把 6GHz 国家码从固定值改为可配置项，除了小米 15S Pro（`dijun`）外，新增了小米平板 7S Pro（`violin`）与平板 7 Ultra（`jinghu`）的适配支持，并将热点与调试日志采集拆分为独立组件版本号，方便出问题时单独回退。

## Antigravity 原生插件定型

日常重度使用 Google Antigravity 处理多仓库开发和 Linux 桌面调试，近期把原先散落的工作流整理成了三个独立的原生插件仓库：

1. **[`agy-control-tower`](https://github.com/Hi-Jiajun/agy-control-tower)**：负责跨会话任务派发、单槽独占资源租约锁与焦点门禁，并带有一个实时刷新状态的侧边栏面板。
2. **[`agy-computer-use`](https://github.com/Hi-Jiajun/agy-computer-use)**：专门解决 Linux 桌面 GUI 自动化测试抢焦点的问题。默认在后台拉起独立的无头 Sway 沙箱运行被测窗口，需要人工查看或扫码时再通过侧栏 WayVNC 无缝接管。
3. **[`agy-note-offload`](https://github.com/Hi-Jiajun/agy-note-offload)**：提供工具异常静默重试、长上下文防空转熔断，以及基于本地 Markdown 文件的阶段进度交接。
