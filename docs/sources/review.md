# 计网理论总复习（review，118 页）

正式文稿，分类 `计网`，目录 `content/review`。内容依据附件《计网理论总复习》（约 3920 行，覆盖概述与体系结构、物理层、数据链路层、网络层、传输层、应用层与解题速查）逐节重排：每章先给思维导图与生活类比图解，再按知识点自然点数选配版式，全稿用圈、框、下划线、着重号与色块标注重点，选自 17 道代表性例题，覆盖速查表的 12 类计算（时延与分组交换、奈氏与香农、CRC、CSMA/CD、子网与广播地址、路由聚合、最长前缀匹配、帧解析、TCP 序号与确认、TCP 窗口、RIP、DNS）。面向已学完一轮、准备期末的初学者，建议按 01～07 顺序通读；首尾两页可单独当自测。学完应能：口述五层各自解决的问题；独立完成上述 12 类计算；说出常用协议与端口。

## 页表

| # | 文件 | 母版 | 标题（正式学科名词性短语） | 证据与学习动作 |
| --- | --- | --- | --- | --- |
| 1 | cover.html | cover | 计网理论总复习 | 观察机柜跳线实拍，说出这一路数据要经过哪些设备 |
| 2 | journey.html | concept | 数据跨网络的传输过程 | 据手机聊天照片口述一条消息下行的五层接力 |
| 3 | map.html | map | 计算机网络知识结构总览 | 沿三分支定位六章内容与四类计算题 |
| 4 | chapter-cover-01.html | divider | 概述与体系结构 | 用思维导图复盘本章核心结论、公式与易错点 |
| 5 | divider-01.html | map4 | 概述与体系结构：本章思维导图 | 用思维导图复述本章重点：组成分类、交换性能、体系结构与 PDU |
| 6 | network-definition.html | terms3 | 网络的定义与组网必需设备 | 说出互连与自治的含义，指出组网必需的三类设备和网络打印机的例外 |
| 7 | network-parts.html | terms3 | 网络的组成：硬件、软件与协议 | 从硬件、软件与协议三要素说出网络的组成部分 |
| 8 | network-edge-core.html | table | 网络的组成：边缘部分与核心部分 | 区分边缘部分与核心部分的分工，并各配一个生活实例 |
| 9 | network-subnets.html | table | 网络的组成：资源子网与通信子网 | 区分资源子网与通信子网，说明“货”与“路”的分工 |
| 10 | network-coverage.html | table4 | 网络的分类：按覆盖范围 | 按覆盖范围比较 PAN、LAN、MAN、WAN，记住最基本的两种 |
| 11 | network-transmission.html | table | 网络的分类：按传输技术 | 按传输技术区分广播式网络与点对点网络，各举一例 |
| 12 | network-usage.html | table | 网络的分类：按使用者 | 按使用者区分公用网与专用网，判断校园网属于哪类 |
| 13 | network-topology.html | terms5 | 网络的分类：按拓扑结构 | 按拓扑结构辨认总线型、星型、环型、树型与网状网络 |
| 14 | switching.html | table3 | 交换方式——电路、报文与分组交换 | 用包车、整车、快递小包类比三种交换，记住虚电路例外 |
| 15 | pipeline.html | figure | 交换与性能——分组交换流水线 | 在流水线时序图上数 4 组 3 段的总时延（n + k − 1）T |
| 16 | pipeline-example.html | example | 交换与性能——分组交换流水线时延 | 先独立算 980000 B 文件的时延，再核对 80.16 ms |
| 17 | delay.html | formula | 性能指标——发送时延与传播时延 | 说出发送时延与传播时延各自受什么影响 |
| 18 | metrics.html | terms6 | 网络性能的六项指标 | 用六项指标区分“能力、实际、一个来回、管中比特” |
| 19 | osi.html | figure | 网络体系结构——OSI 与 TCP/IP | 把 OSI 七层折叠到 TCP/IP 四层 |
| 20 | osi-roles.html | figure | 体系结构——OSI 各层职责与数据单元 | 按职责与数据单元区分 OSI 七层，记住路由器覆盖下三层 |
| 21 | protocol-service.html | table | 体系结构——协议、服务与分层 | 用水平/垂直关系区分协议与服务，说出第 N 层如何用下层服务 |
| 22 | protocol-three.html | terms3 | 体系结构——协议的三要素 | 为语法、语义、时序各举一个协议例子 |
| 23 | pdu.html | terms5 | 体系结构——协议数据单元 | 按“报文段/用户数据报→分组→帧→比特”复述封装顺序 |
| 24 | summary-01.html | map5 | 概述与体系结构——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 25 | chapter-cover-02.html | divider | 物理层 | 用思维导图复盘本章核心结论、公式与易错点 |
| 26 | divider-02.html | map6 | 物理层：本章思维导图 | 用思维导图复述本章重点：通信基础、复用、媒体、接入、定理与通信方式 |
| 27 | datacom-basics.html | terms6 | 数据通信基础——基本术语 | 沿“源点→发送器→信道→接收器→终点”说出码元与比特率的关系 |
| 28 | multiplex.html | figure4 | 信道复用——频分、时分、波分与码分 | 在四联图中说出 FDM、TDM、WDM、CDMA 的区别 |
| 29 | media.html | table4-4r | 传输媒体：双绞线、同轴电缆、光纤与无线 | 从介质、速率、抗干扰与场景比较四种传输介质 |
| 30 | broadband.html | table4-4r | 宽带接入——四种接入方式 | 比较 xDSL、HFC、FTTH 与无线接入的介质与局限 |
| 31 | nyquist.html | formula | 数据率上限——奈氏准则 | 说出奈氏准则中 2W 与 log₂V 各管什么 |
| 32 | shannon.html | formula | 数据率上限——香农定理 | 用 10^(dB/10) 做 dB 与 S/N 的换算 |
| 33 | theorem-table.html | table | 数据率上限——奈氏与香农对比 | 判断何时取奈氏、何时取香农、为何取小 |
| 34 | both-example.html | example | 奈氏与香农——双重约束例题 | 独立完成 50 kHz、8 状态、20 dB 的双重约束题 |
| 35 | duplex.html | figure | 通信方式——单工、半双工与全双工 | 用广播、对讲机、共享以太网、电话区分三种通信方向 |
| 36 | summary-02.html | map6 | 物理层——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 37 | chapter-cover-03.html | divider | 数据链路层 | 用思维导图复盘本章核心结论、公式与易错点 |
| 38 | divider-03.html | map6 | 数据链路层：本章思维导图 | 用思维导图复述本章重点：封装成帧、检错、CSMA/CD、交换、帧与 PPP |
| 39 | dl-functions.html | terms5 | 数据链路层的五项功能 | 说出链路层的五项功能，区分链路与数据链路，理解以太网只检错不重传 |
| 40 | framing-methods.html | terms | 帧定界与透明传输——四种方法 | 比较字符计数、字符填充、零比特填充、违规编码四种成帧方法 |
| 41 | framing.html | figure | 封装成帧与零比特填充 | 在图上指出帧定界标志与插入的 0 |
| 42 | bit-stuffing-example.html | example | 封装成帧——零比特填充例题 | 独立写出 01111100111111010 的填充结果 |
| 43 | error-detect.html | terms3 | 差错检测——三种检错方法 | 比较奇偶校验、CRC 与校验和的检错能力 |
| 44 | crc.html | figure | 差错检测——CRC 模 2 除法 | 在图上跟一遍 7 步模 2 除法，指出余数 0100 |
| 45 | crc-example.html | example | 差错检测——CRC 码字计算 | 独立完成 CRC 码字计算并说明接收端如何判错 |
| 46 | csma-family.html | terms5 | 介质访问控制——CSMA 与令牌环 | 比较 ALOHA、CSMA、CSMA/CD、CSMA/CA 与令牌环，解释无线为何不用 CD |
| 47 | csmacd.html | figure4 | 介质访问控制——CSMA/CD 工作过程 | 复述 CSMA/CD 先听、边发边听、冲突停发、随机重发 |
| 48 | min-frame.html | formula | CSMA/CD——最小帧长 | 解释最短帧长为何等于 R × 2τ |
| 49 | min-frame-example.html | example | 最小帧长——1 km 总线例题 | 先算 τ = 5 μs 与 2τ，再核对 1250 B |
| 50 | switch.html | figure | 交换机与转发——自学习与转发 | 沿图说出交换机学习源 MAC、查表、泛洪的流程 |
| 51 | lan-devices.html | table3-4r | 局域网设备——集线器、交换机与路由器 | 按“看电、看 MAC、看 IP”记住三台设备，补充 VLAN 与 LLC/MAC |
| 52 | ethernet-frame.html | figure | 以太网帧的结构 | 在帧结构图上指认 14 B 首部、46～1500 B 数据与 FCS |
| 53 | frame-parse-example.html | example | 以太网帧与 IP 首部的逐层解析 | 用帧解析图定位 N 与 T 偏移，读出目的 MAC、目的 IP 与 UDP |
| 54 | ppp.html | terms5 | PPP 协议——五个特点 | 说出 PPP 的五项特点：点对点、面向字节、多协议、同步异步、不可靠 |
| 55 | ppp-states.html | steps6 | PPP 协议——六个工作阶段 | 按六阶段复述 PPP 建链、鉴别、配网络层与释放链路 |
| 56 | summary-03.html | map6 | 数据链路层——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 57 | chapter-cover-04.html | divider | 网络层 | 用思维导图复盘本章核心结论、公式与易错点 |
| 58 | divider-04.html | map4 | 网络层：本章思维导图 | 用思维导图复述本章重点：两种服务、IPv4 地址、转发聚合与路由协议 |
| 59 | datagram-vc.html | table | 网络层服务——数据报与虚电路 | 用寄平信与约专线类比数据报与虚电路服务 |
| 60 | ipv4-header.html | figure4 | IPv4——IP 数据报首部 | 在首部图上指认 TTL、协议、总长度、片偏移 |
| 61 | ipv4-class.html | table4 | IPv4 地址分类 | 看第一个字节判断 A/B/C/D/E 类与默认掩码 |
| 62 | special-ip.html | terms5 | 五种特殊 IP 地址 | 给五种特殊 IP 地址各配一个使用场景 |
| 63 | network-broadcast.html | terms2 | IPv4 地址——网络地址与直接广播地址 | 区分网络地址与直接广播地址，理解可用主机数为何减 2 |
| 64 | subnet-mask.html | figure | 子网划分——子网掩码与按位与 | 在图上跟着 72 AND 192 = 64 算一遍 |
| 65 | subnet-example.html | example | 子网划分——子网地址与广播地址 | 独立算出 202.168.12.72/26 的网段与主机数 |
| 66 | subnet-formula.html | formula | 子网划分——子网数与可用主机数 | 分清借位 n、剩余主机位 h 与减 2 的来历 |
| 67 | vlsm-example.html | example | 子网划分——按主机数规划子网 | 按 90、60、50 台从大到小分配 /25 与 /26 |
| 68 | vlsm-expand-example.html | example | 子网划分——扩容与调整 | 处理新增 4 台与增至 500 台的扩容，说明 NAT 方案 |
| 69 | aggregation.html | figure | 转发与聚合——路由聚合 | 把四个 /21 写成二进制找公共前缀 |
| 70 | aggregation-example.html | example | 路由聚合——八个 C 类最大聚合 | 注意 130 不能对齐 8，必须拆成 /23、/22、/23 |
| 71 | forward-steps.html | flow | 分组转发——路由器转发四步 | 复述最长前缀匹配的四步，说出默认路由的兜底 |
| 72 | lpm-example.html | example | 最长前缀匹配——下一跳选择 | 按块大小 64 划范围，识别 40.66 的陷阱 |
| 73 | helpers.html | terms | 网络层的辅助协议 | 说出 ICMP、ARP、NAT、DHCP 各自解决的问题 |
| 74 | icmp.html | terms | ICMP——差错报告与 TTL | 说出 ICMP 四类差错报告与源点抑制的现状，解释 TTL 与 traceroute |
| 75 | arp.html | figure | ARP——广播请求与单播应答 | 描述 ARP 广播请求、单播应答、写入缓存的过程 |
| 76 | routing-compare.html | table-4r | 路由协议——距离向量与链路状态 | 比较距离向量“告诉邻居”与链路状态“告诉全网” |
| 77 | rip-example.html | example | 路由协议——RIP 路由表更新 | 独立完成 A 表经 C 的更新，解释 F 为何不变 |
| 78 | ip-vs-mac.html | table | IP 地址与 MAC 地址 | 说明跨网段时目的 IP 不变、目的 MAC 逐跳更换 |
| 79 | summary-04.html | map6 | 网络层——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 80 | chapter-cover-05.html | divider | 传输层 | 用思维导图复盘本章核心结论、公式与易错点 |
| 81 | divider-05.html | map5 | 传输层：本章思维导图 | 用思维导图复述本章重点：UDP/TCP、连接管理、序号窗口、拥塞与可靠传输 |
| 82 | transport-functions.html | terms | 传输层的四项功能 | 说出传输层的四项功能，区分复用与分用，理解套接字 |
| 83 | udp-tcp.html | table | 传输层协议——UDP 与 TCP | 用明信片与挂号信类比 UDP 与 TCP |
| 84 | handshake.html | figure | TCP 连接管理——三次握手 | 在时序图上说出三次握手的标志位与状态 |
| 85 | teardown.html | figure4 | TCP 连接管理——四次挥手 | 在时序图上说出四次挥手的四次消息与 TIME-WAIT |
| 86 | ports.html | terms3 | 传输层——端口号分类与范围 | 记住三档端口范围并各举一例 |
| 87 | seq-example.html | example | 序号与窗口——TCP 序号与确认号 | 倒推三段序号，解释两个确认号都是 1000 |
| 88 | window.html | formula3 | 序号与窗口——发送窗口 | 说出 cwnd 与 rwnd 分别管什么、为何取小 |
| 89 | window-example.html | example | 序号与窗口——发送窗口剩余量计算 | 计算新窗口 2000 B 后扣掉在途的 1000 B |
| 90 | utilization.html | formula | 序号与窗口——信道利用率与时延带宽积 | 说出信道利用率公式，解释窗口为何至少等于时延带宽积 |
| 91 | cwnd-curve.html | figure | TCP 拥塞控制——慢开始与拥塞避免 | 沿曲线复述慢开始、拥塞避免与超时重置 |
| 92 | cwnd-example.html | example | TCP 拥塞控制——超时后的拥塞窗口 | 独立写出 12 轮 cwnd 并核对 ssthresh = 5 |
| 93 | cwnd-seq-example.html | example | TCP 拥塞控制——拥塞窗口与发送序号 | 由 86 段算出 seq = 85000，区分 86000 |
| 94 | retransmit.html | terms5 | TCP 可靠传输——五个机制 | 对比累计确认、失序处理、超时重传、快重传与 SACK |
| 95 | fast-recovery.html | terms2 | TCP 拥塞控制——快重传与快恢复 | 区分快重传与快恢复，说明为何不必退回慢开始 |
| 96 | window-limits.html | terms3 | TCP 滑动窗口——三条边界 | 说出滑动窗口的三条边界，解释无序接收窗口为何不超过 2ⁿ⁻¹ |
| 97 | summary-05.html | map6 | 传输层——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 98 | chapter-cover-06.html | divider | 应用层 | 用思维导图复盘本章核心结论、公式与易错点 |
| 99 | divider-06.html | map6 | 应用层：本章思维导图 | 用思维导图复述本章重点：应用模型、DNS、邮件、FTP、WWW 与常用端口 |
| 100 | app-models.html | table3 | 网络应用模型——C/S、B/S、P2P | 比较 C/S、B/S 与 P2P 的特点与适用场景 |
| 101 | dns.html | figure | DNS——递归查询与迭代查询 | 在图上区分递归查询与迭代查询的发起方 |
| 102 | dns-servers.html | terms | DNS——四类域名服务器 | 说出本地、根、顶级、权限四类域名服务器的分工 |
| 103 | mail-system.html | terms | 电子邮件——系统组件与报文格式 | 说出邮件系统的 UA、服务器、信封/首部/主体与 MIME |
| 104 | mail-protocols.html | table3 | 邮件协议——SMTP、POP3、IMAP | 按“推、拉”分清 SMTP、POP3、IMAP |
| 105 | email.html | figure | 电子邮件——发送与接收过程 | 沿三段传输过程说出每段用的协议 |
| 106 | ftp.html | table | FTP——控制连接与数据连接 | 比较 FTP 控制连接与数据连接的端口、存活时间与传输内容 |
| 107 | www.html | terms6 | WWW——六个核心术语 | 用 HTTP、HTML、超文本、超链接、URL 与 WWW 各造一句解释 |
| 108 | ports-card.html | terms6 | 应用层——常用端口号汇总 | 遮住解释，看端口说协议 |
| 109 | protocol-roles.html | terms6 | 协议归层——常考协议的层次与作用 | 按层说出 RARP、ICMP、IGMP、SMTP、POP3、PPP 的作用 |
| 110 | browser-example.html | example | 浏览器访问校园网主页的协议链 | 说出 HTTP 80 到 HTTPS 443 的跳转与背后的 DNS、ARP、TCP |
| 111 | summary-06.html | map6 | 应用层——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 112 | chapter-cover-07.html | divider | 解题方法与易错点 | 用思维导图复盘本章核心结论、公式与易错点 |
| 113 | divider-07.html | map | 解题方法与易错点：本章思维导图 | 用思维导图复述本章重点：四类计算题与两页易错点清单 |
| 114 | calc-map.html | map4 | 计算题主线——四类计算题解题要点 | 把四类计算题各配一条主线公式 |
| 115 | pitfalls-1.html | terms6 | 易错点（一）——时延、定理与链路 | 逐条自查时延、定理、CRC、CSMA/CD、子网、聚合易错点 |
| 116 | pitfalls-2.html | terms6 | 易错点（二）——路由、TCP 与应用 | 逐条自查最长前缀、帧解析、确认号、窗口、RIP、DNS 易错点 |
| 117 | summary-07.html | map5 | 解题方法与易错点——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 118 | end.html | end | 考前自测三题 | 独立完成三题并对照答案与单位说明 |

