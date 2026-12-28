# 计算机网络数据链路层（datalink，126 页）

正式文稿，分类 `计网`，目录 ID `datalink`。内容依据 2027 年全国硕士研究生招生考试计算机学科专业基础考试大纲（408）计算机网络第三部分“数据链路层”，以附件《王道计算机网络》数据链路层讲义（`CN_2_数据链路层.pdf`，84 页）为主线重写，并补充 408 近年考纲要求但讲义未展开的 IEEE 802.11 MAC 帧地址字段与 802.1Q VLAN 标签。面向已学完物理层、知道比特、码元与传播时延的初学者；建议按章节分 3～4 次学习。学完应能：说明五项功能并区分三类服务；按规则完成零比特填充、字符填充与 CRC、海明码计算；解释停止-等待、GBN 与 SR 的窗口上限和重传范围；区分信道划分、随机访问与轮询访问并计算 CSMA/CD 最小帧长；辨认以太网帧、802.11 帧、PPP 帧与 HDLC 帧的字段；判断冲突域与广播域数量。

## 页表

| # | 文件 | 母版 | 标题（20 字内学科名词性短语） | 该页要回答的问题／图示或证据／学习者动作 |
| --- | --- | --- | --- | --- |
| 1 | cover.html | cover | 计算机网络数据链路层 | 观察机柜实拍，明确“在相邻结点间传帧”这一层目标 |
| 2 | concept.html | concept | 数据链路层——相邻结点间的帧传输 | 据网线照片说出帧、差错检测、流量控制与介质访问的位置 |
| 3 | map.html | map6 | 数据链路层知识地图 | 沿六个分支复述全章知识框架 |
| 4 | chapter-cover-01.html | divider | 功能与组帧 | 用思维导图复盘本章核心结论、公式与易错点 |
| 5 | chapter-01.html | map5 | 功能与组帧：本章思维导图 | 先说出本章五个主题，再进入概念 |
| 6 | link-data-link.html | terms2 | 基本概念——链路与数据链路 | 区分物理线路与“线路 + 协议”，指出链路层 PDU 是帧 |
| 7 | dll-functions.html | terms5 | 数据链路层——五项基本功能 | 为五项功能各举一个协议中的实例 |
| 8 | service-types.html | table3-4r | 链路层服务——三种服务类型 | 对照三种服务，判断“有连接必有确认” |
| 9 | channels.html | table | 链路信道——点对点信道与广播信道 | 区分两类信道的核心问题 |
| 10 | framing-term.html | term | 组帧——帧定界与透明传输 | 解释帧定界与透明传输，说明 MTU |
| 11 | framing-methods.html | terms | 组帧方法——四种帧定界方法 | 口述四种方法的定界依据 |
| 12 | bit-stuffing-figure.html | figure | 组帧方法——零比特填充过程 | 沿 `art/framing.svg` 指出每 5 个 1 后插入的 0 |
| 13 | bit-stuffing-example.html | example | 组帧方法——零比特填充例题 | 先算 110111111011111010 的填充结果，再核对 20 位与 36 位 |
| 14 | byte-stuffing-example.html | example | 组帧方法——字符填充例题 | 先给 01、04、1B 加转义，再逐字节核对 |
| 15 | framing-compare.html | table4 | 组帧方法——四种方法对比 | 比较四种方法的定界依据与透明传输方式 |
| 16 | summary-01.html | map5 | 功能与组帧——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 17 | chapter-cover-02.html | divider | 差错控制 | 用思维导图复盘本章核心结论、公式与易错点 |
| 18 | chapter-02.html | map4 | 差错控制：本章思维导图 | 先区分检错与纠错两条路线 |
| 19 | error-sources.html | terms2 | 差错控制——差错来源 | 对比热噪声与冲击噪声及对应对策 |
| 20 | error-types.html | terms3 | 差错控制——差错类型 | 区分位错与帧丢失、重复、失序 |
| 21 | redundancy.html | term | 差错控制——冗余编码 | 解释冗余位作用，区分链路层编码与物理层编码 |
| 22 | encoding-overview.html | terms3 | 差错控制——三种常用编码 | 说出奇偶校验、CRC、海明码的定位 |
| 23 | parity.html | term | 奇偶校验码——校验位与检错 | 对 1011010 写出奇、偶校验位并解释偶数位错漏检 |
| 24 | crc-term.html | term | 循环冗余码——CRC 校验原理 | 复述补 0、模 2 除、余数作 FCS 的流程 |
| 25 | crc-figure.html | figure | 差错检测——CRC 模 2 除法 | 沿 `art/crc.svg` 逐步核对 7 次异或与余数 0100 |
| 26 | crc-example.html | example | 差错检测——CRC 码字计算 | 独立做 10010111001 ÷ 11001，核对 15 位码字 |
| 27 | crc-practice.html | practice | 差错检测——CRC 随堂练习 | 完成 1101011011 的 FCS 与接收端校验 |
| 28 | encoding-compare.html | table3-4r | 差错控制——三种编码对比 | 对照冗余位、检错纠错能力与典型应用 |
| 29 | summary-02.html | map5 | 差错控制——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 30 | chapter-cover-03.html | divider | 纠错编码 | 用思维导图复盘本章核心结论、公式与易错点 |
| 31 | chapter-03.html | map4 | 纠错编码：本章思维导图 | 先梳理海明码四步 |
| 32 | hamming-flow.html | flow | 海明码——编码与纠错流程 | 复述定 r、排位、分组求值、校验定位 |
| 33 | hamming-formula.html | formula3 | 海明码——海明不等式 | 解释为什么需要 m+r+1 种状态 |
| 34 | hamming-encode.html | example | 海明码——信息位 1100 的编码 | 自己排 1～7 号位并求 x4、x2、x1 |
| 35 | hamming-decode.html | example | 海明码——接收端检错纠错 | 对 1110001 求三组校验结果并纠正第 5 位 |
| 36 | hamming-distance.html | term | 海明距离——码距与纠错能力 | 区分检 e 位错与纠 t 位错的下界 |
| 37 | summary-03.html | map5 | 纠错编码——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 38 | chapter-cover-04.html | divider | 流量控制 | 用思维导图复盘本章核心结论、公式与易错点 |
| 39 | chapter-04.html | map4 | 流量控制：本章思维导图 | 区分流量控制与可靠传输 |
| 40 | flow-control.html | terms3 | 流量控制——流量控制与可靠传输 | 说清链路层点对点与传输层端到端的差别 |
| 41 | stop-wait-flow.html | flow | 停止-等待协议——工作流程 | 口述发一帧等一确认与超时重传 |
| 42 | stop-wait-errors.html | table3-4r | 停止-等待协议——三种差错情形 | 分别说明数据帧丢失、ACK 丢失、ACK 迟到时双方动作 |
| 43 | stop-wait-formula.html | formula | 停止-等待协议——信道利用率 | 写出 U 的表达式并解释各项 |
| 44 | stop-wait-example.html | example | 停止-等待协议——最短帧长计算 | 由 U = 80% 反解 T_D 并换算帧长 |
| 45 | summary-04.html | map5 | 流量控制——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 46 | chapter-cover-05.html | divider | 滑动窗口协议 | 用思维导图复盘本章核心结论、公式与易错点 |
| 47 | chapter-05.html | map6 | 滑动窗口协议：本章思维导图 | 沿六分支说出 GBN 与 SR 的差别 |
| 48 | sliding-window.html | term | 滑动窗口——发送窗口与接收窗口 | 用 (W_T, W_R) 区分三种协议 |
| 49 | window-protocols.html | table3 | 滑动窗口协议——三种协议概览 | 对照窗口、重传内容与复杂度 |
| 50 | gbn-sender.html | terms3 | GBN 协议——发送方的三种事件 | 说明上层调用、累计确认与超时重传 |
| 51 | gbn-receiver.html | term | GBN 协议——接收方的按序接收 | 解释失序丢弃与重复 ACK |
| 52 | gbn-window.html | formula3 | GBN 协议——发送窗口上限 | 用序号混淆解释 2^n − 1 |
| 53 | gbn-example.html | example | GBN 协议——超时重传帧数 | 由 ACK 3 的累积含义判断重传 4～7 |
| 54 | sr-sender.html | terms3 | SR 协议——发送方的三种事件 | 说明逐帧确认与单帧计时 |
| 55 | sr-receiver.html | term | SR 协议——接收方的缓存与交付 | 解释失序先缓存、齐了再交付 |
| 56 | sr-window.html | formula3 | SR 协议——滑动窗口上限 | 用新旧序号混淆解释 2^(n−1) |
| 57 | sr-example.html | example | SR 协议——超时重传帧数 | 判断只重传 0、2 两帧 |
| 58 | window-compare.html | table3-4r | 滑动窗口协议——三种协议对比 | 从四维度比较停止-等待、GBN 与 SR |
| 59 | gbn-throughput-example.html | example | GBN 协议——平均数据率计算 | 先算 T_D 与窗口发送时间，再与 RTT 比较 |
| 60 | window-figure.html | figure | 滑动窗口——GBN 与 SR 重传对比 | 沿 `art/datalink-window.svg` 对比 2 号帧丢失后的处理 |
| 61 | summary-05.html | map6 | 滑动窗口协议——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 62 | chapter-cover-06.html | divider | 信道划分与轮询 | 用思维导图复盘本章核心结论、公式与易错点 |
| 63 | chapter-06.html | map5 | 信道划分与轮询：本章思维导图 | 区分静态划分与受控接入 |
| 64 | mac-overview.html | terms3 | 介质访问控制——三种基本类型 | 说出信道划分、随机访问、轮询访问的冲突特点 |
| 65 | channel-division.html | table4-4r | 信道划分——频分、时分、波分与码分 | 从划分依据、各路关系、特点与例子比较 |
| 66 | multiplex-figure.html | figure4 | 信道划分——四种信道复用方式 | 沿 `art/multiplex.svg` 指认四种复用 |
| 67 | statistical-tdm.html | term | 时分复用——统计时分复用 | 解释按需分配时隙与地址标记 |
| 68 | cdma-term.html | term | 码分多址——码片序列与正交性 | 说明发 1 用原码、发 0 用反码与规格化内积 |
| 69 | cdma-example.html | example | 码分多址——码片序列解码计算 | 先算叠加信号，再求四个内积分辨发送数据 |
| 70 | polling.html | terms2 | 轮询访问——轮询协议与令牌传递 | 对比主站轮询与令牌环传递 |
| 71 | mac-compare.html | table3-4r | 介质访问控制——三类方式对比 | 按轻、重负载比较三类介质访问控制 |
| 72 | summary-06.html | map5 | 信道划分与轮询——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 73 | chapter-cover-07.html | divider | 随机访问 | 用思维导图复盘本章核心结论、公式与易错点 |
| 74 | chapter-07.html | map5 | 随机访问：本章思维导图 | 按 ALOHA→CSMA→CD/CA 梳理演进 |
| 75 | aloha.html | table | ALOHA——纯方式与时隙方式 | 对比发送时机与最大吞吐量 18.4%、36.8% |
| 76 | csma.html | terms3 | CSMA 协议——三种坚持策略 | 对比 1-坚持、非坚持、p-坚持 |
| 77 | csmacd-figure.html | figure4 | 随机访问——CSMA/CD 工作过程 | 沿 `art/csmacd.svg` 复述先听后发、边发边听、冲突停发、随机重发 |
| 78 | csmacd-contention.html | term | CSMA/CD——争用期与冲突检测 | 解释 2τ 与最小帧长的关系 |
| 79 | min-frame.html | formula | CSMA/CD——最小帧长 | 记忆 L_min = R·2τ 与最大跨距公式 |
| 80 | min-frame-example.html | example | CSMA/CD——最小帧长计算 | 完成 1 km、1 Gbit/s 的 τ、2τ 与最短帧长计算 |
| 81 | backoff.html | flow | CSMA/CD——截断二进制指数退避 | 按第 k 次重传确定退避上限，记住 16 次丢弃 |
| 82 | csmaca-term.html | term | CSMA/CA——无线局域网冲突避免 | 说出预约、ACK 确认、退避三种机制 |
| 83 | csmaca-flow.html | flow | CSMA/CA——发送与确认流程 | 复述监听、RTS/CTS、发送数据、等 ACK |
| 84 | csmaca-figure.html | figure | CSMA/CA——隐藏站与信道预约 | 沿 `art/datalink-csmaca.svg` 解释隐藏站及 RTS/CTS 如何避开冲突 |
| 85 | cd-ca-compare.html | table-4r | 随机访问——两类 CSMA 协议对比 | 从适用网络、检测方式、冲突处理、确认机制比较 |
| 86 | random-compare.html | table4 | 随机访问——四种协议对比 | 对照 ALOHA、CSMA、CSMA/CD、CSMA/CA |
| 87 | summary-07.html | map6 | 随机访问——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 88 | chapter-cover-08.html | divider | 局域网 | 用思维导图复盘本章核心结论、公式与易错点 |
| 89 | chapter-08.html | map6 | 局域网：本章思维导图 | 沿六分支梳理局域网知识 |
| 90 | lan-concept.html | terms5 | 局域网——基本特点 | 说出决定局域网特性的三要素与常见类型 |
| 91 | lan-topology.html | table4 | 局域网拓扑——星型、总线型、环形与树型 | 对比四种拓扑的结构、优缺点 |
| 92 | llc-mac.html | table | 局域网协议——LLC 与 MAC 子层 | 区分两个子层的职责与介质关系 |
| 93 | ethernet-overview.html | term | 以太网——基本概念与无连接服务 | 解释“无连接、不可靠、出错丢弃” |
| 94 | ethernet-tenbase.html | term | 以太网——10BASE-T 与逻辑拓扑 | 说明星型物理拓扑、逻辑总线与 100 m 限制 |
| 95 | mac-address.html | term | MAC 地址——48 位物理地址 | 说出 OUI 与扩展标识符，识别全 1 广播地址 |
| 96 | ethernet-frame.html | figure | 以太网帧——MAC 帧结构 | 沿 `art/ethernet-frame.svg` 指认首部 14 B、数据 46～1500 B、FCS 4 B 与帧长范围 |
| 97 | ethernet-frame-example.html | example | 以太网帧——填充字段计算 | 计算 40 B 数据报的填充 6 B 与 64 B 帧长 |
| 98 | high-speed-ethernet.html | table3 | 高速以太网——三类速率标准 | 对比 100 M、1 G、10 G 以太网的介质、双工与 CSMA/CD |
| 99 | wlan-basic.html | terms5 | 无线局域网——基本服务集与接入点 | 说出 BSS、AP、SSID、ESS 与自组织网络 |
| 100 | wlan-frame.html | table4 | 无线局域网——MAC 帧地址字段 | 按 IBSS、到 AP、从 AP、WDS 判断地址 1～4 |
| 101 | vlan.html | term | 虚拟局域网——VLAN 与广播域 | 解释 VLAN 隔离广播域及 Access/Trunk 端口 |
| 102 | vlan-tag.html | figure | 虚拟局域网——802.1Q 帧标签 | 沿 `art/datalink-vlan.svg` 指认 4 B 标签字段与 1522 B 上限 |
| 103 | summary-08.html | map6 | 局域网——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 104 | chapter-cover-09.html | divider | 广域网 | 用思维导图复盘本章核心结论、公式与易错点 |
| 105 | chapter-09.html | map5 | 广域网：本章思维导图 | 区分广域网概念、PPP 与 HDLC |
| 106 | wan-concept.html | term | 广域网——基本概念与特点 | 说出广域网覆盖范围与分组交换通信子网 |
| 107 | ppp-requirements.html | terms5 | PPP 协议——主要特点 | 说出 PPP 不提供的功能与它支持的链路类型 |
| 108 | ppp-parts.html | terms3 | PPP 协议——三个组成部分 | 区分封装方法、LCP、NCP |
| 109 | ppp-states.html | steps6 | PPP 协议——工作阶段 | 按六阶段复述 LCP 与 NCP 各做什么 |
| 110 | ppp-frame.html | figure | PPP 协议——帧格式与透明传输 | 沿 `art/datalink-ppp-frame.svg` 指认首部 5 B、协议字段与字节填充规则 |
| 111 | hdlc-basics.html | term | HDLC 协议——基本特点 | 说明面向比特、0 比特填充、CRC 与全双工 |
| 112 | hdlc-stations.html | terms3 | HDLC 协议——站类型与操作方式 | 说出主站、从站、复合站与 NRM、ABM、ARM |
| 113 | hdlc-frame.html | figure | HDLC 协议——帧格式与帧类型 | 沿 `art/datalink-hdlc-frame.svg` 指认透明传输区间、FCS 检验区间与 I/S/U 帧 |
| 114 | ppp-vs-hdlc.html | table-4r | 广域网协议——PPP 与 HDLC 对比 | 从面向、协议字段、序号确认、可靠性比较 |
| 115 | summary-09.html | map5 | 广域网——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 116 | chapter-cover-10.html | divider | 数据链路层设备 | 用思维导图复盘本章核心结论、公式与易错点 |
| 117 | chapter-10.html | map5 | 数据链路层设备：本章思维导图 | 区分集线器、网桥、交换机与路由器 |
| 118 | hub-bridge.html | table | 链路层设备——集线器与网桥 | 对比工作层次、转发依据与冲突域 |
| 119 | bridge-function.html | term | 网桥——转发与过滤 | 解释同网段丢弃、异网段转发 |
| 120 | bridge-types.html | table | 网桥——透明网桥与源路由网桥 | 对比转发表来源与选路方式 |
| 121 | switch-figure.html | figure | 以太网交换机——自学习与转发 | 沿 `art/switch.svg` 复述学源 MAC、查目的 MAC、泛洪与过滤 |
| 122 | switch-modes.html | table | 以太网交换机——两种交换方式 | 对比直通式与存储转发式的时延、可靠性与速率匹配 |
| 123 | collision-broadcast.html | table3-4r | 链路层设备——冲突域与广播域 | 对照集线器、交换机、路由器的冲突域与广播域 |
| 124 | collision-example.html | example | 链路层设备——冲突域与广播域计数 | 先数冲突域再数广播域，并做“换用交换机”变式 |
| 125 | summary-10.html | map5 | 数据链路层设备——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 126 | end.html | end | 数据链路层综合自测 | 独立完成零比特填充、海明编码、最短帧长三题并验算 |

