# NanoCloud 机场：2 元起、2 天 5G + 2.5G 试用与客户端指南

NanoCloud 原1元套餐价格已变为月付 ¥2 起，最高一档 ¥20。四档套餐提供 100–650G 流量，可同时连接 2–10 台设备。仍在寻找1元100G机场的用户可以使用同一运营商的 [Phantom](https://airport.trade/phantom)（节点基本相同）

想先确认自己的线路是否合适，可以通过 AFF 入口领取白羊座 2 天 / 5G + 2.5G 试用。
下面按注册、客户端、节点、测试和排障的顺序整理。

![最低月付](https://img.shields.io/badge/最低月付-¥2-1f883d)
![白羊座试用](https://img.shields.io/badge/AFF试用-2天%20%7C%205G%20%2B%202.5G-0969da)
![每月流量](https://img.shields.io/badge/每月流量-100G--650G-b54708)
![同时在线](https://img.shields.io/badge/同时在线-2--10台-8250df)

**[已过期年付优惠：9 月 24 日至 10 月 8 日使用 `MOON2026` 享 85 折](#限时年付优惠码)**

## NanoCloud 注册入口与[独立指南](https://nanocloud.jichang.space/)

| 入口 | 地址 | 用途 |
| --- | --- | --- |
| AFF 注册 | [立即注册](https://airport.trade/nanocloud) | 邀请码 `KGPt0kjX`，自动测速最快线路，领白羊座 2 天试用（基础 5G + 额外 2.5G，合计 7.5G） |
| 官网入口 | [智能测速入口](https://airport.trade/nanocloud/official) | 浏览器并发测速多条官方线路，自动跳转延迟最低入口 |
| 普通注册 | [官网直接注册](https://airport.trade/nanocloud/official) | 不使用邀请码，通过测速入口进入官网注册 |
| Pages 指南 | [NanoCloud 机场介绍](https://nanocloud.jichang.space/) | 套餐、客户端、教程和排障 |
| 教程频道 | [NanoCloudWiki](https://t.me/NanoCloudWiki) | 客户端下载与使用教程 |
| Telegram Bot | [@NanoAir_bot](https://t.me/NanoAir_bot) | 购买、订阅、签到与反馈 |


邀请码是 `KGPt0kjX`。通过它注册可领取白羊座 2 天试用，基础流量 5G，额外 2.5G，合计 7.5G。普通注册入口无需邀请码，试用权益以注册后显示为准。

建议先把试用用完再购买，**试用期间购买会直接覆盖剩余的试用时间和流量**。
安装 NanoCloud 官方客户端并按教程导入证书，可以看到更多节点。以当前记录为例，猎户座开源客户端历史记录可导入 27 个节点，官方客户端有 54 个；射手座开源客户端在 2026-12-02 实测 Clash Verge / Mihomo 最高可拉取 67 / 90 个明文节点，官方客户端历史记录有 88 个。不同套餐与客户端 UA 下发的订阅内容会变化，数字只作当时参考。官方客户端支持 Android、Windows 和 macOS，内置 **`sing-box` 内核**，并通过应用层加密 Base64 下发订阅（因此会对开源客户端屏蔽部分 `VLESS` 节点，拉取数量少于官方端）。
先看[使用文档](https://airport.trade/nanocloud/official)中对应平台的 Nano 教程。Windows 需要导入教程提供的公开证书，才能正常登录官方客户端。
如果希望继续使用自己的代理软件，可以让 AI agent 调用 [Sub2Clash](https://github.com/0xWans/Sub2Clash) 解密后再导入。这个方案同样需要客户端和证书，拿到节点信息后也可能因保护措施升级而失效，但链式代理、自定义配置和自定义分流都更方便。


## NanoCloud 能提供什么

- 四档套餐，分别提供 100G（100Mbps）、300G（300Mbps）、480G（500Mbps）和 650G（不限速）月流量。
- 当前节点状态页可见英国、美国、香港、日本、新加坡、马来西亚、台湾和韩国等地区节点，共 90 条，58 条在线、32 条离线（2026 年 12 月 2 日实测核对，当前账号可见列表），协议标签包括 VLESS（45 条）、TUIC（26 条）、hysteria（3 条）和 mieru（16 条）；具体节点、标签和状态以控制台实时信息为准。
- 官方客户端按教程配置即可，不用像 Clash Verge 那样自己维护一套复杂配置。
- [@NanoAir_bot](https://t.me/NanoAir_bot) 可以购买、获取订阅、每日签到和提交工单；每日签到（每日 24:00 刷新）按 7 天一轮循环累加（第 1–7 天依次为 1G / 1.5G / 2G / 2.5G / 3G / 4G / 10G 大礼包），30 天全勤累计可领 98.5G，中断后从第 1 天重新计算。
- 白羊座及以上套餐另有 Telegram 专用代理。
- 同套餐续费会保留剩余时间。想换套餐时，原套餐的剩余价值可以自动折抵。
- 有手把手教授的详细文档
- 官网直连，无需代理即可获取配置。
- 20元档提供BGP中转

## NanoCloud 不提供什么

- 家宽
- IEPL/IPLC 专线
- 中转

## 限时年付优惠码

> **优惠码：`MOON2026`（已过期）**
> 有效期：**2026 年 9 月 24 日至 10 月 8 日**（含首尾日期）
> 年付专属 **85 折**，适用于白羊座和射手座套餐。

购买时将付款周期切换为“年付”，在订单中填写 `MOON2026`，并确认页面显示折扣后再提交。优惠码不适用于月付。

## 如何判断自己需要的客户端
需求首位。如果你要使用对 IP 质量敏感的 ChatGPT Pro 或 Claude Max以及流媒体，并打算自购固定 ISP 作为链式代理，就需要开源客户端或直接使用内核。官方客户端没有提供这种配置入口。
想要更稳定和更多节点，用官方客户端。当开源客户端拉取的节点不好用的时候，比如特殊时期封锁加重，推荐使用官方客户端。

## 套餐配置和价格

![NanoCloud 控制台套餐页](assets/nanocloud-plans.png)

截图时间为 2026 年 11 月 30 日。购买前请再看一次控制台。

*套餐价格、流量、带宽、设备数和退款规则核对时间为 2026 年 11 月 30 日，来源为官方购买页和常见问题解答。*

| 套餐 | 月付 | 基础流量 + 签到加量 | 带宽 | 设备 | 适合 |
| --- | ---: | ---: | ---: | ---: | --- |
| 猎户座 | ¥2 | 100G + 98.5G（每日签到最高） | 100Mbps | 2 台 | 临时或备用；不保证速率/可用性，无售后、无退款 |
| 白羊座 | ¥10 | 300G + 98.5G（每日签到最高） | 300Mbps | 5 台 | 日常主力，也是试用对应套餐，不支持退款 |
| 双鱼座 | ¥15 | 480G + 98.5G（每日签到最高） | 500Mbps | 8 台 | 多设备和较高流量需求，不支持退款 |
| 射手座 | ¥20 | 650G + 98.5G（每日签到最高） | 不限速 | 10 台 | 家庭共享与重度使用，不支持退款 |

### 优惠码适用说明与续费换购

已有猎户座、白羊座或射手座套餐的用户，也可以使用优惠码购买或升级年付订阅。更换套餐时请同时参考下方的抵扣规则。

如果流量需求不大，可以和朋友合购一个白羊座或射手座年付套餐。请自行管理账号和订阅地址，避免将订阅分享给无关人员；同时在线设备上限分别为白羊座 5 台、射手座 10 台。

### 续费与换购

- **同套餐续费：** 如果剩余流量较多，套餐到期时间顺延，当前流量保留到下一个账单日再重置；如果剩余流量很少或已经用完，系统会重置已用流量，并从续费当天重新计算套餐时间。
- **更换套餐：** 系统自动抵扣原套餐剩余价值，并收取 15% 手续费后计入退款余额。已用流量低于 10% 时按 30 天折算一个月，高于或等于 10% 时按 31 天折算，月份取整。

例如，小明 10 月 1 日购买白羊座，10 月 25 日续费一个月白羊座。如果此时已用 200G、剩余 100G，套餐到期时间顺延 31 天，流量在下个套餐生效时重置；如果已用流量达到 280G 或已经用完，则流量立即重置，套餐时间从 10 月 25 日重新计算。

再如猎户座年付 ¥24，使用不到 10%，还剩 364 天：`364 ÷ 30 = 12` 个整月，抵扣金额为 `12 × ¥2 × 85% = ¥20.40`。换购 ¥10 的白羊座后，退款余额为 ¥10.40。

当前套餐列表显示月付，年付和流量重置包可在订阅订单的付款周期中选择，年付价格为月付价格的 12 倍，流量重置包价格为月付价格的八折。
新年优惠码已过期。
劳动节优惠码 `MAYDAY85` 已过期。
618 优惠码 `OFF61885` 过期

## 客户端与节点类型

### 客户端选择

| 使用方式 | 支持平台或客户端 | 特点 |
| --- | --- | --- |
| NanoCloud 官方客户端 | Android、Windows、macOS | 内置 `sing-box` 内核，配置省事、解密全量节点；猎户座历史 55 个，射手座历史 88 个 |
| 控制台一键导入 | Clash Verge、FlClash、Hiddify Next、Karing、sing-box、Nextin（苹果） | 继续使用自定义分流与 `dialer-proxy` 链式代理；Clash Verge / Mihomo 2026-12-02 实测 67 / 90，sing-box / Nextin 51 / 90 |
| 本地转换 | [Sub2Clash](https://github.com/0xWans/Sub2Clash) | 适合熟悉 Clash 配置、需要自己改规则的用户 |

### 各档节点数量记录

| 套餐 | 官方客户端记录 | 开源客户端导入记录 | 核验范围 |
| --- | --- | --- | --- |
| 猎户座 | 54 个（客户端选择表另记 55 个） | 27 个 | 库中历史记录，未重新导入核验 |
| 白羊座 | 未单独记录 | 未单独记录 | 状态页有 10 条白羊座标签，不能等同于套餐节点总数 |
| 双鱼座 | 未单独记录 | 未单独记录 | 当前状态页无双鱼座标签，不能据此推定套餐节点数 |
| 射手座 | 88 个 | 58 个（历史） / 67 个（Clash Verge 2026-12-02 实测） | 以控制台 [节点状态页](https://airport.trade/nanocloud/official)（90 条：无标签 2、白羊 10、射手 78）及实际导入为准 |

2026 年 12 月 2 日实测核对[官方节点状态页](https://airport.trade/nanocloud/official)，当前账号共可见 90 条记录（58 在线 / 32 离线），其中无标签 2 条、白羊座标签 10 条、射手座标签 78 条。状态页条数、套餐权益和客户端实际导入数量是不同口径。

### “通用”与“流量”节点

- **通用节点：** 走 IPv4，绝大多数设备可以直接使用。
- **流量节点：** 走 IPv6。手机流量通常能联通，电脑则要求光猫、路由器、运营商、设备和客户端每个环节都支持 IPv6，否则会显示 timeout。可以用 [test-IPv6](https://test-ipv6.com/) 检查本机；没有 IPv6 就无法使用这类节点。

## 快速开始与 2 天试用

1. 用 AFF 试用注册，然后进入控制台。
2. 没有代理客户端就点“APP 下载”安装官方客户端；已经有客户端则用“一键导入”。先看[使用文档](https://airport.trade/nanocloud/official)中对应平台的 Nano 教程。Windows 需要导入教程提供的公开证书；担心证书安全时，先看[证书说明](https://nanocloud.jichang.space/network-troubleshooting.html)。
3. 第一次试用或购买后，服务器可能要过几分钟才能联通。在此之前，节点测速一般会显示 timeout。
4. 第一次先连“通用”节点，打开几个常用网页，确认基本连接正常。
5. 晚高峰再测 AI、流媒体、登录网站和故障恢复。

### 一套够用的测试顺序

1. 打开代理工具并连接一个延迟较低的通用节点。
2. 用 [ITDOG Ping](https://www.itdog.cn/ping) 对节点 IP 做一分钟持续测试，选择自己的省份和运营商，观察延迟变化与丢包。小型 Ping 包和真实业务流量可能走不同策略，所以这一步只作参考。
3. 打开 YouTube、常用 AI 服务和 Telegram、X、Reddit、Discord，直接测试平时会做的事。

<img width="2491" height="955" alt="ITDOG 持续 Ping 的全国测试结果" src="https://github.com/user-attachments/assets/db72a689-4b6c-4544-82ad-5f23730e74dc" />

### 把试用流量用在关键测试上

| 测试 | 建议方法 | 重点观察 |
| --- | --- | --- |
| 晚高峰 | 18:00–24:00 使用家庭宽带和手机流量 | 超时、断流和重连 |
| ChatGPT | 连续对话 10–20 分钟 | 自己的身份认知、juice测试结果、思考时长、长回答、登录、验证码和地区 |
| 流媒体 | 连续播放 1080p，并多次拖动进度条 | 缓冲时间 |
| 登录类网站 | 登录常用 Google、AI 或社交账户（twitter、linuxdo、discord、reddit、X） | 验证次数、识别国家和登录状态 |
| 故障恢复 | 节点是否 timeout 到影响使用，是否需要频繁切换 | 使用时是否卡顿，切换后多久恢复 |

在终端或Windows Git Bash运行 `bash <(curl -L -s check.unlock.media)`    推荐
或者
[流媒体解锁测试](https://unlock.icmp.ing/)会生成命令，可在 PowerShell 或终端中运行。


### 观察方法与工具

| 观察项目 | 主要看什么 | 直接测试 / 技能 | 级别 |
| --- | --- | --- | --- |
| 客户端配置 | 节点地址、端口、协议、SNI、传输方式、当前选中的节点 | 客户端自己的状态页；[NanoCloud 文档](https://airport.trade/nanocloud/official)只作配置说明 | 基础 |
| 出口 IP | 实际 IPv4/IPv6、ASN、运营商、地区和注册网段 | [IPCheck.DigVPS](https://ipcheck.digvps.com/) | 基础 |
| IP 信誉 | IP 质量分、代理/VPN 标签、机房属性、邻近网段风险 | [IPCheck.DigVPS](https://ipcheck.digvps.com/)、[IPLark](https://iplark.com/)、[MeowVPS IP 检测](https://meowvps.com/tools/ip-check/) | 可选 |
| DNS、WebRTC 和代理泄漏 | DNS 是否绕过代理，WebRTC 是否暴露真实地址，IPv4/IPv6 是否走了不同出口 | [BrowserLeaks IP](https://browserleaks.com/ip)、[BrowserLeaks DNS](https://browserleaks.com/dns)、[BrowserLeaks WebRTC](https://browserleaks.com/webrtc)、[DNS Leak Test](https://www.dnsleaktest.com/)、[IPLeak](https://ipleak.net/) | 必要 |
| 流媒体解锁 | Netflix、Disney+、YouTube Premium 等服务能否播放和注册 | 在终端或Windows Git Bash运行 `bash <(curl -L -s check.unlock.media)` | 可选 |
| 近端延迟和路径 | 选择离自己较近的运营商测点，查看 RTT、抖动、丢包和逐跳路径 | [ITDOG 在线 Ping](https://www.itdog.cn/ping/)、[ITDOG 路由追踪/MTR](https://www.itdog.cn/traceroute/) | 基础 |
| 本机持续质量 | 本机到目标的连续延迟、丢包和路径变化 | Agent 调用 [NextTrace](https://github.com/nxtrace/NTrace-core) skill，优先使用 `nexttrace_mtr_report`，需要原始记录时再用 `nexttrace_mtr_raw` | 高级 |
| DNS、TCP 和 HTTP 细节 | DNS 解析、端口连通、HTTP 状态，以及解析、连接和 SSL 耗时 | [ITDOG DNS](https://www.itdog.cn/dns/)、[ITDOG TCPing](https://www.itdog.cn/tcping/)、[ITDOG 网站测速](https://www.itdog.cn/http/) | 可选 |
| 真实业务验收 | 网页、登录、视频、会议、下载或 AI/API 能不能正常使用 | 直接访问实际要用的服务；流媒体需求优先跑解锁测试 | 必要 |
| BGP / RPKI 节点判断 | IP 对应的前缀、origin ASN、公告状态、RPKI、AS_PATH 和上游信息 | Agent skill：[`ip-network-inference`](https://github.com/NanoCloud-Release/ip-network-inference)。人工复核用 [BGP.Tools](https://bgp.tools/) 和 [RIPEstat](https://stat.ripe.net/) | 高级 |


## 传输数据安全性

所有节点都需要证书验证，不易受MITM攻击（安装证书的校园网能够解包HTTPS，但是无法解包MITM）。
- VLESS节点 ws + TLS + CDN，未跳过证书验证，不易被 MITM 攻击。隐私性更好，浏览内容数据不会被机场读取*。
- ~TUIC 和 hy2 节点 —— 自签名直连节点，伪装bing.com，跳过证书验证，内容数据因为https加密不会被偷（跳过证书验证导致流量路径上的每个设备都能够读取目标地址，易遭受MITM，ISP能够获取流量时间戳和目的地，从而关联活动）~
- TUIC和hy2节点全为需要证书验证节点，不易被MITM（除非需要安装学校提供的证书才能上网的校园网场景、设备被感染安装了危险的证书）
- mieru 节点 —— 一种适用于现在环境的方案

*不管外层用不用证书验证，由于流量通过了机场主的 VPS 节点，机场主在大部分情况（除非访问支持ESNI的网站并且DNS查询从本机而非VPS节点出发）下都能看到以下两类信息：
1. 你访问了什么域名（SNI 与目标 IP）：机场主知道你在什么时间访问了 youtube.com 或 github.com，因为他需要负责把数据包路由到目标服务器。
2. 连接时间、流量大小
3. 未经加密的明文 HTTP 流量：如果你访问的是古老的、没有小锁的 http:// 纯明文网站，机场主可以在 VPS 落地端直接截获明文内容。

**对于信任或者安装证书才能上网的校园网用户**：
1. 不开 VPN/代理 直连，校园网设备有能力读取所有数据，除非内部内容还有加密
2. 开VPN/代理，校园网设备能够能够读取DNS，但是无法解开代理的数据，因为第一层需要使用固定公开证书(校园网证书一般是自签证书，才有自己的私钥解包)，所以通过DNS也能读取目的地，通过https流量目的，能够获取vps节点IP（若无转发）。这种情况下因没有研究，我无法提供协议的建议。

## 常见问题速查
未登录也可以使用[官网](https://airport.trade/nanocloud/official)右下角的 24 小时 AI 对话。
登录查看 [NanoCloud 官方使用文档](https://airport.trade/nanocloud/official)，选择对应系统和 Nano 客户端教程。

Windows 客户端仅支持 Windows 10 及以上系统。安装或排查前，先彻底退出其他代理、VPN 和可能拦截网络驱动的安全软件，避免多个工具同时接管系统代理或虚拟网卡。若临时关闭防火墙或安全防护，处理完成后应重新开启。

| 现象 | 按教程怎么处理 |
| --- | --- |
| 安装程序提示“Windows 已保护你的电脑” | 确认安装包来自官方教程，然后点击“更多信息”→“仍要运行” |
| 初始化失败：无法连接服务器 | 下载并安装教程中的 `https_windows.crt`，重启 Nano；仍失败时，连接手机热点或换一个网络后再启动 |
| 登录时报 `String` 不能作为 `int` 索引 | 先按下方证书说明核对并安装 `https_windows.crt`；这可能修复 TLS 信任链问题，但该报错也可能来自服务器响应或客户端兼容性 |
| 提示缺少 `vcruntime140.dll` | 安装教程提供的 Microsoft Visual C++ 运行库，再重新启动客户端 |
| 提示“权限不足”或缺少 VPN 权限 | 卸载其他代理和冲突的安全软件并重启电脑，重新安装 Nano 时选择“为所有用户安装”，安装后右键“以管理员身份运行” |
| 只有浏览器能联网，Steam、Telegram 或模拟器不能用 | 在设置中把连接模式切换为“虚拟网卡”，断开后重新连接；该模式需要管理员权限并接管电脑全部流量 |
| 部分网站打不开 | 把路由模式从“自动”切换为“全局”，断开后重新连接；全局模式会增加流量消耗，也可能拖慢国内网站 |
| 国内网站打开变慢 | 把路由模式恢复为“自动”；该模式只代理需要代理的站点，通常更适合日常使用 |
| 换成手机热点能用，家庭 Wi-Fi 不能用 | 先用“通用”节点，再检查家庭网络、光猫和路由器的 IPv6 或 DNS 设置 |

[打开 Pages 上的完整排查步骤](https://nanocloud.jichang.space/network-troubleshooting.html)

<details>
<summary><strong>无法登录官方客户端的解决方法</strong></summary>

![Nano Windows 客户端登录时出现 String 不能作为 int 索引的错误](assets/nano-login-string-index-error.png)

Windows 版 Nano 登录时如果出现下面的错误，客户端可能没有成功建立完整的 HTTPS 信任链：

```text
登录失败：type 'String' is not a subtype of type 'int' of 'index'
```

按照 [NanoCloud 官方使用文档](https://airport.trade/nanocloud/official) 中的 Windows Nano 教程安装 `https_windows.crt` 后，Windows 可以使用其中的 `ISRG Root X1` 公钥验证 Nano 登录服务器的证书链。证书和公钥用来验证对方身份并建立受信任的 HTTPS 连接。连接成功后，客户端才能访问登录接口。

<details>
<summary><strong>查看完整的 HTTPS 证书验证流程</strong></summary>

```mermaid
sequenceDiagram
    autonumber
    participant N as Nano 客户端
    participant S as Nano 登录服务器
    participant R as Windows 根证书库

    N->>S: 发起 HTTPS 连接
    S-->>N: 返回服务器证书和中间证书
    N->>R: 查找受信任的根证书
    R-->>N: 提供 ISRG Root X1 公钥
    N->>N: 验证签名、域名和有效期
    alt 验证成功
        N->>S: 协商临时会话密钥
        S-->>N: 建立加密通道
        N->>S: 提交登录请求
    else 无法建立受信任证书链
        N-->>N: TLS 连接或接口响应异常
        N-->>N: 登录失败或数据解析错误
    end
```

</details>

## 为什么安装 ISRG Root X1 不会让 NanoCloud 具备 HTTPS 解密或 MITM 能力

### 核心原因
ISRG Root X1 是由公开可信机构（Internet Security Research Group）发布的根证书。

NanoCloud **不持有该证书对应的私钥**，因此无法伪造或签发任何能通过 Windows 验证的 HTTPS 证书。

该证书文件本身只包含**公开信息和公钥**，任何人都可以下载。真正用于签发网站证书的是 ISRG 的根 CA 私钥，由机构严格保管，不会随证书文件分发，也不会因用户安装证书而泄露给 NanoCloud。

安装 ISRG Root X1 只会把 Let's Encrypt 的根证书加入 Windows 信任库，让系统验证该体系签发的网站证书是否真实有效。

### HTTPS 连接时发生了什么

当浏览器访问 HTTPS 网站时：
1. 网站发回自己的 HTTPS 证书。
2. Windows 使用已安装的 `ISRG Root X1` 公钥检查证书链、域名和有效期。
3. 验证通过后，浏览器与网站协商临时会话密钥，并建立 TLS 加密连接。
4. 后续数据全部加密传输。

**根证书的作用只是“验证身份”**，确保你连接的是正确的网站，而不是中间人。

因此，在没有额外解密机制的情况下：
- 浏览器 ↔ 真实网站之间建立加密连接
- NanoCloud 只能转发加密流量
- 可见信息仅包括：连接时间、流量大小、目标 IP 等
- 无法读取 HTTPS 内容

### 与抓包工具根证书的区别

Burp Suite、Charles、Fiddler、mitmproxy 等工具的做法不同：

- 它们自建 CA 证书 + 私钥
- 用户将该 CA 安装进系统信任库
- 工具即可用自己的私钥动态签发“伪造证书”
- 从而在中间解密 HTTPS 流量，实现 MITM

`ISRG Root X1` 的情况不同。NanoCloud 没有对应私钥，仅安装这张公开根证书，无法让它伪造 `google.com`、银行网站或其他网站的证书，也无法据此解密 HTTPS 内容。

下载后请核对证书名称和指纹，确认它确实是 ISRG Root X1。

</details>

## 需求分析

| 主要需求 | 优先检查 | 误区 |
| --- | --- | --- |
| ChatGPT 稳定使用* | 模型是否按账户权益路由、长回答是否截断、地区是否漂移 | IP 只是风控因素之一，账号、设备和浏览器也会影响结果 |
| 不要频繁验证 | 登录 Google、ChatGPT 等服务时是否反复验证、是否总要通过 Cloudflare 验证 | IP 风险分数、“原生 IP”、“家宽”标签不能保证低风险；结合 [IPPure](https://ippure.com/cloudflare)、[IPLark](https://iplark.com/) 和 [MeowVPS](https://meowvps.com/tools/ip-check/) 交叉检查 |
| 流媒体不卡顿 | 1080p/4K 连续播放、拖动进度条检测卡顿 | 峰值测速高不代表单线程和目标服务正常 |
| 晚高峰稳定** | 18:00–23:00 的超时、断流、重连 | 白天满速不能代表晚上；使用 [Traceroute / NextTrace](https://github.com/nxtrace/NTrace-core) 或 MTR 测试本机到机场入口服务器的线路 |
| 大流量和高速 | 流量、倍率、带宽、设备数 | 低价大流量可能伴随限速或无售后。节点总数多不代表出口真的更多，名字相近的节点也可能只是同一台 VPS 的多个入口 |
| IP 质量 | ASN、共享人数、历史滥用、地区一致性和稳定性 | 风险评分不能代表全部质量，建议同时查看 [IP.Net.Coffee](https://ip.net.coffee/)、[IPPure](https://ippure.com/)、[IPLark](https://iplark.com/) 和 [MeowVPS](https://meowvps.com/tools/ip-check/) |


\* 找到长期好用的节点并不轻松，热门节点的共享人数也会变化。需要 Pro 等高级模型时，可以另购或共享 ISP 节点，再按下方的链式代理说明配置。

\*\* 电信线路是否稳定与具体入口有关，不能只看 CN2 标签。联通和移动的体验也要按本地运营商实测。

目前记录的实测环境是中国电信晚高峰，网页、流媒体和 ChatGPT 长对话都能稳定使用，陕西、浙江电信已知稳定。换了地区或运营商，结果可能不同，2 天试用正好可以自己跑一遍。


<details>
<summary><strong>展开 2026 年网络观察与五地证据</strong></summary>

## 2026 年网络观察：国内 IDC 中转封锁加重，用户体验下滑

这段时间的变化主要集中在国内中转被清退、节点域名被污染、境外 IP 被封和机场更换协议。对普通用户来说，最直接的表现就是节点突然变红、频繁超时、更新订阅后仍无法连接，或者同一家机场今天能用、几天后又要换线路。

| 时间 | 发生了什么 | 使用时会遇到什么 |
| --- | --- | --- |
| 2025 年 11 月 25 日 | 部分机场的节点域名被大面积污染，[更换新域名后也可能很快再次被污染](https://x.com/jichangtj/status/1993290708304994537) | 客户端能更新订阅，但节点域名解析错误，全部节点可能一起超时 |
| 2025 年 12 月 2 日 | 账号记录称，11 月 20 个工作日中有 18 天出现中转线路通报；[部分服务商已没有足够的新 IP 可换](https://x.com/jichangtj/status/1995807851089199270) | 节点反复离线，服务商刚修好又故障，恢复时间越来越长 |
| 1 月 19 日 | 国内中转继续出现 IP 封锁和域名污染，机场开始尝试[官方客户端、Reality、AnyTLS、直连或境外中转](https://x.com/jichangtj/status/2013044184672780430) | 第三方客户端能看到的节点可能减少，旧客户端也可能因不支持新协议而无法连接 |
| 2 月 9 日 | 有 IDC 被要求关停[具有流量转发特征的国内云服务器](https://x.com/jichangtj/status/2020727408777888141) | 依赖国内入口的中转节点可能整批消失，机场只能换机房、改专线或改直连 |
| 3 月 4 日 | 部分热门境外 VPS IP 段以及 Reality、AnyTLS 直连出现[大范围不可达反馈](https://x.com/jichangtj/status/2029162760446329326) | 自建节点和直连机场也可能突然失效，只换协议不一定能恢复，可能必须更换服务器 IP |
| 3 月 20 日 | 业内消息称广东电信开始整改被违规用于跨境联网的专线，[广州首先受到影响](https://x.com/jichangtj/status/2034783546238541865) | 以广东电信为入口的 IEPL 节点可能中断、换入口或涨价，但没有公开文件证明所有广东线路都受影响 |
| 3 月 29 日 | 机场群聊流出的图片显示，部分国内中转 IP 和端口被通报后遭到拔线，[一个 IP 出问题还可能牵连整个地址段](https://x.com/jichangtj/status/2038275751481590269) | 同一入口下的多个节点会一起离线，切换节点名称没有用，只能等待机场更换入口资源 |
| 4 月 2 日 | 国内中转的通报、拔线和资源清退继续增加，[部分机场频繁断线或带宽不足](https://x.com/jichangtj/status/2039647644243669118) | 晚高峰速度下降、延迟升高，客户端测速会出现大量超时 |
| 4 月 8 日 | 当时没有中转机场能够保证完全稳定，[作者建议准备直连或自建备用](https://x.com/jichangtj/status/2041760963888816383) | 只保留一家机场风险较高，主线路故障时没有可立即切换的出口 |
| 4 月 16 日 | 多位机场运营者反馈，过去三个月内曾被通报的线路也可能被[继续追溯和拔线](https://x.com/jichangtj/status/2044781007002571241) | 现在仍能连接的旧节点也可能稍后离线，短暂恢复不代表线路已经稳定 |
| 4 月 23 日 | 部分移动网络的手机数据出海线路出现[频繁超时和连接不稳定](https://x.com/jichangtj/status/2047269034492932489)，原因尚不清楚 | 同一节点在家庭宽带可用，在手机流量下可能不稳定，或者反过来 |
| 5 月 22 日 | 部分 AnyTLS 直连和海外中转节点的 IPv4 地址被封，[更换 IP 后仍可能很快再次被封](https://x.com/jichangtj/status/2057736251818840249)，当时 IPv6 仍正常 | IPv4 节点全部超时而 IPv6 节点可用，但 IPv6 不是长期保证，光猫、路由器和客户端也必须支持 |
| 7 月 6 日 | 越来越多机场迁移到 AnyTLS，但作者称从 6 月开始，[AnyTLS 也逐渐出现被通报的情况](https://x.com/jichangtj/status/2074047709909221844) | 更新客户端后可能恢复一段时间，但 AnyTLS 也不是不会被封的“永久协议” |

这些帖子来自“科学上网观察与机场推荐/评测”、运营者转述和用户反馈，不是官方封锁公告，也不是覆盖全国的统计。原作者也[明确提醒](https://x.com/jichangtj/status/2052735387513274368)，防火墙的具体策略无法从外部直接得知，很多结论只能根据现象反推。

### 五地省级网络观察

该账号在 [2025 年 11 月 25 日的 X 帖子](https://x.com/jichangtj/status/1993290755268653462)中列出湖北、福建、江苏、新疆和河南五地的网络现象，同一内容也保留在[公开频道](https://t.me/jichangtj/1134)。此前的省级网络调研与其中部分说法方向一致，但五省的证据强度并不相同。

| 地区 | 频道帖中的说法 | 现有研究能确认什么 | 证据等级 |
| --- | --- | --- | --- |
| 湖北 | 受污染域名可能被解析到 `127.0.0.1` | 频道帖子记录了这一用户侧现象，但目前引用的研究中没有覆盖湖北不同运营商、地区和域名的系统测量，不能据此认定湖北全省使用同一种污染规则 | `U`：现象记录，待系统测量 |
| 福建 | 屏蔽境外 IP | [FOCI 2026 的泄漏文件研究](https://foci.community/slides/slides-2026-0006.pdf)确认泉州移动网络存在 Geedge 部署及允许、拒绝和白名单规则，但没有证明福建全省、所有运营商都在屏蔽境外 IP | `B`：部署线索 |
| 江苏 | 访问时跳转反诈页面 | [GFW Report 的泄漏材料分析](https://gfw.report/blog/geedge_and_mesa_leak/zh)记录了南京测试环境和“江苏反诈项目”。另一方面，[IEEE S&P 2025 的南京云测](https://gfw.report/publications/sp25/zh/)没有观察到河南型额外 TLS SNI 审查。两项结果针对的项目、网络和机制不同，并不矛盾 | `A+B`：特定实验加项目记录 |
| 新疆 | 屏蔽国内中转 | [泄漏材料分析](https://gfw.report/blog/geedge_and_mesa_leak/zh)描述新疆 J24 的中央指挥中心及分布在电信、移动、广电、联通机房的 17 个运营商中心，但没有提供国内中转线路的用户侧失败率或逐协议测量 | `B`：项目拓扑线索 |
| 河南 | 额外检查 HTTP Host 和 TLS SNI | [IEEE S&P 2025《墙中之墙》](https://gfw.report/publications/sp25/zh/)及[开放数据](https://github.com/gfw-report/sp25-regional)在河南郑州 AS4837 直接确认了独立于国家级 GFW 的额外 HTTP Host/TLS SNI 审查。结论只覆盖该测量点、网络和实验条件，不能外推到全省所有运营商 | `A`：可复核直接测量 |

这里的 `A` 表示有地点、网络、方法、对照和开放数据的直接测量，`B` 表示项目或部署材料，`U` 表示没有找到可比公开数据。部署记录可以证明某地存在相关系统或项目，不能直接换算成协议失败率、覆盖范围或“省墙强度”。

这些记录说明，换协议或改用 IPv6 可能暂时改善特定线路，但不能保证长期可用。测试时应分别检查 IPv4、IPv6、直连和中转节点，并确认客户端是否支持当前协议。依赖代理完成工作时，还需要准备不同入口或不同技术路线的备用服务。

</details>

## 与自建成本比较

按 2026 年 7 月 13 日参考汇率 `1 USD = 6.7776 CNY`：

<!-- markdownlint-disable MD013 -->

| 方案 | 公开基础成本 | 得到什么 | 主要代价 |
| --- | ---: | --- | --- |
| NanoCloud | ¥2–20/月 | 多地区节点、100–650G/月、2–10 台设备同时在线、低维护 | 共享出口，不是固定或独享 IP |
| NanoCloud + $2.5 商业宽带 IP 落地 | ¥17.94–36.94/月 | 机场负责传输，$2.5/月的商业宽带 IP 提供落地 | 链式代理会增加延迟，配置方法见[链式代理配置说明](#使用专用-skill-配置链式代理) |
| 单台主流 VPS 自建 | 约 ¥33.89–40.67/月 | 独立实例、单地区、约 1TB 流量 | 自己维护；IP 或线路被封后要自己维护，维护量很高 |
| 两台 $5 VPS 自建中转 | 约 ¥67.78/月 | 入口和落地分离 | 维护量很高 |
| IPLC / IEPL 专线或中转 | 不确定，通常高昂 | 高速、稳定 | 价格通常是直连机场的 5 倍 |

<!-- markdownlint-enable MD013 -->

<details>
<summary><strong>展开链式代理配置说明</strong></summary>

### 使用专用 skill 配置链式代理

链式代理的目标路径是“本机 → NanoCloud 机场节点 → 商业宽带或 ISP 落地代理 → 目标网站”。不要直接复制一段通用 YAML 到 Clash Verge 的生成文件中。请使用 [`NanoCloud-Release/mihomo-landing-isp-chains`](https://github.com/NanoCloud-Release/mihomo-landing-isp-chains) skill 检查并生成适合当前配置的方案。

在 Codex 中可以直接这样说：

```text
使用 $mihomo-landing-isp-chains 检查我当前的 Clash Verge/Mihomo 配置，
让 NanoCloud 订阅节点作为第一跳，ISP 代理作为落地出口。
先隐藏订阅链接、密码和 token，只给出修改预览，不要直接修改运行中的配置。
```

该 skill 会先识别当前生效的订阅、节点池、策略组和持久化配置片段，再查询当前 Mihomo 官方文档核对 `dialer-proxy`、代理提供者健康检查、`url-test` 和监听器等版本相关行为。它遵循以下最佳实践：

- 使用 `dialer-proxy` 构建链路，不使用已经弃用的 `relay` 组
- 修改 Clash Verge 的持久化配置片段，不直接编辑运行时生成的 `clash-verge.yaml`
- 为不同 ISP 落地分别设计第一跳测速和唯一的 provider 路径，避免健康状态互相覆盖
- 在修改前给出预览，保留现有订阅、规则、策略组和用户选择
- 隐藏订阅 URL、UUID、用户名、密码和 token
- 修改后检查 YAML 引用、重复名称、循环链路、旁路和严格出口，并在条件允许时运行 Mihomo 配置测试

官方文档和 Mihomo 实现会更新。每次处理版本敏感配置时，skill 都会重新核对官方资料并修正旧写法。配置完成后仍应检查出口 IP、DNS 泄漏、IPv4/IPv6、延迟、晚高峰稳定性和实际代理请求。

自建适合需要固定出口、控制权和账号环境一致性的用户。机场适合低预算、大流量、多地区和不想维护服务器的用户。需要 AI 独立出口、又重视传输质量时，可以让机场节点做入口，再接 VPS 或商业宽带 IP 落地，成本就是订阅费加落地 IP 费用。

</details>

<details>
<summary><strong>展开来源与更新记录</strong></summary>

## 来源与更新

- 套餐与节点状态：[官方入口](https://airport.trade/nanocloud/official)（购买页、节点状态及常见问题解答），套餐于 2026 年 11 月 30 日核对；2026 年 12 月 2 日实测核对节点状态与多 UA 订阅下发（90 条节点：58 在线 / 32 离线；Clash Verge / Mihomo 明文 67/90，官方端内置 `sing-box` 内核并用应用层加密 Base64 下发）。
- 每日签到规则：2026 年 12 月 2 日按官方签到页面实测核对（7 天一轮循环累加，30 天全勤累计 98.5G，每日 24:00 刷新，中断重置第 1 天）。
- [AWS Lightsail Pricing](https://aws.amazon.com/lightsail/pricing/)
- [DigitalOcean Droplet Pricing](https://www.digitalocean.com/pricing/droplets)
- [Vultr Plans API](https://api.vultr.com/v2/plans?type=vc2&per_page=100)
- [Akamai Cloud Linode Types API](https://api.linode.com/v4/linode/types?page_size=100)

</details>