## 材料来源

- 内容蓝本：附件《计网理论总复习》（`D:\01-项目\YoungBlog\youngblog\blogs\三上\计网\总复习\计网理论总复习.md`），六章标题与速查表一一对应本稿 01～07 章。
- 知识口径：按附件逐节对照复算；公式、例题数值均用另一种方法核对，页内不写出处标注。
- 图示：19 张本地 SVG（含 `art/osi-roles.svg` 图层职责表），清单与绘制依据见 `docs/sources/diagrams.md`。
- 圈点勾画：正文用 `==色块==`、`__波浪下划线__`、`((手绘圈))`、`[[方框]]`、`**着重号**` 由 `src/data.js` 统一渲染；每页 2～4 处，只标结论、易错点与对应关系，不替代知识结构。
- 实拍照片：2 张 Pexels 图 `art/rack.jpg`、`art/smartphone.jpg`，摄影者与原图链接见 `docs/sources/photos.md`。
- 生活例子（快递、包车、对讲机、教室发言、宿舍楼管、单车道桥、旧水管等）为帮助理解自行编写，不来自原笔记。

## 假设与口径

- 速率单位按数据通信惯例用十进制：1 kbit/s = 10³ bit/s、1 Mbit/s = 10⁶ bit/s、1 Gbit/s = 10⁹ bit/s；存储容量 1 B = 8 bit。
- 子网划分按 CIDR 现代规则：子网号可全 0 全 1，只有主机号全 0（网络地址）与全 1（广播地址）不可用，可用主机数 2ʰ − 2；题目另有约定时按题设。
- IPv4 分类中 A 类按可分配范围写 1.0.0.0～126.255.255.255（127/8 留作环回），E 类（1111 开头，240 起）保留未用，补在结论行。
- CRC 采用模 2 除法（逐位异或、不借位）口径，余数固定 r 位、不足时前面（高位）补 0；以太网检出错误只丢帧不重传。
- TCP 拥塞控制按教材常用口径讲慢开始、拥塞避免、超时重传、快重传与快恢复；重传页补充累计确认、失序处理与 SACK，窗口上限 2ⁿ⁻¹ 指无序接收时。
- 为控制篇幅，速查表 12 类题型各配 1 道例题或图解，附件中同题型的重复年份题不再逐一展开。

