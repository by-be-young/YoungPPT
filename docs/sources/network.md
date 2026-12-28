# 计算机网络网络层（network，143 页）

正式文稿，分类 `计网`，目录 ID `network`。内容依据 2027 年全国硕士研究生招生考试计算机学科专业基础考试大纲（408）计算机网络网络层部分，以附件《王道计算机网络》网络层讲义（`CN_3_网络层.pdf`，66 页）为主线重写，并按近年 408 考纲补齐 IP 组播、移动 IP、路由器结构与三层设备等内容。面向已学完数据链路层、知道帧、MAC 地址与 CSMA/CD 的初学者；建议按章节分 4～5 次学习。学完应能：说明网络层功能与 IP 数据报首部各字段及单位；完成 IPv4 分片、子网划分、CIDR 地址块与路由聚合、最长前缀匹配计算；解释 ARP、DHCP、ICMP 的作用与封装；比较 IPv6 与 IPv4 的首部、地址与过渡方式；说明 RIP、OSPF、BGP 的算法、报文与适用场景；解释 IP 组播映射、IGMP、移动 IP 与路由器转发流程。

## 页表

| # | 文件 | 母版 | 标题（20 字内学科名词性短语） | 该页要回答的问题／图示或证据／学习者动作 |
| --- | --- | --- | --- | --- |
| 1 | cover.html | cover | 计算机网络网络层 | 观察光纤实拍，明确“源主机到目的主机的分组交付”这一层目标 |
| 2 | concept.html | concept | 网络层——源主机到目的主机的分组交付 | 据机柜照片说出网络层与数据链路层的分工 |
| 3 | map.html | map6 | 网络层知识地图 | 沿六个分支复述全章知识框架 |
| 4 | chapter-cover-01.html | divider | 功能与数据报 | 用思维导图复盘本章核心结论、公式与易错点 |
| 5 | chapter-01.html | map4 | 功能与数据报：本章思维导图 | 先说出本章四个主题，再进入网络层功能 |
| 6 | network-functions.html | terms3 | 网络层功能——路由、互联与拥塞控制 | 为路由选择、异构网络互联、拥塞控制各举一例 |
| 7 | protocol-stack.html | figure | 网络层协议——TCP/IP 协议栈定位 | 沿 `art/network-stack.svg` 指出 IP 与 ARP、ICMP、IGMP 的位置及封装关系 |
| 8 | ipv4-header.html | figure | IPv4 首部——固定部分字段布局 | 沿 `art/ipv4-header.svg` 指认 20 B 固定首部的各字段与位宽 |
| 9 | ipv4-fields-a.html | terms6 | IPv4 首部字段——版本长度与分片标识 | 说出首部长度、总长度、标识、DF/MF 的含义与单位 |
| 10 | ipv4-fields-b.html | terms6 | IPv4 首部——片偏移、TTL与地址 | 解释片偏移单位、TTL 减 1、首部检验和只校验首部 |
| 11 | ipv4-units.html | term | IPv4 首部——长度与片偏移单位 | 区分 4 B、1 B、8 B 三种单位并完成换算 |
| 12 | fragmentation.html | figure4 | IP 数据报分片——MTU 与分片字段 | 沿 `art/network-fragmentation.svg` 指认分片后总长、MF 与片偏移 |
| 13 | fragmentation-example.html | example | IP 数据报分片——1420 B 例题 | 独立完成 3820 B 数据报分 3 片的计算并验算 |
| 14 | protocol-numbers.html | terms6 | IPv4 首部——协议字段常见取值 | 记住 ICMP 1、IGMP 2、TCP 6、UDP 17、IPv6 41、OSPF 89 |
| 15 | summary-01.html | map5 | 功能与数据报——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 16 | chapter-cover-02.html | divider | IPv4 地址 | 用思维导图复盘本章核心结论、公式与易错点 |
| 17 | chapter-02.html | map4 | IPv4 地址：本章思维导图 | 先梳理地址结构、分类、特殊地址与 NAT 四条线 |
| 18 | ipv4-address.html | term | IPv4 地址——网络号与主机号 | 说明 32 位地址、点分十进制与接口标识 |
| 19 | classful-address.html | table3-4r | 分类 IPv4 地址——A、B、C 三类 | 对照前缀、首字节范围、网络号位数与主机数 |
| 20 | classful-de.html | terms2 | 分类 IPv4 地址——D 类与 E 类 | 区分 D 类组播地址与 E 类保留地址 |
| 21 | special-addresses.html | terms6 | 特殊 IPv4 地址——六种用途与限制 | 逐项判断 0.0.0.0、net.0、net.255、127.x 等能否作源或目的 |
| 22 | private-address.html | terms3 | 私有 IPv4 地址——三段地址范围 | 记住 10/8、172.16/12、192.168/16 三段并解释不能路由 |
| 23 | nat-figure.html | figure | 网络地址转换——私有地址到全球地址 | 沿 `art/network-nat.svg` 指认双向转换与转换表 |
| 24 | nat-example.html | example | 网络地址转换——NAT 转换表例题 | 写出两台内网主机的表项与出方向源地址端口 |
| 25 | nat-limit.html | term | 网络地址转换——NAT 的作用与局限 | 说明 NAT 节省地址的作用与破坏端到端透明性的局限 |
| 26 | summary-02.html | map5 | IPv4 地址——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 27 | chapter-cover-03.html | divider | 子网划分与 CIDR | 用思维导图复盘本章核心结论、公式与易错点 |
| 28 | chapter-03.html | map4 | 子网划分与 CIDR：本章思维导图 | 区分三级地址、掩码、CIDR、聚合与最长前缀匹配 |
| 29 | subnet-need.html | term | 子网划分——三级 IPv4 地址结构 | 说明子网号插入位置与子网划分的对外透明性 |
| 30 | subnet-mask.html | figure | 子网掩码——按位与求网络地址 | 沿 `art/subnet-mask.svg` 完成 202.168.12.72/26 的按位与 |
| 31 | subnet-example1.html | example | 子网掩码——同一 IP 配不同掩码 | 比较 141.14.72.24 配 /18 与 /19 掩码的结果 |
| 32 | subnet-broadcast.html | example | 子网广播——直接广播地址的求法 | 计算 180.80.77.55/22 的直接广播地址并选 D |
| 33 | subnet-count.html | formula3 | 子网划分——子网数与可用主机数 | 写出 2^k 与 2^n − 2 并解释各项 |
| 34 | subnet-forward.html | steps6 | 分组转发——使用子网时的转发步骤 | 按六步复述直接交付、掩码匹配、默认路由与丢弃 |
| 35 | cidr-term.html | term | 无分类编址 CIDR——网络前缀与地址块 | 解释 a.b.c.d/n 与连续地址组成的地址块 |
| 36 | cidr-block.html | example | CIDR 地址块——/20 地址块计算 | 求 128.14.35.7/20 的最小、最大地址与掩码 |
| 37 | cidr-practice.html | practice | CIDR 地址块——/27 主机位计算 | 独立求 192.199.170.82/27 的地址块、地址数与可用主机数 |
| 38 | route-aggregation.html | figure | 路由聚合——CIDR 构成超网 | 沿 `art/aggregation.svg` 找出共同前缀 011 与 /19 |
| 39 | aggregation-example.html | example | 路由聚合——四条 /21 路由的合并计算 | 完成 35.230.32～56.0/21 聚合为 /19 并选 C |
| 40 | longest-prefix.html | term | 最长前缀匹配——CIDR 路由选择规则 | 解释为什么前缀越长路由越具体 |
| 41 | longest-prefix-example.html | example | 最长前缀匹配——下一跳路由选择例题 | 对 132.19.237.5 逐项匹配并选 R2 |
| 42 | summary-03.html | map6 | 子网划分与 CIDR——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 43 | chapter-cover-04.html | divider | 地址解析与辅助协议 | 用思维导图复盘本章核心结论、公式与易错点 |
| 44 | chapter-04.html | map4 | 地址解析与辅助协议：本章思维导图 | 先区分 ARP、DHCP、ICMP 与协议层次 |
| 45 | arp-figure.html | figure | ARP 协议——广播请求与单播应答 | 沿 `art/arp.svg` 复述请求广播、应答单播、写入缓存 |
| 46 | arp-flow.html | flow | ARP 协议——地址解析的四个步骤 | 按查缓存、广播请求、单播应答、写缓存复述 |
| 47 | arp-cases.html | terms | ARP 协议——四种典型解析情形 | 判断本网或跨网时解析的是目的主机还是网关 MAC |
| 48 | arp-example.html | example | ARP 解析次数——跨 5 个路由器 | 按 6 段链路计算共 6 次 ARP 解析 |
| 49 | dhcp-term.html | term | DHCP 协议——动态配置 IP 地址 | 说出 DHCP 的层次、端口与可分配的配置参数 |
| 50 | dhcp-flow.html | flow | DHCP 协议——获取地址的四步交互 | 按 Discover→Offer→Request→ACK 复述交互 |
| 51 | icmp-figure.html | figure | ICMP 协议——报文格式与封装 | 沿 `art/network-icmp.svg` 指认 8 B 首部与 IP 封装 |
| 52 | icmp-errors.html | terms5 | ICMP 差错报告报文——五种类型 | 区分终点不可达、源点抑制、时间超过、参数问题、改变路由 |
| 53 | icmp-no-send.html | terms | ICMP 差错报告——不发送的四种情形 | 说出四类不发送 ICMP 差错报告的例外 |
| 54 | icmp-query.html | terms | ICMP 询问报文——四种查询类型 | 区分回送、时间戳、掩码地址、路由器询问和通告 |
| 55 | icmp-app.html | terms2 | ICMP 应用——PING 与路径跟踪 | 说明 PING 与 Traceroute 各使用哪种 ICMP 报文 |
| 56 | icmp-error-data.html | term | ICMP 差错报文——数据字段的内容 | 记住原 IP 首部 + 原数据前 8 B 并解释用途 |
| 57 | protocol-compare.html | table3 | 辅助协议——ARP、DHCP、ICMP | 对照所属层次、封装方式与主要作用 |
| 58 | summary-04.html | map6 | 地址解析与辅助协议——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 59 | chapter-cover-05.html | divider | IPv6 | 用思维导图复盘本章核心结论、公式与易错点 |
| 60 | chapter-05.html | map4 | IPv6：本章思维导图 | 先梳理由来、首部、地址与过渡四条线 |
| 61 | ipv6-need.html | terms2 | IPv6——IPv4 地址耗尽的应对 | 区分 CIDR、NAT 的缓解作用与 IPv6 的根本解决 |
| 62 | ipv6-features.html | terms6 | IPv6 主要特点——地址、首部与分片 | 说出 128 位地址、40 B 固定首部、只在源主机分片 |
| 63 | ipv6-header.html | figure4 | IPv6 首部——40 B 与八个字段 | 沿 `art/network-ipv6-header.svg` 指认八个字段及位宽 |
| 64 | ipv6-vs-ipv4.html | table-4r | IPv6 与 IPv4——首部与机制对比 | 从地址、首部、字段、配置四维比较两种协议 |
| 65 | ipv6-address.html | term | IPv6 地址——冒号十六进制与零压缩 | 说明 8 组 16 位写法、前导 0 省略与 :: 只用一次 |
| 66 | ipv6-address-example.html | example | IPv6 地址——零压缩与展开的写法 | 写出两个地址的最简形式并补齐 8 组验算 |
| 67 | ipv6-types.html | terms3 | IPv6 地址类型——单播、多播与任播 | 区分三种地址类型并指出没有广播地址 |
| 68 | ipv6-transition.html | terms2 | IPv6 过渡——双栈协议与隧道技术 | 说明双栈与隧道如何实现平滑过渡 |
| 69 | summary-05.html | map5 | IPv6——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 70 | chapter-cover-06.html | divider | 路由算法与层次路由 | 用思维导图复盘本章核心结论、公式与易错点 |
| 71 | chapter-06.html | map4 | 路由算法与层次路由：本章思维导图 | 区分路由目标、静态动态、DV/LS 与层次路由 |
| 72 | routing-goal.html | term | 路由选择——最佳路由与度量 | 解释“最佳”相对度量而言 |
| 73 | routing-static-dynamic.html | table | 路由算法——静态路由与动态路由 | 对比信息来源、更新速度与适用场景 |
| 74 | routing-dv-ls.html | table-4r | 路由算法——距离向量与链路状态 | 对比信息范围、交换内容、典型算法与协议 |
| 75 | as-concept.html | term | 自治系统——内部网关与外部网关 | 解释 AS、IGP、EGP 与 BGP-4 |
| 76 | hier-routing-figure.html | figure | 层次路由——自治系统与网关协议 | 沿 `art/network-as.svg` 指认 AS 内 IGP 与 AS 间 BGP |
| 77 | routing-table-basic.html | term | 路由表——表项字段与含义 | 说出目的网络、掩码、下一跳与接口，区分路由表与转发表 |
| 78 | summary-06.html | map5 | 路由算法与层次路由——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 79 | chapter-cover-07.html | divider | RIP 协议 | 用思维导图复盘本章核心结论、公式与易错点 |
| 80 | chapter-07.html | map4 | RIP 协议：本章思维导图 | 先梳理 RIP 定位、算法、更新、报文与慢收敛 |
| 81 | rip-basics.html | term | RIP 协议——距离向量路由选择协议 | 说出 RIP 是 IGP、距离向量、UDP 520 与应用层协议 |
| 82 | rip-distance.html | term | RIP 度量——跳数与不可达距离 | 解释直连网络距离 1、最大 15、16 表示不可达 |
| 83 | rip-questions.html | terms3 | RIP 协议——交换信息的三个问题 | 说出只和邻居换、换整张表、每 30 s 一次与 180 s 超时 |
| 84 | dv-algorithm.html | flow | 距离向量算法——RIP 路由表更新步骤 | 按修改、比较、替换、置 16 复述更新流程 |
| 85 | rip-update-example.html | example | RIP 路由更新——R6 与 R4 例题 | 完成 R6 收到 R4 报文后的路由表更新 |
| 86 | dv-vector-example.html | example | 距离向量算法——C 到各结点的最短路径 | 对 B、D、E 向量加延迟后逐分量取最小 |
| 87 | rip-packet.html | figure | RIP 报文——首部与路由项格式 | 沿 `art/network-rip-packet.svg` 指认 4 B 首部与 20 B 路由项 |
| 88 | rip-slow.html | figure | RIP 慢收敛——坏消息传得慢 | 沿 `art/network-rip-slow.svg` 复述距离从 2 循环升到 16 |
| 89 | rip-convergence.html | term | RIP 协议——慢收敛的抑制措施 | 说出水平分割、毒性逆转、触发更新与最大距离 15 |
| 90 | summary-07.html | map6 | RIP 协议——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 91 | chapter-cover-08.html | divider | OSPF 协议 | 用思维导图复盘本章核心结论、公式与易错点 |
| 92 | chapter-08.html | map4 | OSPF 协议：本章思维导图 | 先梳理 OSPF 特点、算法、分组、区域与角色 |
| 93 | ospf-basics.html | term | OSPF 协议——链路状态路由协议 | 解释 OSPF 的“开放”与 Dijkstra SPF 算法 |
| 94 | ospf-questions.html | terms3 | OSPF 协议——交换信息的三个问题 | 说出向全网洪泛、只发相邻链路状态、变化才发与 30 min |
| 95 | link-state-steps.html | steps6 | 链路状态算法——OSPF 的六个步骤 | 按 Hello、DD、LSR、LSU、LSAck、SPF 复述 |
| 96 | ospf-packet-types.html | terms5 | OSPF 协议——五种分组类型 | 区分 Hello、DD、LSR、LSU、LSAck 的职责 |
| 97 | ospf-encap.html | term | OSPF 协议——IP 数据报直接封装 | 记住 OSPF 直接用 IP、协议号 89 |
| 98 | ospf-area-figure.html | figure4 | OSPF 区域——主干区域与区域划分 | 沿 `art/network-ospf-area.svg` 指认主干区域、ABR、ASBR 与区域 |
| 99 | ospf-router-roles.html | terms | OSPF 路由器——四类角色划分 | 区分内部、主干、ABR、ASBR |
| 100 | ospf-other.html | terms3 | OSPF 协议——主要特点与适用场景 | 说出洪泛、SPF、区域划分与收敛快 |
| 101 | summary-08.html | map6 | OSPF 协议——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 102 | chapter-cover-09.html | divider | BGP 协议 | 用思维导图复盘本章核心结论、公式与易错点 |
| 103 | chapter-09.html | map4 | BGP 协议：本章思维导图 | 先梳理 BGP 定位、发言人、路径向量、报文与封装 |
| 104 | bgp-basics.html | term | BGP 协议——外部网关与路径向量 | 解释 BGP 是 EGP、交换路径向量、按策略选路 |
| 105 | bgp-questions.html | terms3 | BGP 协议——交换信息的三个问题 | 说出与邻站发言人换、换 AS 路径、变化时增量更新 |
| 106 | bgp-speaker-figure.html | figure | BGP 发言人——跨自治系统的路由交换 | 沿 `art/network-bgp.svg` 指认 IGP 与 BGP 会话、TCP 179 |
| 107 | bgp-path.html | term | BGP 路径向量——AS 路径的通告 | 解释通告时在路径前加自身 AS 号与防环作用 |
| 108 | bgp-encap.html | term | BGP 协议——TCP 连接与报文首部 | 记住 TCP 179 与 19 B 通用首部 |
| 109 | bgp-messages.html | terms | BGP 报文——四种报文类型 | 区分 OPEN、UPDATE、KEEPALIVE、NOTIFICATION |
| 110 | bgp-features.html | terms3 | BGP 协议——路径向量与策略特点 | 说明支持 CIDR、增量更新与策略路由 |
| 111 | summary-09.html | map5 | BGP 协议——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 112 | chapter-cover-10.html | divider | 路由协议比较 | 用思维导图复盘本章核心结论、公式与易错点 |
| 113 | chapter-10.html | map4 | 路由协议比较：本章思维导图 | 从定位、封装、度量与易错点比较三大协议 |
| 114 | routing-compare.html | table3-4r | 路由协议——RIP、OSPF 与 BGP | 从协议类型、算法度量、交换方式、封装四维比较 |
| 115 | routing-encap.html | terms3 | 路由协议——传输层封装方式对比 | 记住 RIP 用 UDP、OSPF 直接用 IP、BGP 用 TCP |
| 116 | routing-metric.html | table | 路由协议——度量与交换范围对比 | 对比 RIP 跳数与 OSPF 链路代价、交换范围与收敛 |
| 117 | routing-exam-points.html | term | 路由协议——常考判断与易错点 | 判断层次归属并记住 89、179、520 三个数字 |
| 118 | summary-10.html | map6 | 路由协议比较——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 119 | chapter-cover-11.html | divider | IP 组播 | 用思维导图复盘本章核心结论、公式与易错点 |
| 120 | chapter-11.html | map4 | IP 组播：本章思维导图 | 先梳理传输方式、地址映射、IGMP 与组播路由 |
| 121 | transmission-modes.html | table3 | IP 传输方式——单播、广播与组播 | 从发送对象、地址类型、复制位置比较三种方式 |
| 122 | multicast-concept.html | term | IP 组播——一对多的高效传输 | 解释源只发一份、分叉处复制与组播路由器作用 |
| 123 | multicast-address.html | term | IP 组播地址——D 类地址范围 | 记住 224.0.0.0～239.255.255.255 与只作目的地址 |
| 124 | multicast-mac.html | figure | 硬件组播——IP 组播到 MAC 映射 | 沿 `art/network-multicast-mac.svg` 指认 01-00-5E 与低 23 位映射 |
| 125 | igmp-role.html | term | IGMP 协议——本地组播成员管理 | 说明 IGMP 只对本地局域网有效、协议号 2 |
| 126 | igmp-stages.html | terms2 | IGMP 工作——加入与探询两个阶段 | 区分主机主动报告与路由器周期探询 |
| 127 | multicast-routing-tree.html | term | 组播路由——组播转发树的构造 | 解释以源为根的转发树与防环作用 |
| 128 | multicast-routing-methods.html | terms3 | 组播路由——三种常用路由选择方法 | 区分洪泛与剪枝、隧道技术、基于核心的发现 |
| 129 | igmp-vs-routing.html | table | 组播协议——IGMP 与组播路由协议 | 对比作用范围、主要任务与实现方式 |
| 130 | summary-11.html | map6 | IP 组播——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 131 | chapter-cover-12.html | divider | 移动 IP 与网络设备 | 用思维导图复盘本章核心结论、公式与易错点 |
| 132 | chapter-12.html | map4 | 移动 IP 与网络设备：本章思维导图 | 先梳理移动 IP 概念、通信与路由器结构 |
| 133 | mobile-concepts.html | terms5 | 移动 IP——五个基本概念 | 区分移动结点、归属代理、外部代理、永久地址、转交地址 |
| 134 | mobile-figure.html | figure | 移动 IP 通信——归属网络与外部网络 | 沿 `art/network-mobile-ip.svg` 指认归属网络、外部网络、隧道与注册 |
| 135 | mobile-flow.html | flow | 移动 IP 通信——获取转交地址到交付 | 按获取转交地址、注册、隧道转发、外部交付复述 |
| 136 | router-figure.html | figure4 | 路由器——组成部件与分组转发路径 | 沿 `art/network-router.svg` 指认处理机、路由表、转发表、端口与交换结构 |
| 137 | router-ports.html | terms3 | 路由器——输入端口、交换结构与输出端口 | 说明各部件职责与队列溢出丢包 |
| 138 | routing-vs-forwarding.html | table | 路由选择与分组转发——两个过程的区别 | 从依据、工作内容、实现方式区分控制与执行 |
| 139 | routing-table-term.html | terms2 | 路由表与转发表——表项与关系 | 比较两者表项并说明转发表由路由表派生 |
| 140 | layer-devices.html | table3-4r | 网络层设备——集线器、网桥与路由器 | 对照工作层次、冲突域、广播域与互联异构网段 |
| 141 | forwarding-practice.html | practice | 分组转发——直接交付与默认网关判断 | 判断 192.168.1.130/26 发往 .190 与 .200 的路径 |
| 142 | summary-12.html | map6 | 移动 IP 与网络设备——考点梳理 | 用思维导图复盘本章核心结论、公式与易错点 |
| 143 | end.html | end | 网络层综合自测 | 独立完成子网划分、分片、最长前缀匹配三题并验算 |

