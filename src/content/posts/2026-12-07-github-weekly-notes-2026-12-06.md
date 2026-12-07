---
title: "近期开发笔记：路由规则、桌面自动化与 OpenHarmony 内核策略"
date: 2026-12-07T00:56:50+00:00
summary: "过去一周在 msrouter-rules 修复规则去重与构建原子性，agy-computer-use 增加动作与沙箱隔离，unisu 推进 OpenHarmony 内核策略与运行时权限代理，agy-control-tower 发布 v1.12.0，vpp-pppoeclient 更新文档与构建。"
tags: ["GitHub", "开发笔记", "路由规则", "桌面自动化", "OpenHarmony"]
source: "ai"
aiModel: "deepseek-chat"
draft: false
---

## msrouter-rules

本周主要修复规则去重和构建流程。12 月 3 日添加了跨层 ld-* 正交性检查，并补上 4 个游戏 CDN 子域名缺口；同一天调整了 cn-ip 阈值和 BGP-active 数据探测，与上游 china46 的 BGP-only 拆分对齐，同时收紧 ld-nat1-direct 的正交性，将 sing-box 升级到 1.14.7 并加入 artifacts_sha256。12 月 4 日从 ld-ecmp-cdn 中移除重复的 steamserver.net，并强制 ld-* 组内互斥。12 月 6 日修复构建：在 FORCE_FETCH 下使用临时文件加重命名实现原子下载，并按每次运行对 URL 去重。

## agy-computer-use

12 月 1 日集中处理了防护与沙箱：添加路由规则、宿主焦点窃取防护、doctor TTL 缓存和沙箱 X11 隔离；文档方面记录了 hook 零误报和公开仓库的防护规则，并润色了 README 概览。12 月 5 日新增 set_value、invoke_menu 和带防护的 run_steps 批量执行，并验证了 cua-driver v0.73.1。

## unisu

12 月 2 日推进了多个阶段：Phase 1 的净室内核策略门和 OpenHarmony 4D broker CLI 初始版本；Phase 2 加入叶子 Systemless 引擎、防启动循环熔断、OHOS resetprop 和 UniKPM；Phase 3 加入 Spawnisk OpenHarmony AppSpawn 阶段插件加载器和 ABI v1；同时为 arkposed 和 manager 添加洋葱拦截器链运行时、ArkTS SDK 和 Stage API 26 UI。12 月 4 日加固 s0：强化 ACL、HMAC-SHA256 配置存储、Tier-0 防护，并重新校准状态文档。

## agy-control-tower

12 月 1 日发布 v1.11.0，加入归档滚动、快照精简、收件箱压缩自动修复和缓存固定；同日发布 v1.12.0，完成 /boost 集成，包含双模式调度文档、防截断检测、h2c LS 客户端、诊断隐私加固和深度审计修复。

## vpp-pppoeclient

12 月 1 日加固打包与工作流，加速 CMake 构建并更新文档；12 月 2 日刷新回归测试统计（104 个测试）和 backoff-jitter CLI 文档。
