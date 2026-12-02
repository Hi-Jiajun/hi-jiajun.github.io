export interface ProjectItem {
  name: string;
  repo: string;
  category: 'dataplane' | 'agent' | 'drivers' | 'mobile' | 'systems';
  language: string;
  status: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

export interface UpstreamItem {
  name: string;
  url: string;
  prsLabel: string;
  prsUrl: string;
  summary: string;
}

export const SITE = {
  title: 'KiLiminal',
  titleShort: 'KiLiminal',
  titleZh: 'KiLiminal 的技术笔记',
  author: 'KiLiminal (Hi-Jiajun)',
  handle: 'Hi-Jiajun',
  location: '四川眉山',
  description: '记录网络转发、操作系统驱动、终端硬件与开发工具的实践笔记。',
  url: 'https://hi-jiajun.github.io',
  avatar: 'https://avatars.githubusercontent.com/u/107156889?v=4',
  github: 'https://github.com/Hi-Jiajun',
  bilibili: 'https://space.bilibili.com/474179427',
  repo: 'https://github.com/Hi-Jiajun/hi-jiajun.github.io',
  email: '3138947285@qq.com',
  sponsor: {
    wechatQr: 'https://Hi-Jiajun.github.io/picx-images-hosting/wechat_qrcode.icohq9bcf.webp',
    alipayQr: 'https://Hi-Jiajun.github.io/picx-images-hosting/alipay_qrcode.7p45v27tjq.webp',
  },
} as const;

export const GISCUS = {
  repo: 'Hi-Jiajun/hi-jiajun.github.io',
  repoId: 'R_kgDOSwz3uQ',
  category: 'Announcements',
  categoryId: 'DIC_kwDOSwz3uc4DLZBC',
  mapping: 'pathname',
  lang: 'zh-CN',
} as const;

export const PROJECT_CATEGORIES: Record<
  ProjectItem['category'],
  { title: string; subtitle: string }
> = {
  dataplane: {
    title: '网络与家庭网关',
    subtitle: '用户态协议栈与声明式分流规则编译',
  },
  agent: {
    title: 'Antigravity 与开发工具',
    subtitle: '多智能体调度、无头桌面沙箱与网关服务',
  },
  drivers: {
    title: '内核驱动与桌面硬件',
    subtitle: 'macOS IOKit 驱动移植与 Zen 5 平台实测记录',
  },
  mobile: {
    title: '终端内核与无线通信',
    subtitle: '玄戒 O1 设备树还原、KMI 校验与 Wi-Fi 7 实验',
  },
  systems: {
    title: '图形计算与独立应用',
    subtitle: 'Metal 计算接口模拟与跨平台工具',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    name: 'vpp-pppoeclient',
    repo: 'https://github.com/Hi-Jiajun/vpp-pppoeclient',
    category: 'dataplane',
    language: 'C',
    status: '持续维护',
    featured: true,
    summary: 'FD.io VPP 用户态 PPPoE 拨号客户端插件，在单进程内完成 RFC 2516 发现与会话、PAP/CHAP 认证、IPCP/IPv6CP、DHCPv6-PD 及 VLAN/QinQ 处理。',
    highlights: [
      '避免传统 pppd 加内核隧道的上下文切换开销',
      '内置 TCP MSS 钳制、重连状态机与自动打包流水线',
    ],
  },
  {
    name: 'msrouter-rules',
    repo: 'https://github.com/Hi-Jiajun/msrouter-rules',
    category: 'dataplane',
    language: 'JavaScript',
    status: '自动构建',
    featured: true,
    summary: '家庭网关分流规则构建流水线，从唯一声明式配方同步生成并校验 sing-box 的 .srs 与 v2ray 的 geosite / geoip .dat 规则包。',
    highlights: [
      '支持 exclude 差集剔除、域名前缀树剪枝与 CIDR 合并',
      '每次构建执行命中率与条目下限断言，确保多路由器规则一致',
    ],
  },
  {
    name: 'agy-control-tower',
    repo: 'https://github.com/Hi-Jiajun/agy-control-tower',
    category: 'agent',
    language: 'JavaScript',
    status: '原生插件',
    featured: true,
    summary: '面向 Google Antigravity 的总控协同插件，提供多智能体后台派单、单槽资源租约锁、焦点门禁以及实时状态侧边栏。',
    highlights: [
      '统一管理跨会话任务台账与并发资源边界',
      '通过本地 SSE 侧栏直观查看活跃工作流与租约状态',
    ],
  },
  {
    name: 'agy-computer-use',
    repo: 'https://github.com/Hi-Jiajun/agy-computer-use',
    category: 'agent',
    language: 'JavaScript',
    status: '原生插件',
    featured: true,
    summary: 'Linux 桌面自动化与调试插件，默认在独立无头 Sway 沙箱内运行桌面程序与键鼠操作，需要人工介入时可通过 WayVNC 随时接管。',
    highlights: [
      '测试 Electron、GTK、Qt 窗口时完全不抢占宿主机焦点',
      '截图与无障碍树隔离在子会话处理，避免长对话缓存失效',
    ],
  },
  {
    name: 'agy-note-offload',
    repo: 'https://github.com/Hi-Jiajun/agy-note-offload',
    category: 'agent',
    language: 'JavaScript',
    status: '原生插件',
    summary: 'Antigravity 混合钩子与长任务落盘插件，包含双层静默重试、上下文膨胀熔断保护及基于本地 Markdown 的双向任务交接。',
    highlights: [
      '自动拦截重复空转工具调用，保护长会话稳定性',
      '支持 Sidecar 面板快速查阅阶段落盘笔记',
    ],
  },
  {
    name: 'tavily-router',
    repo: 'https://github.com/Hi-Jiajun/tavily-router',
    category: 'agent',
    language: 'Python',
    status: '日常自用',
    summary: '将多个 Tavily API Key 汇聚为单一网关入口，同时兼容 MCP 与标准 REST 接口，按剩余额度选路并自动跳过失效 Key。',
    highlights: [
      '遇到 401/429/432/433 自动切换备用 Key 并缓存高频请求',
      '管理接口仅监听本地回环地址，配置仓库不含任何凭据',
    ],
  },
  {
    name: 'magpie-agent-varin',
    repo: 'https://github.com/Hi-Jiajun/magpie-agent-varin',
    category: 'agent',
    language: 'JavaScript',
    status: '扩展组件',
    summary: '面向 Magpie Agents 界面的扩展组件，用于为 Varin 指定运行模型并直接挂载指令、MCP 服务与技能包。',
    highlights: ['简化本地对话模型与工具集合的切换步骤'],
  },
  {
    name: 'AirportMtk-macOS',
    repo: 'https://github.com/Hi-Jiajun/AirportMtk-macOS',
    category: 'drivers',
    language: 'C++',
    status: 'macOS 15 实测通过',
    featured: true,
    summary: '面向联发科 MT7921 / MT7922 / RZ616 无线网卡的 IO80211Family 原生 macOS 驱动。',
    highlights: [
      '已在 macOS 15.8.1 真机跑通关联、WPA2 握手、DHCP 与 IPv4/IPv6 收发',
      '高速率吞吐调优与系统设置 Wi-Fi 扫描列表仍在继续完善',
    ],
  },
  {
    name: 'ConnectX3-macOS',
    repo: 'https://github.com/Hi-Jiajun/ConnectX3-macOS',
    category: 'drivers',
    language: 'C++',
    status: '队列层已验证',
    summary: '将 FreeBSD sys/dev/mlx4 硬件层移植到 macOS IOKit 的 Mellanox ConnectX-3 Pro 万兆网卡驱动。',
    highlights: [
      '已在硬件上测通 10 Gb/s 链路协商、固件接管与收发队列路径',
      '上层网络接口注册代码已完成编写，待真机加载联调',
    ],
  },
  {
    name: 'MT7922-Bluetooth-macOS',
    repo: 'https://github.com/Hi-Jiajun/MT7922-Bluetooth-macOS',
    category: 'drivers',
    language: 'C++',
    status: '真机已验证',
    summary: '联发科 MT7922 / RZ616 在 macOS 下的蓝牙固件加载驱动，附带免 Xcode 构建脚本与 NVRAM 控制器切换说明。',
    highlights: [
      '同步上游最新 linux-firmware 蓝牙补丁',
      '已搭配 AirPods Pro 3 完成日常连接与音频验证',
    ],
  },
  {
    name: 'AMD-Ryzen-9700X-macOS',
    repo: 'https://github.com/Hi-Jiajun/AMD-Ryzen-9700X-macOS',
    category: 'drivers',
    language: 'C / Shell',
    status: '实测档案',
    summary: 'AMD Ryzen 7 9700X (Zen 5) 搭配 B850 主板运行 macOS 15 / 26 的硬件兼容记录，配套 9700x-b850bkb-opencore-efi 脱敏配置。',
    highlights: [
      '清晰区分引导层可修项、系统缺少 AMD 虚拟化后端的硬限制与需独立写驱动的模块',
    ],
  },
  {
    name: 'xiaomi-dijun-devicetree',
    repo: 'https://github.com/Hi-Jiajun/xiaomi-dijun-devicetree',
    category: 'mobile',
    language: 'C / DTS',
    status: '6.18 实机验证',
    featured: true,
    summary: '小米 15S Pro（玄戒 O1）纯源码设备树仓库，分层维护 OS2 / OS3 / OS4 设备树还原、KMI 符号表与 6.18 外部内核模块构建环境。',
    highlights: [
      '现行底包 DTB 与 8 个 DTBO 经 dtc 1.8.1 回编实现逐字节一致',
      '通过 VERMAGIC 与 module_layout CRC 自动门禁防止外部模块加载失败',
    ],
  },
  {
    name: 'mt6639-wifi7-dijun',
    repo: 'https://github.com/Hi-Jiajun/mt6639-wifi7-dijun',
    category: 'mobile',
    language: 'Python / C',
    status: '多机型适配',
    summary: '面向小米 15S Pro、Pad 7S Pro 与 Pad 7 Ultra 的 MT6639 Wi-Fi 7、6GHz 频段、EHT 热点及 LE Audio 能力验证模块。',
    highlights: [
      '支持可配置 6GHz 国家码与独立拆分的无线、热点、调试采集组件',
      '仅包含公开巡检脚本与开源辅助模块，不打包闭源固件或提权组件',
    ],
  },
  {
    name: 'metal-api-emulator',
    repo: 'https://github.com/Hi-Jiajun/metal-api-emulator',
    category: 'systems',
    language: 'Rust',
    status: '实验原型',
    summary: '用 Rust 状态机配合 Vulkan 后端模拟宿主端 Metal Compute API，方便在不启动虚拟机的环境下对比计算着色器行为与数值精度。',
    highlights: [
      '打通设备、管线、命令缓冲区到结果回读的完整计算子集',
    ],
  },
  {
    name: 'nbmachina',
    repo: 'https://github.com/Hi-Jiajun/nbmachina',
    category: 'systems',
    language: 'JavaScript / Java',
    status: '已发布',
    summary: '把乐曲自动编译为可演奏的 Minecraft 红石音符盒结构与数据包，并附带客户端 Fabric 无损音色模组。',
    highlights: ['一站式生成谱面排布、红石时序与游戏内数据包'],
  },
  {
    name: 'textbook-download-assistant',
    repo: 'https://github.com/Hi-Jiajun/textbook-download-assistant',
    category: 'systems',
    language: 'Kotlin',
    status: '已发布',
    summary: '辅助浏览、下载与离线整理国家中小学智慧教育平台电子课本的移动端工具。',
    highlights: ['提供清晰的学段学科目录检索与本地文件归档指引'],
  },
];

export const UPSTREAM_CONTRIBUTIONS: UpstreamItem[] = [
  {
    name: 'ThisSeanZhang/landscape',
    url: 'https://github.com/ThisSeanZhang/landscape',
    prsLabel: '13 已合并 / 3 在审',
    prsUrl: 'https://github.com/ThisSeanZhang/landscape/pulls?q=is%3Apr+author%3AHi-Jiajun',
    summary: '参与 eBPF NAT4/NAT6 状态机、L4 协议端口流规则、路由下一跳 FIB 查找及双栈 IPv6 RA/DHCP 修复。',
  },
  {
    name: 'steelbrain/reims-vgpu & qemu-reims-vgpu',
    url: 'https://github.com/steelbrain/reims-vgpu',
    prsLabel: '2 已合并 / 2 在审',
    prsUrl: 'https://github.com/pulls?q=is%3Apr+author%3AHi-Jiajun+repo%3Asteelbrain%2Freims-vgpu+repo%3Asteelbrain%2Fqemu-reims-vgpu',
    summary: '完成虚拟 Apple GPU 栈的 Windows / WHPX 宿主移植，推进 INIT IPI 投递与 AMD 多核稳定性修复。',
  },
  {
    name: 'WhiteBr1ck/agy-powertools',
    url: 'https://github.com/WhiteBr1ck/agy-powertools',
    prsLabel: '2 已合并',
    prsUrl: 'https://github.com/WhiteBr1ck/agy-powertools/pulls?q=is%3Apr+author%3AHi-Jiajun',
    summary: '改进多账号配额刷新准确性，加固添加账号后的冷重启流程与凭据校验。',
  },
  {
    name: 'Moulberry/Flashback',
    url: 'https://github.com/Moulberry/Flashback',
    prsLabel: '2 在审',
    prsUrl: 'https://github.com/Moulberry/Flashback/pulls?q=is%3Apr+author%3AHi-Jiajun',
    summary: '为 Minecraft 回放模组补充可选的 HDR 视频导出桥接通道与无损音频编码器选项。',
  },
  {
    name: 'Astrmira/Varin & magpie-community/plugins',
    url: 'https://github.com/Astrmira/Varin',
    prsLabel: '2 已合并 / 1 在审',
    prsUrl: 'https://github.com/pulls?q=is%3Apr+author%3AHi-Jiajun+repo%3AAstrmira%2FVarin+repo%3Amagpie-community%2Fplugins',
    summary: '新增 DeepSeek Harness ACP 接入预设、Magpie 网关适配及社区 Agent 插件注册。',
  },
  {
    name: 'MMFoundation/WallpaperMachine & typeless-toolkit',
    url: 'https://github.com/Jia131313/typeless-toolkit',
    prsLabel: '2 已合并 / 1 在审',
    prsUrl: 'https://github.com/pulls?q=is%3Apr+author%3AHi-Jiajun+repo%3AMMFoundation%2FWallpaperMachine+repo%3AJia131313%2Ftypeless-toolkit',
    summary: '补充 macOS 壁纸自动化定时切换能力，提交 Linux Wayland 无抢焦点语音输入支持。',
  },
];