## 材料来源

- 考纲框架：[2027 年全国硕士研究生招生考试计算机学科专业基础考试大纲](http://www.jsxinwendao.com/uploadfile/20261111101814816008.pdf)（网络层：网络层功能、IPv4、IPv6、路由协议、IP 组播、移动 IP、网络层设备）；同时对照 [2026 年 408 大纲](https://kaoyan.xdf.cn/202511/15003718.html)。
- 知识主线、术语与题型：附件《王道计算机网络》网络层讲义（`CN_3_网络层.pdf`，66 页），覆盖网络层功能、IPv4 首部与地址、子网与 CIDR、ARP、DHCP、ICMP、IPv6、路由算法与 RIP/OSPF/BGP、组播、移动 IP 与路由器。除标注为讲义例题的改编题外，其余数值与选项为按讲义方法自拟的教学示例，不冒充真题。
- IPv4 首部、分片、协议字段与 ICMP：[RFC 791](https://www.rfc-editor.org/rfc/rfc791)、[RFC 792](https://www.rfc-editor.org/rfc/rfc792)、[RFC 1191](https://www.rfc-editor.org/rfc/rfc1191)。
- IPv6 首部与地址记法：[RFC 8200](https://www.rfc-editor.org/rfc/rfc8200)、[RFC 4291](https://www.rfc-editor.org/rfc/rfc4291)。
- CIDR、NAT 与路由协议：[RFC 4632](https://www.rfc-editor.org/rfc/rfc4632)、[RFC 3022](https://www.rfc-editor.org/rfc/rfc3022)、[RFC 1058](https://www.rfc-editor.org/rfc/rfc1058)、[RFC 2328](https://www.rfc-editor.org/rfc/rfc2328)、[RFC 4271](https://www.rfc-editor.org/rfc/rfc4271)。
- 实拍照片来源见 [photos.md](photos.md)；自绘 SVG 图示依据见 [diagrams.md](diagrams.md)。
- 生活化比喻、通俗解释与记忆口诀为教学示例，不代表正式定义。

## 假设与口径

- 分类 IPv4 地址按首字节划分：A 类 1～126（0 与 127 保留）、B 类 128～191、C 类 192～223、D 类 224～239（组播）、E 类 240～255（保留）。每网可用主机数按 `2^n − 2` 计算（去掉网络地址与直接广播地址）。
- 子网划分类例题默认使用连续子网掩码；现代 CIDR 中子网位（全 0 或全 1）均可使用，正文对“子网号全 0/全 1 是否可用”的旧约定已作提示，不将其作为唯一答案。
- 分片例题（第 12 页）：原 IP 数据报总长 3820 B，其中首部 20 B、数据 3800 B，标识 12345，DF=0；链路要求每片总长不超过 1420 B，各片均按 20 B 首部计算，因此每片数据最多 1400 B。片偏移以 8 B 为单位，除最后一片外数据长度必须是 8 B 的整数倍。
- CIDR 约定：斜线记法 `/n` 表示前 n 位为网络前缀；地址块最小地址为主机位全 0，最大地址为主机位全 1；路由聚合时取共同前缀，聚合块起点必须按块大小对齐；匹配时目的 IP 与表项掩码逐位相与等于表项网络地址即匹配，多项匹配取最长前缀。
- 路由聚合例题中，35.230.32.0/21、40.0/21、48.0/21、56.0/21 的第 3 字节 32、40、48、56 前 3 位同为 001，故共同前缀为 16 + 3 = 19 位，聚合为 35.230.32.0/19。
- NAT 为端口复用式 NAT（NAPT）：转换表记录“内网私有 IP:端口 ↔ 全球 IP:端口”，出方向替换源 IP 与源端口，入方向按目的 IP 与端口查表还原。第 21 页的全球 IP 172.38.1.5 与端口 40001、40002 为教学示例。
- ARP 解析次数例题按“各设备 ARP 缓存均为空”计算；跨 5 个路由器共有 6 段链路，每段需要一次下一跳 MAC 解析，共 6 次。ARP 只解析下一跳的 MAC 地址，不解析最终目的主机。
- DHCP 采用 DORA 四步广播交互，客户端端口 68、服务器端口 67；客户端初始无 IP 时以 0.0.0.0 为源、255.255.255.255 为目的；正文列出 Offer 与 ACK 中的候选与确认关系。
- ICMP 差错报告报文按教材列 5 类（终点不可达、源点抑制、时间超过、参数问题、改变路由），并在第 45 页注明源点抑制在现代标准中已废弃、考试可按教材记忆；差错报告数据部分为原始 IP 首部 + 原数据前 8 B；“不发送 ICMP 差错报告”按教材列四类例外。
- IPv6 基本首部固定 40 B、8 个字段；无首部检验和；路由器不分片，分片只能由源主机完成，路径 MTU 不足时由 ICMPv6 分组过大报文通知源主机调整；零压缩 `::` 在一个地址中只能出现一次；IPv6 没有广播地址，只有单播、多播、任播。
- RIP 约定：应用层协议，封装在 UDP（端口 520）中；距离为跳数，直连网络距离 1，最大 15，16 表示不可达；默认每 30 s 向邻居发送整张路由表，180 s 未收到判定不可达；报文首部 4 B，路由项每项 20 B，最多 25 项（4 + 25×20 = 504 B）。更新算法按“先加 1 并把下一跳改为邻居，再按来源是否相同与距离大小比较”的口径。
- OSPF 约定：链路状态协议，直接封装在 IP 数据报中，协议号 89；5 种分组类型；每 30 min 刷新链路状态；区域标识 32 位，主干区域 0.0.0.0，所有非主干区域都要与主干区域相连；ABR 连接区域与主干，ASBR 连接其他 AS；正文按讲义口径给出“一个区域内路由器最好不超过 200 个”。
- BGP 约定：外部网关协议，BGP 发言人通过 TCP 端口 179 建立会话；通用首部 19 B（标记 16 B、长度 2 B、类型 1 B）；4 种报文类型；交换路径向量（AS 序列）并按策略选路，初始交换整张 BGP 路由表，之后增量更新。
- IP 组播约定：IPv4 组播使用 D 类地址 224.0.0.0～239.255.255.255，只能作目的地址；以太网组播 MAC 前缀 01-00-5E，IP 组播地址低 23 位直接映射，高 5 位丢弃，因此映射不唯一，主机需在 IP 层软件过滤；IGMP 只管理本地局域网成员关系，组播转发树由组播路由协议构造。
- 移动 IP 约定：永久地址标识身份，转交地址标识当前位置；移动结点通过外部代理向归属代理发送注册报文，归属代理把发往永久地址的数据报用隧道封装到转交地址，由外部代理解封交付；图示地址 131.8.0.0/16 与 15.0.0.0/8 沿用讲义示例。
- 路由器按“路由选择处理机（控制平面，软件）构造路由表，转发表由路由表导出，交换结构（数据平面，硬件）按转发表转发”的口径表述；交换结构列存储器、总线、交叉开关三种。
- 三层设备按教材口径：集线器不隔离冲突域与广播域；网桥/交换机隔离冲突域但不隔离广播域（未划 VLAN 时）；路由器同时隔离冲突域与广播域，并可互联不同网络层协议的网段（多协议路由器）。正文未展开 VLAN 对各端口广播域的细分。

## 例题与练习答案

- 第 12 页（IP 分片）：3820 B = 20 B 首部 + 3800 B 数据，每片数据最多 1420 − 20 = 1400 B；3800 = 1400 + 1400 + 1000，共 3 片。总长度依次 1420、1420、1020 B；MF 依次 1、1、0；片偏移 0、1400÷8=175、2800÷8=350；各片标识相同、DF=0。
- 第 21 页（NAT 转换表）：192.168.0.3:30000 ↔ 172.38.1.5:40001；192.168.0.4:30001 ↔ 172.38.1.5:40002。A 发往 213.18.2.4:80 的报文出 NAT 后源为 172.38.1.5:40001、目的为 213.18.2.4:80；回包目的端口 40001 查表还原为 192.168.0.3:30000。
- 第 26 页（同一 IP 不同掩码）：141.14.72.24 与 255.255.192.0（/18）相与得 141.14.64.0；与 255.255.224.0（/19）相与仍得 141.14.64.0。72 落在 64～127 与 64～95 两个块内。
- 第 27 页（直接广播地址）：180.80.77.55 与 255.255.252.0（/22）相与得网络地址 180.80.76.0；主机位全 1 得 180.80.79.255，选 D。
- 第 31 页（/20 地址块）：128.14.35.7/20 → 128.14.32.0/20，最小 128.14.32.0、最大 128.14.47.255，掩码 255.255.240.0，共 4096 个地址。
- 第 32 页（/27 地址块）：192.199.170.82/27 → 最小 192.199.170.64、最大 192.199.170.95，掩码 255.255.255.224，共 32 个地址、30 台可用主机；64 是 32 的整数倍，块对齐。
- 第 34 页（路由聚合）：35.230.32.0、40.0、48.0、56.0 的第三字节前 3 位同为 001，共同前缀 19 位，聚合为 35.230.32.0/19，选 C；覆盖 35.230.32.0～35.230.63.255。
- 第 36 页（最长前缀匹配）：132.19.237.5 匹配 /8、/11 与默认 /0；132.19.232.0/22 的第三字节只覆盖 232～235，237 不匹配；最长前缀为 /11，下一跳 R2，选 B。
- 第 41 页（ARP 次数）：5 个路由器把路径分成 6 段链路，缓存为空时每段解析一次下一跳 MAC，共 6 次。
- 第 57 页（IPv6 零压缩）：4BF5:0000:0000:0000:BA5F:039A:000A:2176 → 4BF5::BA5F:39A:A:2176；FF05:0:0:0:0:0:0:B3 → FF05::B3；补齐后均为 8 组，且 `::` 各只出现一次。
- 第 72 页（RIP 更新）：R4 报文各距离 +1、下一跳改 R4，得 Net1 4/R4、Net2 5/R4、Net3 2/R4。R6 原表：Net1 不存在→加入 4/R4；Net2 原下一跳 R4（同来源）→替换为 5/R4；Net3 原下一跳 R5（不同来源）→新距离 2 < 原距离 4，更新为 2/R4。
- 第 73 页（距离向量）：经 B 加 6 得 (11,6,14,18,12,8)，经 D 加 3 得 (19,15,9,3,12,13)，经 E 加 5 得 (12,11,8,14,5,9)；逐分量取最小并把 C 到自身记为 0，得 (11,6,0,3,5,8)，选 B。
- 第 118 页（直接交付与网关）：A=192.168.1.130/26 属于 192.168.1.128/26（.129～.190）。192.168.1.190 同子网，直接交付；192.168.1.200 属于 192.168.1.192/26，不同子网，交给默认网关（网关接口应在 192.168.1.129～.190 内）。
- 第 119 页（综合自测）：① 至少 6 个子网可借 3 位，掩码 255.255.255.224，8 个子网为 172.16.20.0、.32、.64、.96、.128、.160、.192、.224（/27），每个子网 30 台可用主机；② 3020 B（20 B 首部 + 3000 B 数据）经 MTU 1500：每片数据最多 1480 B，3000 = 1480 + 1480 + 40，共 3 片，总长 1500、1500、60 B，MF 1、1、0，片偏移 0、1480÷8=185、2960÷8=370；③ 10.1.2.3 同时匹配 10.0.0.0/8、10.1.0.0/16 与默认路由，最长匹配为 10.1.0.0/16；10.2.3.4 匹配 10.0.0.0/8 与默认路由，最长匹配为 10.0.0.0/8。

## 测试与验收记录

- `npm run check`：通过（“已按统一母版校验 5 份文稿，共 426 页 HTML”）。
- `npm test`：22 项 Playwright 测试全部通过，覆盖逐页画布比例、文字边界、KaTeX 公式、手写标注字体继承、文稿库搜索与手机横竖屏。
- `npm run build`：通过（`npm run check && vite build`，生成 `dist/` 与 PWA service worker）。
- 浏览器逐页审计（1440×960）：119 页均无文字越界、无图片缺失、无 `katex-error` 与原始公式定界符；`art/network-stack.svg`、`art/network-fragmentation.svg`、`art/network-nat.svg`、`art/network-icmp.svg`、`art/network-ipv6-header.svg`、`art/network-as.svg`、`art/network-rip-packet.svg`、`art/network-rip-slow.svg`、`art/network-ospf-area.svg`、`art/network-bgp.svg`、`art/network-multicast-mac.svg`、`art/network-mobile-ip.svg`、`art/network-router.svg` 均逐张截图目视核对，文字与连线重叠问题已修复。
- 复用旧图 `art/ipv4-header.svg`、`art/subnet-mask.svg`、`art/aggregation.svg`、`art/arp.svg` 均正常加载；关键对比表页（分类地址、辅助协议、IPv6 对比、路由算法、路由协议、网络层设备）已截图核对。
- 移动端横屏与竖屏：由 `tests/reader.spec.js` 的“手机横竖屏”用例覆盖（390×844 与 844×390）。

## 待核实与维护注意

- 第 45 页 ICMP 差错报告仍按教材列 5 类，其中“源点抑制”在 RFC 6633 中已废弃，页面已加注说明；若后续考纲或指定教材删去该类，应改为 4 类并同步更新图 `art/network-icmp.svg`。
- 第 55 页 IPv4 与 IPv6 对比已改述为“IPv4 超长报文靠分片或 DF 处理，IPv6 由 ICMPv6 分组过大报文通知源主机调整”，避免把 IPv4 的“需要分片但 DF 置位”差错误写成完全不存在。
- 第 65 页层次路由图中的 BGP 会话以虚线双向箭头绘在边界路由器之间，AS 内 IGP 链路为实线；图中“EGP：交换 AS 路径”为概念标注，不代表 EGP 旧协议本身。
- 第 83 页 OSPF 区域图按“ABR 连接区域与主干、ASBR 连接其他 AS”绘制；实际工程中 ABR 必须至少有一个接口在主干区域，ASBR 可同时是 ABR 或主干路由器，正文只按教材四类角色作基础区分。
- 第 103 页组播 MAC 映射按 01-00-5E + 低 23 位绘制；图中“高 5 位被丢弃”指 D 类地址 28 位主机组标识中的最高 5 位。MAC 地址第 25 位固定为 0（使第 4 字节最高位为 0，地址范围落在 01-00-5E-00-00-00～01-00-5E-7F-FF-FF）。
- 第 117 页“网桥/交换机不隔离广播域”指未划分 VLAN 的普通二层交换机；若教学对象已学 802.1Q VLAN，应补充说明 VLAN 可在交换机上分割广播域。
- 第 84 页 OSPF 区域“最好不超过 200 个路由器”沿用讲义表述，属于经验性建议而非协议强制上限。
- 修改任何页面时保留原文件名与目录 ID；新页面与替换先按 `docs/authoring.md` 的流程生成骨架；改例题答案后同步更新本文件对应条目，再重新运行 `npm run check && npm test && npm run build`；改动 SVG 后同步更新 `docs/sources/diagrams.md`。