## 材料来源

- 考纲框架：[2027 年全国硕士研究生招生考试计算机学科专业基础考试大纲](http://www.jsxinwendao.com/uploadfile/20261111101814816008.pdf)（数据链路层：功能、组帧、差错控制、流量控制与可靠传输机制、介质访问控制、局域网、广域网、数据链路层设备）；同时对照 [2026 年 408 大纲](https://kaoyan.xdf.cn/202511/15003718.html)。
- 知识主线、术语与题型：附件《王道计算机网络》数据链路层讲义（`CN_2_数据链路层.pdf`，84 页），覆盖组帧、差错控制、流量控制、介质访问控制、局域网、广域网与设备。题目的数值与选项为按讲义方法自拟的教学示例，不冒充真题。
- 补充的 408 考纲知识点：IEEE 802.11 MAC 帧地址字段（To DS / From DS 四种情形与地址 1～4）、IEEE 802.1Q VLAN 标签（TPID 0x8100、TCI 三字段、VID 1～4094、最大帧长 1522 B），分别依据 IEEE 802.11 标准与 IEEE 802.1Q 标准。
- PPP 帧格式、协议字段取值与异步字节填充规则：[RFC 1661](https://www.rfc-editor.org/rfc/rfc1661)、[RFC 1662](https://www.rfc-editor.org/rfc/rfc1662)。
- HDLC 帧格式、FCS 检验区间与站/操作方式：ISO/IEC 13239 及王道讲义广域网章节的 HDLC 小节。
- 实拍照片来源见 [photos.md](photos.md)；自绘 SVG 图示依据见 [diagrams.md](diagrams.md)。
- 生活化比喻、通俗解释与记忆口诀为教学示例，不代表正式定义。

## 假设与口径

- 传播速率未明确时按题目给定值计算；例题中取 `2×10^5 km/s`（即 `2×10^8 m/s`），与 408 常用口径一致。不计处理时延、排队时延与确认帧发送时延（另有说明除外）。
- 以太网 MAC 帧长 64～1518 B **不含** 8 B 前导码与帧开始定界符（7 B 前同步码 + 1 B SFD 由物理层插入）；数据字段 46～1500 B，IP 数据报超过 1500 B 由 IP 层分片。
- 10 Mbit/s 与 100 Mbit/s 半双工以太网使用 CSMA/CD，全双工不使用；吉比特以太网半双工仍可用 CSMA/CD，10 吉比特以太网只支持全双工；第 79 页中“每段双绞线最长 100 m”仅指 10BASE-T。
- 停止-等待、GBN 与 SR 的 ACK 口径：停止-等待与 GBN 为累积确认（ACK n 表示 n 号及以前都已正确收到，GBN 接收窗口为 1）；SR 为逐帧确认并允许缓存失序帧。GBN 与 SR 的窗口上限按 n 位序号、窗口不重叠的经典结论给出（GBN ≤ 2^n − 1，SR ≤ 2^(n−1)）。
- GBN 吞吐例题按“100 帧窗口发完所需时间小于 RTT，故每轮需等确认”的简化周期 `RTT + T_D` 计算，结果约 79.94 Mbit/s（约 80 Mbit/s）。
- 海明码按偶校验、校验位放在 1、2、4 号位置、数据位按高位在前依次填入 7、6、5、3 号位置；海明不等式为 `2^r ≥ m + r + 1`（能纠正 1 位错所需校验位）。
- CRC 采用模 2 除法（异或，不进位不借位）；余数位数等于生成多项式最高次 r，不足 r 位时高位补 0；接收端以余数是否为 0 判断是否出错。
- CDMA 例题用 4 位正交码（码长 4），发送比特 1 用码片序列本身、0 用反码；多个站同时发送线性叠加，接收端用对应码片做规格化内积（除以码长）。
- PPP 信息字段长度按默认 MRU 1500 B 表述；FCS 为 2 B；协议字段 0x0021 为 IP、0xC021 为 LCP、0x8021 为 NCP。HDLC 的 FCS 按 16 bit 表述（实际标准也允许 32 bit）；控制字段首位 0 为 I 帧、10 为 S 帧、11 为 U 帧。
- 802.1Q 标签 4 B：TPID 16 bit（0x8100）+ PRI 3 bit + CFI（现称 DEI）1 bit + VID 12 bit；VID 有效值 1～4094；带标签帧最大长度为 1518 + 4 = 1522 B，FCS 需重新计算。
- 408 考纲正文未单列 HDLC、网桥与令牌环网，但王道讲义与旧版大纲包含；本稿作为扩展保留（第 94～96 页 HDLC、第 100～101 页网桥），不喧宾夺主。
- 局域网“速率高”举例 10 Mbit/s～10 Gbit/s 沿用讲义口径，不覆盖 40/100 Gbit/s 等更新速率。

## 例题与练习答案

- 第 12 页（零比特填充）：`110111111011111010` → 填充后 `11011111010111110010`（20 位）；加首尾 `01111110` 共 36 位。反查：接收端每 5 个连续 1 删去紧跟的 0，可还原原串。
- 第 13 页（字符填充）：`41 53 01 48 04 45 1B 70` → `41 53 1B 01 48 1B 04 45 1B 1B 70`。
- 第 23 页（CRC 码字）：`10010111001` 补 4 个 0 除以 `11001`，余数 `0100`，码字 `100101110010100`（15 位）；接收端同除数余数为 0 判无错。
- 第 24 页（CRC 练习）：`1101011011` 除以 `10011`（G(x) = x⁴ + x + 1），余数 `1110`，码字 `11010110111110`；收到 `11010110111100` 余数 `0110` ≠ 0，丢弃。
- 第 29 页（海明编码）：4 位信息 `1100`，r = 3，校验位在 1、2、4 号，数据位在 7、6、5、3 号，得 x4 = 0、x2 = 0、x1 = 1，海明码 `1100001`（位置 7～1）。
- 第 30 页（海明纠错）：收到 `1110001`，三组校验结果 `101₂ = 5`，第 5 位出错；取反得 `1100001`，原始数据 `1100`。
- 第 37 页（停止-等待最短帧长）：RTT = 60 ms，T_D = U/(1−U) × RTT = 4 × 60 = 240 ms，帧长 = 4 kbit/s × 0.24 s = 960 bit（120 B）；验算 240/(240+60) = 80%。
- 第 44 页（GBN 重传）：已发 0～7，收到 ACK 0、2、3；GBN 的 ACK 3 为累积确认，故 0～3 均已确认，重传 4、5、6、7 共 4 帧。
- 第 48 页（SR 重传）：已发 0～3，ACK 1 只确认 1 号；0、2 超时，只重传 0、2 共 2 帧。
- 第 50 页（GBN 平均数据率）：帧长 1000 B = 8000 bit，T_D = 8000 / 10⁸ = 80 μs；窗口 1000 帧需 80 ms 小于 RTT = 100 ms；周期 ≈ 100 ms + 0.08 ms，平均数据率 = 1000 × 8000 / 0.10008 ≈ 79.94 Mbit/s ≈ 80 Mbit/s。
- 第 58 页（CDMA）：A = (+1,+1,+1,+1)，B = (+1,−1,+1,−1)，C = (+1,+1,−1,−1)，D = (+1,−1,−1,+1)。A 发 1，B 发 0（−B），C 发 1，D 不发：S = A − B + C = (1, 3, −1, 1)。内积除以 4：A = 1、B = −1、C = 1、D = 0，即 A 发 1、B 发 0、C 发 1、D 未发送。
- 第 67 页（CSMA/CD 最小帧长）：d = 1 km，v = 2×10⁵ km/s → τ = 5 μs，2τ = 10 μs；R = 10⁹ bit/s → L_min = 10⁹ × 10⁻⁵ = 10⁴ bit = 1250 B。
- 第 82 页（以太网填充）：40 B 数据不足 46 B，填充 6 B；帧长 = 14 + 40 + 6 + 4 = 64 B；若数据 1500 B，帧长 1518 B。
- 第 105 页（冲突域与广播域）：两台集线器各形成 1 个冲突域，共 2 个冲突域；交换机不隔离广播域，共 1 个广播域。若把集线器换成交换机，8 台主机各成 1 个冲突域，共 8 个冲突域，广播域仍为 1 个。
- 第 106 页（综合自测）：(1) `1011111100` → `10111110100`（11 位）；(2) 信息 `1011` 的 7 位偶校验海明码为 `1010101`；(3) 1 km、100 Mbit/s、2×10⁵ km/s → τ = 5 μs，2τ = 10 μs，最短帧长 1000 bit = 125 B。

## 测试与验收记录

- `npm run check`：通过（“已按统一母版校验 4 份文稿，共 307 页 HTML”）。
- `npm test`：22 项 Playwright 测试全部通过，包括逐页画布比例、文字边界、KaTeX 公式、手写标注字体继承与文稿库搜索。
- `npm run build`：通过（`npm run check && vite build`，生成 `dist/` 与 PWA service worker）。
- 浏览器逐页检查（1440×960）：106 页均无文字越界、无图片缺失、无 `katex-error` 与原始公式定界符；`art/datalink-window.svg`、`art/datalink-csmaca.svg`、`art/datalink-vlan.svg`、`art/datalink-ppp-frame.svg`、`art/datalink-hdlc-frame.svg` 与 `art/framing.svg`、`art/crc.svg`、`art/csmacd.svg`、`art/multiplex.svg`、`art/ethernet-frame.svg`、`art/switch.svg` 均正常加载。
- 移动端横屏与竖屏：由 `tests/reader.spec.js` 的“手机横竖屏”用例覆盖（390×844 与 844×390）。

## 待核实与维护注意

- 第 87 页 802.1Q 标签的 1 位字段：IEEE 802.1Q-2011 起称 DEI（Drop Eligible Indicator），此前称 CFI（Canonical Format Indicator）；正文与图示同时标注“CFI（现 DEI）”，若教学对象使用的教材只写 CFI 或只写 DEI，可保留双名或按教材统一。
- 第 83 页高速以太网“10 吉比特以太网只支持全双工”与“100BASE-T 每段双绞线最长 100 m”均为 408 讲义口径；实际标准还有 1000BASE-T 的 100 m 限制、10GBASE-T 的 100 m 等，不作为考点展开。
- 第 84 页 SSID 长度“不超过 32 个字符”沿用讲义表述；IEEE 802.11 标准原文为 32 个八位组（octets），教学上通常等同处理。
- 第 50 页 GBN 平均数据率用 `RTT + T_D` 作为周期得到 79.94 Mbit/s；若按稳态连续发送模型（窗口发送时间不小于 RTT）计算，结果会趋近链路速率。考题若改数据，需同步核对窗口发送时间与 RTT 的大小关系。
- 修改任何页面时保留原文件名与目录 ID；新页面与替换先按 `docs/authoring.md` 的流程生成骨架；改例题答案后同步更新本文件对应条目，再重新运行 `npm run check && npm test && npm run build`；改动 SVG 后同步更新 `docs/sources/diagrams.md`。