## 例题与练习答案

| 页 | 例题 | 答案与核对 |
| --- | --- | --- |
| 15 | 交换与性能——分组交换流水线时延 | 净荷 980 B、1000 组、T = 80 μs，1002 × 80 μs = 80.16 ms |
| 31 | 奈氏与香农——双重约束例题 | 奈氏 300 kbit/s，香农约 332.9 kbit/s，取较小值 300 kbit/s |
| 37 | 封装成帧——零比特填充例题 | 0111110001111101010（两处 5 连 1 后各插一个 0） |
| 40 | 差错检测——CRC 码字计算 | 除数 11001、余数 0100，码字 100101110010100；接收端余数 0 判无错 |
| 44 | 最小帧长——1 km 总线例题 | τ = 5 μs，2τ = 10 μs，Lmin = 10000 bit = 1250 B |
| 48 | 以太网帧与 IP 首部的逐层解析 | N 在偏移 14，T 在偏移 34；目的 MAC 00 D0 D0 72 A4 B4（ARP 得到）；目的 IP 219.141.136.10，协议 0x11 → UDP（目的端口 53 DNS） |
| 58 | 子网划分——子网地址与广播地址 | 网络 202.168.12.64，广播 202.168.12.127，可用 .65～.126 共 62 台 |
| 60 | 子网划分——按主机数规划子网 | 192.77.32.0/25、192.77.32.128/26、192.77.32.192/26 |
| 61 | 子网划分——扩容与调整 | (1) 192.77.32.0/25、192.77.32.128/25、192.77.33.0/26；(2) 申请新公网地址块，或私有地址 + NAT，并升级局域网交换设备 |
| 63 | 路由聚合——八个 C 类最大聚合 | 211.98.130.0/23、211.98.132.0/22、211.98.136.0/23 |
| 65 | 最长前缀匹配——下一跳选择 | 接口 1、接口 2、R2、R4、R3 |
| 70 | 路由协议——RIP 路由表更新 | 仅 B 改为 2 经 C、E 改为 4 经 C；A、C、D、F 不变；去 B 交 C，去 F 仍交 D |
| 78 | 序号与窗口——TCP 序号与确认号 | 第一段 seq 600、第二段 1000；两个确认号均为 1000 |
| 80 | 序号与窗口——发送窗口剩余量计算 | 窗口 2000 B，在途 1000 B，还可发 1000 B |
| 83 | TCP 拥塞控制——超时后的拥塞窗口 | 1、2、4、8、9、10、1、2、4、5、6、7（超时后 ssthresh = 5） |
| 84 | TCP 拥塞控制——拥塞窗口与发送序号 | 15 轮共发 86 段；第 15 轮最后一段 seq = 85000，第 16 轮第一段 seq = 86000 |
| 99 | 浏览器访问校园网主页的协议链 | 先 HTTP 80，后 HTTPS 443；另用 DNS（UDP 53）、ARP、IP、TCP，可能还有 ICMP 与 DHCP |
| 104 | 考前自测三题 | 0.8 ms；202.168.12.128 与 202.168.12.191；1000 B |

