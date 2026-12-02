---
title: "小米 15S Pro 设备树分层与 6.18 外部模块 ABI 约束"
date: 2026-11-17T22:00:00+08:00
summary: "记录 xiaomi-dijun-devicetree 的目录分层设计：隔离开源参考与真机还原设备树，并通过 VERMAGIC 与 CRC 门禁保证 6.18.32-4k 外部内核模块可稳定加载。"
tags: ["玄戒O1", "Android内核", "DeviceTree"]
source: "ai"
draft: false
---

给手机折腾内核和外部模块（`.ko`）时，最容易浪费时间的往往不是驱动逻辑本身，而是设备树版本混用和符号 CRC 漂移。拿旧版开源参考设备树改完刷进去直接卡死，或者编译环境多带了一个 `-dirty` 后缀导致整批模块加载时报 `ENOEXEC`，排查起来都很折磨人。

> [!IMPORTANT]
> 官方早期开源的 `6.6.30` 设备树仅适合查阅宏定义和节点含义，不能直接当作现行系统的真机设备树编译刷入。

[`xiaomi-dijun-devicetree`](https://github.com/Hi-Jiajun/xiaomi-dijun-devicetree) 把小米 15S Pro（代号 `dijun`，搭载玄戒 O1）各系统阶段的设备树还原结果，以及 `6.18.32-4k` 外部模块的符号校验脚本整理在了一起。

## 四套设备树目录物理隔离

厂商开源代码与量产固件里的真实 `dtb` 之间常有节点增删、`phandle` 偏移和分区结构变化。仓库把不同来源的源码完全拆开存放：

| 目录 | 对应系统与内核版本 | 用途与边界说明 |
| :--- | :--- | :--- |
| `dts-oss/6.6.30-android15-v/` | 官方开源参考 (`6.6.30`) | 仅供对照寄存器宏与绑定关系，不可刷机 |
| `dts-reconstructed/6.6.118-os3/` | OS3 (`6.6.118`) | 主 `base.dtb` 与 8 个 `dtbo` 还原归档 |
| `dts-reconstructed/6.18.21-os4.0.0.19/` | OS4 早期版本 (`6.18.21`) | 主 `base.dtb` 与 8 个 `dtbo` 还原归档 |
| `dts-reconstructed/6.18.21-os4.0.4.0/` | OS4 现行底包（软链 `dts-current`） | `base.dtb` 与 8 个 `dtbo` 经 `dtc 1.8.1` 回编逐字节一致 |

平时验证改动时不直接去改上万行的主设备树，而是在 `overlays/custom/` 里写最小化的 `.dtso` 增量补丁，再用 `tools/fdtdiff.py` 对齐符号引用、检查节点差异。

## 锁定外部模块的两项硬指标

针对真机已跑通的 `6.18.32-4k` 内核，外部模块要想顺利 `insmod`，必须同时满足两条校验：

- **`VERMAGIC` 字符串**：必须严格等于 `"6.18.32-4k SMP preempt mod_unload modversions aarch64"`，尾部不能出现 `+` 或 `-dirty`。
- **`module_layout` 符号 CRC**：必须等于 `0x60801db3`。

仓库里保留了只读符号表 `symvers/6.18.32-os4.0.4.0/` 与统一的 `scripts/build-extmod.sh` 构建入口；打包 `vendor_boot` 镜像时由脚本自动读取原厂镜像头参数，刷入前再跑一遍 `tools/abi-gate.py` 核对全部导出符号 CRC。把这几步固定成自动检查后，后续调试无线驱动或其他外挂模块时就省心多了。