## 待核实与维护注意

- 原笔记（21-2014）第 (2) 问给出的接收串 110110101001101 除以 10110 余数按模 2 除法复算为 1011 而非 0000，疑似原笔记笔误；本稿 CRC 页只采用经复算无误的 21-2013 例题，不引用该小问。
- 文稿正文含“香农”，与 focus 文稿同时命中搜索词，`tests/library.spec.js` 的搜索用例已改用 focus 独有关键词“曼彻斯特”。
- 修改本稿页面请改 `.local/gen-review.mjs` 后重新生成，不要直接手改 `content/review/*.html`；插图片或图示变动时同步 `docs/sources/photos.md`、`docs/sources/diagrams.md`。
- 图示中的事件标注（CSMA/CD 的 2τ、拥塞曲线的 12 轮数值、子网掩码逐位与结果、CRC 的 7 步异或、帧解析偏移）与正文例题一一对应，改例题数值时须同步改 `.local/make-review-diagrams.mjs` 并重新生成 SVG。
- 公式页 59 的“子网数与可用主机数”用 `aligned` 排两行，若改公式注意公式框宽度，别写成一行。
- 易错点按速查表 12 行拆成 102、103 两页各 6 张卡，避免把 RIP、默认路由、端口等无关条目硬挤在一张卡里。
- 尚未发布：仓库规范要求授权后才提交推送，本稿目前只在工作区。
