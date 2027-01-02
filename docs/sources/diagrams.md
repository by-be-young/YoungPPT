# 教学示意图

以下 SVG 由仓库脚本 `.local/make-diagrams.mjs`、`.local/make-review-diagrams.mjs`、`.local/make-datalink-diagrams.mjs`、`.local/make-network-diagrams.mjs` 与 `.local/make-extra-diagrams.mjs` 按统一莫兰迪色板绘制，随仓库公开，供图解母版与页末图解条使用。

| 文件 | 内容 | 绘制依据 |
| --- | --- | --- |
| art/guide-chain.svg | 已知条件、判断依据与推断结果的占位图 | 本项目原创教学示范，随项目公开使用 |
| art/model.svg | 数据通信系统模型：信源、发送器、传输系统、接收器、信宿与噪声 | 王道考研《计算机网络》第 2 章物理层讲义 |
| art/encoding.svg | 二进制数据、非归零码、曼彻斯特、差分曼彻斯特波形对照 | 同上；NRZ 高电平为 1，曼彻斯特前低后高为 1，差分曼彻斯特位开始跳变为 0 |
| art/modulation.svg | 2ASK、2FSK、2PSK 波形对照 | 同上；1 为有载波 2ASK、高频 2FSK、0 相位 2PSK |
| art/exchange.svg | 电路交换、报文交换、分组交换的时序示意 | 同上；分组交换按 4 个分组、3 段链路的流水线绘制 |
| art/fiber.svg | 光纤全反射原理与单模、多模光纤路径对比 | 同上 |
| art/pipeline.svg | 分组交换流水线：4 个分组经 3 段链路，总时延 6T = (n + k − 1)T | 《计网理论总复习》第 1 章；T 为一个分组的发送时延 |
| art/osi-tcpip.svg | OSI 七层与 TCP/IP 四层的对应关系 | 同上；应用层对应 5–7 层，网络接口层对应 1–2 层 |
| art/osi-roles.svg | OSI 七层主要职责与协议数据单元对照表 | 《计网理论总复习》第 1 章；上三层为应用层、传输层端到端、网络层路由转发、链路层相邻结点传帧、物理层透明传比特 |
| art/multiplex.svg | 频分 FDM、时分 TDM、波分 WDM、码分 CDMA 四个面板 | 同上；频分按频段切块，时分按固定时隙轮流，波分按波长，码分按 +1/−1 正交码片 |
| art/duplex.svg | 单工、半双工、全双工的信号方向对比（A、B 两站） | 同上 |
| art/framing.svg | 原始比特流 01111100111111010 经零比特填充并加首尾 01111110 帧标志 | 同上；每 5 个连续 1 后插 0，填充后 35 位 |
| art/csmacd.svg | 共享总线上的 CSMA/CD：A 先发，B 后发，最迟 2τ 冲突传回 A | 同上；帧长 ≥ 速率 × 2τ |
| art/switch.svg | 交换机 MAC 表自学习与转发：四个主机、四个端口、MAC 表三行 | 同上 |
| art/ipv4-header.svg | IPv4 首部 5 行 × 32 位字段布局（版本到目的 IP 地址） | 同上；各字段位宽按教材标注 |
| art/subnet-mask.svg | 202.168.12.72/26：掩码前 26 位为 1，末字节 72 与 192 按位与得 64 | 同上；网络地址 .64，广播地址 .127，可用主机 62 台 |
| art/aggregation.svg | 57.6.96.0/21 等四个 /21 块第 3 字节的二进制共同前缀 011，聚合为 /19 | 同上；前缀长度 16 + 3 = 19 |
| art/arp.svg | 主机 A 广播 ARP 请求，主机 B 单播应答，主机 C 丢弃 | 同上 |
| art/handshake.svg | TCP 三次握手消息与状态：SYN、SYN+ACK、ACK | 同上 |
| art/teardown.svg | TCP 四次挥手消息与状态：FIN、ACK、FIN+ACK、ACK | 同上 |
| art/cwnd-curve.svg | 慢开始与拥塞避免曲线：1、2、4、8、9、10，超时后 1、2、4、5、6、7 | 同上；超时后 ssthresh = 5，cwnd 重置为 1 |
| art/dns.svg | DNS 查询：主机到本地 DNS 递归，本地 DNS 到根、顶级、权限服务器迭代 | 同上；最终 IP 逐级返回并缓存 |
| art/email.svg | 电子邮件三段旅程：发件人 → 发送方服务器 → 接收方服务器 → 收件人 | 同上；前两段 SMTP 推送，最后一段 POP3/IMAP 拉取 |
| art/crc.svg | CRC 模 2 除法：被除数 10010111001 补 4 个 0，与 11001 做 7 次列对齐异或；拉下末尾两个 0 后取末 4 列 0100 为余数，码字 100101110010100 | 《计网理论总复习》第 3 章；逐位异或、不借位，余数不足 r 位前补 0 |
| art/ethernet-frame.svg | 以太网帧结构：首部 14 B、数据 46～1500 B、FCS 4 B，帧长 64～1518 B，并标注帧解析偏移 | 同上；IP 首部从偏移 14 起，IHL×4 得首部长度 |
| art/datalink-window.svg | GBN 与 SR 在 2 号帧丢失时的重传对比：GBN 丢弃 3 号并重传 2、3；SR 缓存 3 号且只重传 2 号 | 王道考研《计算机网络》第 3 章数据链路层；ACK n 为累积确认，SR 逐帧确认并可缓存失序帧 |
| art/datalink-csmaca.svg | 隐藏站示意（A、C 均能与 B 通信但彼此听不到）与 RTS/CTS 预约四步 | 同上；IEEE 802.11 使用 CSMA/CA，RTS/CTS 为可选预约机制 |
| art/datalink-vlan.svg | 普通以太网帧与 802.1Q 带标签帧对比：源 MAC 后插入 4 B 标签，TPID 0x8100，TCI 含 PRI 3 位、CFI（现称 DEI）1 位、VID 12 位 | IEEE 802.1Q；VID 有效范围 1～4094，带标签帧最长 1522 B，FCS 需重新计算 |
| art/datalink-ppp-frame.svg | PPP 帧格式（标志 7E、地址 FF、控制 03、协议 2 B、信息 ≤1500 B、FCS 2 B）与异步字节填充规则 | 王道考研《计算机网络》第 3 章 PPP 协议；协议字段 0x0021 为 IP、0xC021 为 LCP、0x8021 为 NCP |
| art/datalink-hdlc-frame.svg | HDLC 帧格式、FCS 检验区间、透明传输区间（地址～FCS）与控制字段帧类型（I/S/U） | 同上；控制字段首位 0 为 I 帧、10 为 S 帧、11 为 U 帧，所有帧用 0 比特填充与 CRC 检验 |
| art/network-stack.svg | TCP/IP 协议栈中网络层的位置：IP 居中，ARP、ICMP、IGMP 辅助，上承 TCP/UDP，下接数据链路层 | 王道考研《计算机网络》第 4 章网络层；IPv4 首部协议字段：ICMP 1、IGMP 2、TCP 6、UDP 17 |
| art/network-fragmentation.svg | 3820 B IP 数据报在每片总长不超过 1420 B 下分 3 片：数据 1400、1400、1000 B，总长 1420、1420、1020 B，MF 1/1/0，片偏移 0/175/350 | 同上；片偏移以 8 B 为单位，1400÷8=175，2800÷8=350 |
| art/network-nat.svg | NAT 转换：192.168.0.3:30000→172.38.1.5:40001、192.168.0.4:30001→172.38.1.5:40002，以及转换表 | 同上；NAT 路由器用全球 IP 与不同端口区分内网主机 |
| art/network-icmp.svg | ICMP 报文格式：类型 1 B、代码 1 B、检验和 2 B、其余 4 B、数据，以及 IP 封装与差错/询问报文分类 | 同上；ICMP 协议号 1，差错报告数据含原 IP 首部 + 原数据前 8 B |
| art/network-ipv6-header.svg | IPv6 基本首部 40 B 的 8 个字段：版本、通信量类、流标签、有效载荷长度、下一个首部、跳数限制、源/目的地址各 128 位 | 同上；基本首部固定 40 B，无首部检验和 |
| art/network-as.svg | 层次路由：AS1、AS2 内部运行 IGP，边界路由器 BR1 与 BR2 通过 BGP 会话交换 AS 路径 | 同上；AS 内用 RIP/OSPF，AS 间用 BGP（TCP 179） |
| art/network-rip-packet.svg | RIP 报文：UDP 端口 520，首部 4 B，路由项每项 20 B、最多 25 项（协议/版本/保留 + 地址族/标记/网络地址/掩码/下一跳/距离） | 同上；最多 4+25×20=504 B，距离 1～16，16 为不可达 |
| art/network-rip-table.svg | R1 路由表与拓扑：网1直连距离 1、下一跳直接；经 R2 到网2距离 2、下一跳 R2；再经 R3 到网3距离 3、下一跳 R2 | 王道《计算机网络》第 4 章；RIP 以跳数为距离，直接交付网络记 1，下一跳只填路径上第一个路由器 |
| art/network-rip-update-table.svg | R6 收到 R4 通告：旧表 10.2.0.0/16 为 3/R4、10.3.0.0/16 为 4/R5；通告距离 3、4、1 加 1 得候选 4、5、2；新表 10.1.0.0/16 为 4/R4、10.2.0.0/16 为 5/R4、10.3.0.0/16 为 2/R4 | 同上；原下一跳的更新即使变差也接受，其他来源只在更短时替换 |
| art/network-rip-slow.svg | RIP 慢收敛：R1 与 R2 路由表的 192.168.1.0/24 表项变化——R1 由 1/直接置 16/—，听信 R2 旧通告改 3/R2，与 R2 的 2/R1 轮流加 1，按 3→5→…→15→16 与 4→6→…→14→16 升至 16 | 同上；坏消息传得慢，水平分割与毒性逆转可抑制 |
| art/network-ospf-area.svg | OSPF 区域：主干区域 0.0.0.0 连接区域 0.0.0.1/2/3，标注 ABR、ASBR 与主干路由器 | 同上；所有非主干区域都要与主干区域相连 |
| art/network-bgp.svg | BGP 发言人：AS1、AS2、AS3 内部运行 IGP，边界路由器 BR1～BR4 之间通过 TCP 179 的 BGP 会话交换可达性 | 同上；路径向量记录经过的 AS 序列，按策略选路 |
| art/network-multicast-mac.svg | IP 组播地址到以太网组播 MAC 的映射：01-00-5E + IP 低 23 位，高 5 位丢弃，MAC 范围 01-00-5E-00-00-00～01-00-5E-7F-FF-FF | 同上；多个 IP 组播地址可映射到同一 MAC，主机需在 IP 层过滤 |
| art/network-mobile-ip.svg | 移动 IP：归属网络 131.8.0.0/16、外部网络 15.0.0.0/8，归属代理用隧道把发往永久地址 131.8.6.7 的数据报转交到转交地址 15.5.6.7 | 同上；移动结点经外部代理注册，由外部代理解封交付 |
| art/network-router.svg | 路由器结构：路由选择处理机、路由表、转发表、输入端口、交换结构、输出端口与分组转发路径 | 同上；路由选择构造路由表，转发表由路由表导出，交换结构按转发表转发 |
| art/signals.svg | 模拟信号与数字信号对比：连续曲线与只取 0/1 电平的方波 | 王道长讲义与《计网理论总复习》第 1 章；模拟幅度随时间连续变化，数字信号只取有限离散电平 |
| art/serial-parallel.svg | 串行传输 1 条信道逐位发送 8 个比特，并行传输 8 条信道同一拍发送 8 位 | 同上；串行按时间展开，并行按空间展开 |
| art/sync-async.svg | 异步传输给每个字符加起始位、数据位与停止位，同步传输共用统一时钟发送连续数据块 | 同上；异步靠字符起止位对齐，同步靠共用时钟对齐 |
| art/rate-relation.svg | 4 进制码元映射 2 bit，信息速率 Rb = RB × log₂M，例 4 码元/s × log₂4 = 8 bit/s | 同上；码元速率是每秒码元数，信息速率是每秒比特数 |
| art/isi.svg | 码间串扰：前一码元拖尾叠到后一码元取样时刻，取样值被抬高 | 同上；限带、均衡或降低码元速率可减弱码间串扰 |
| art/nyquist-shannon.svg | 奈氏准则 C = 2W log₂V 与香农定理 C = W log₂(1+S/N) 对照，两者同时约束取较小值 | 同上；奈氏针对理想无噪声信道，香农针对有噪信道 |
| art/pcm-flow.svg | PCM 三步：采样（等间隔取幅度）、量化（归到最近等级）、编码（转成二进制码流） | 同上；采样后仍是连续值，量化产生取整误差 |
| art/media-coax.svg | 同轴电缆四层剖面（内导体、绝缘层、外导体屏蔽、护套）与双绞线两线绞合示意 | 同上；同轴靠外导体屏蔽抗干扰，双绞线靠绞距抵消干扰 |
| art/delay-band.svg | 发送时延与传播时延对比：发送是整帧推上链路，传播是电磁波按距离跑过介质 | 同上；发送时延 = 帧长/发送速率，传播时延 = 距离/传播速率，与帧长无关 |
| art/switching-band.svg | 电路交换、报文交换、分组交换三条时间轴：建链—传输—释放；整报文存储转发；分组流水线 | 同上；分组交换按流水线并行转发，减少中间结点等待 |
| art/lan-devices.svg | 中继器、集线器、网桥/交换机对比：端口数、转发依据与冲突域范围 | 王道考研《计算机网络》第 3 章；中继器与集线器在物理层，网桥与交换机按 MAC 表转发、隔离冲突域 |
| art/framing-four.svg | 字符计数法、字符填充法、零比特填充法、物理层编码违例法四种组帧方法 | 同上；字符计数靠首字段计数，字符填充在 DLE 前再插 DLE，零比特填充每 5 个 1 插 0，违例法用非法码作边界 |
| art/parity-crc-hamming.svg | 奇偶校验、循环冗余 CRC、海明码码距对比：检错能力与纠错条件 | 同上；奇偶校验只检奇数位错，CRC 模 2 除法求余，码距 d 可纠 ⌊(d−1)/2⌋ 位、检 d−1 位 |
| art/stop-wait.svg | 停止-等待协议：发送帧、等待 ACK、超时重传的时间线与信道利用率 | 同上；每发一帧就等待确认，利用率 = T发/(T发+RTT+T确认) |
| art/window-size.svg | GBN 与 SR 的序号空间和窗口上限：GBN W_T ≤ 2^n−1、W_R=1；SR W_T+W_R ≤ 2^n | 同上；n=3 时 GBN 发送窗口最大 7，SR 收发窗口最大各 4 |
| art/csma-cd-band.svg | CSMA/CD 争用期：A 先发、B 临近 τ 发送、冲突最迟 2τ 返回，帧长 ≥ 2τ×速率 | 王道考研《计算机网络》第 3 章；若帧在 2τ 前发完则检测不到冲突 |
| art/csma-ca-band.svg | CSMA/CA 时序：DIFS、退避、RTS、SIFS、CTS、SIFS、DATA、SIFS、ACK | 同上；可选 RTS/CTS 预约信道，DATA 后必须 ACK |
| art/lan-topology.svg | 星型、总线型、环形、树型四种局域网拓扑结构 | 同上；星型中心转发，总线型共享总线，环形闭合逐站转发，树型层次汇集 |
| art/ethernet-address.svg | 48 位 MAC 地址六字节：前 24 位 OUI、后 24 位序列号，I/G 位、U/L 位与全 1 广播地址 | 同上；第一字节最低位 I/G 区分单播/组播，第二字节最低位 U/L 区分全球唯一/本地管理 |
| art/ipv4-class.svg | A～E 五类 IPv4 地址的首字节前缀、范围、默认前缀与用途 | 王道考研《计算机网络》第 4 章；A 类 1–126 /8、B 类 128–191 /16、C 类 192–223 /24、D 类组播、E 类保留 |
| art/ip-special.svg | 六类特殊 IPv4 地址：0.0.0.0、0.x、受限广播 255.255.255.255、net.0 网络本身、net.255 直接广播与 127.x 环回 | 王道考研《计算机网络》第 4 章；网络号全 0 可作源地址，主机号全 0/全 1 分别表示本网络和直接广播，127.x 用于环回测试 |
| art/ip-special-review.svg | 五种特殊 IP 地址速记卡片：0.0.0.0、255.255.255.255、127/8、私有地址、169.254/16 及一句口诀 | 《计网理论总复习》第 4 章；全 0 作源，全 1 作目的，127 找自己，169.254 是 DHCP 失败时的临时地址 |
| art/private-ipv4.svg | 私有 IPv4 三段范围：10/8、172.16/12、192.168/16 及对应地址区间与网段数，底部注明出网需 NAT | 王道考研《计算机网络》第 4 章；私有地址仅用于内网，因特网路由器不转发，访问公网要经 NAT 转换 |
| art/icmp-errors.svg | ICMP 五种差错报告：终点不可达、源点抑制、时间超过、参数问题、改变路由 | 王道考研《计算机网络》第 4 章；五类差错报告封装在 IP 中，源点抑制在现代标准中已废弃但教材仍保留 |
| art/broadcast-p2p.svg | 按传输技术分类：广播式所有结点共享一条公共信道，点对点每条链路只连一对结点并逐跳存储转发 | 《计网理论总复习》网络的分类·按传输技术；替代不匹配的 cast-modes.svg |
| art/aggregation-blocks.svg | 8 个连续 C 类地址块按对齐拆成三块：130～131 合 /23、132～135 合 /22、136～137 合 /23 | 《计网理论总复习》路由聚合例题；聚合块大小须为 2 的幂且起点按块大小对齐，130 不能被 4 整除只能合 2 块 |
| art/hamming-code.svg | 海明码 \(2^r \ge m+r+1\) 与 7 位码字位置：1、2、4 位放校验位，信息 1100 编码为 1100001，三组偶校验 | 王道考研《计算机网络》第 3 章；按 1、2、4 号校验位分组，每组连同校验位凑成偶数个 1，用于定位错位 |
| art/subnet-cidr.svg | 32 位地址按 /p 分为网络前缀与主机位，子网数 = 2^(p−原前缀)，可用主机数 = 2^(32−p)−2 | 同上；主机位全 0 为网络地址、全 1 为直接广播地址 |
| art/dhcp-flow.svg | DHCP 四步：Discover 广播、Offer、Request 广播、ACK，使用 UDP 68→67 | 同上；客户端起初以 0.0.0.0 发送 Discover，服务器分配地址并给出租期 |
| art/ipv6-compress.svg | IPv6 地址 2001:0DB8:0000:0000:0000:0000:1428:57AB 压缩为 2001:DB8::1428:57AB | 同上；前导 0 可省略，连续零组用 :: 代替且全地址只能出现一次 |
| art/router-forward.svg | 路由器转发步骤：输入端口、查转发表最长前缀匹配、交换结构、输出端口，TTL 减 1 并重新封装帧 | 同上；路由选择处理机构造路由表并导出转发表，转发表决定分组从哪个端口输出 |
| art/transport-mux.svg | 应用进程经端口复用为 TCP/UDP 报文段：端口号 16 位、三类端口范围与套接字 | 王道考研《计算机网络》第 5 章；端口号 0–65535，熟知 0–1023、登记 1024–49151、动态 49152–65535 |
| art/tcp-seq-window.svg | TCP 按字节编号的发送窗口：已确认、已发送未确认与可发送区间，确认号表示期望收到的下一字节 | 同上；发送窗口 = 已发送未确认 + 还可发送，确认号是累积确认 |
| art/broadband-access.svg | ADSL、HFC、FTTH、以太网接入四种宽带接入方式的介质与设备 | 同上；ADSL 走电话线、HFC 走同轴共享段、FTTH 光纤到户、以太网双绞线到楼宇交换机 |
| art/cast-modes.svg | 单播一对一、广播一对全体、组播一对一组的主机与箭头示意 | 同上；单播只发给一个目的主机，广播在广播域内全部收到，组播只发给加入组播组的主机 |
| art/cidr-match.svg | 最长前缀匹配错例：128.96.40.66 超出 40.0/26 的 0～63 范围，匹配失败后走默认路由 R4 | 《计网理论总复习》网络层最长前缀匹配例题；/26 每块 64 个地址，注意 40.66 的陷阱 |
| art/cidr-match-network.svg | 132.19.237.5 的最长前缀匹配：匹配 /8、/11 与 /0，/22 不匹配，最长 /11 指向 R2 | 王道考研《计算机网络》第 4 章；逐条按位与后在前缀最长的匹配项转发 |
| art/distance-link.svg | 距离向量 RIP 只与邻居交换完整路由表，链路状态 OSPF 向全网洪泛 LSP 并建立相同 LSDB 后用 Dijkstra 计算最短路径树 | 同上；RIP 不知道全网拓扑，OSPF 每台路由器拥有相同链路状态数据库 |
## 页末横幅图解（800 × 170）

以下 58 张横幅由 `.local/make-banner-art.mjs` 按统一莫兰迪色板生成，专用于各页末尾的 `.page-art` 图解条；每张只保留 6–20 个关键文本、字号 14–26px，供横条缩略显示时直接辨认。原始的 800 × 400 详图继续保留给 `figure*` 图解页。

| 文件 | 内容 | 绘制依据 |
| --- | --- | --- |
| art/banner-aggregation.svg | 四条 /21 路由第 3 字节二进制找共同前缀，聚合为 35.230.32.0/19 | 王道《计算机网络》第 4 章；共同前缀 001 共 16+3=19 位 |
| art/banner-aggregation-blocks.svg | 130–137 八个 C 类块按对齐拆成 /23、/22、/23 三块 | 《计网理论总复习》；块大小取 2 的幂且起点对齐 |
| art/banner-arp.svg | A 广播 ARP 请求、B 单播应答、C 丢弃 | 王道《计算机网络》第 4 章；ARP 请求广播、应答单播 |
| art/banner-bgp.svg | AS1→AS2→AS3→目的网络的 AS 路径向量 | 同上；BGP 交换完整 AS 序列，按策略选路 |
| art/banner-bridge.svg | 交换机自学习、查表、转发三步 | 王道《计算机网络》第 3 章；源 MAC 学入端口，查表转发或泛洪 |
| art/banner-broadband-access.svg | ADSL、HFC、FTTH、以太网接入四类对比 | 王道《计算机网络》第 2 章；电话线、同轴共享、光纤入户、双绞线到楼宇 |
| art/banner-broadcast-p2p.svg | 广播式共享信道与点对点逐跳转发对比 | 《计网理论总复习》；广播一人发送全体收到，点对点每条链路连一对结点 |
| art/banner-cidr-match-network.svg | 132.19.237.5 逐条匹配 /8、/11、/22、/0，最长 /11 命中 R2 | 王道《计算机网络》第 4 章；最长前缀匹配，/22 第三字节不含 237 |
| art/banner-conversions.svg | 数字/模拟数据与数字/模拟信号四种转换关系 | 王道《计算机网络》第 2 章；编码、调制及 PCM、ASK/FSK/QPSK |
| art/banner-crc.svg | 发送 M 补 r 个 0 → 模 2 除 G → 余数 R → 发送 M 后接 R | 同上；接收端余数为 0 判无差错 |
| art/banner-csma-ca.svg | CSMA/CD 总线监听冲突检测与 CSMA/CA 无线预约对比 | 王道《计算机网络》第 3 章；无线无法边发边听，用 RTS/CTS 与 ACK |
| art/banner-cwnd.svg | 慢开始每轮翻倍，达到 ssthresh 后线性增长，超时后 ssthresh 减半并重置 | 王道《计算机网络》第 5 章；ssthresh=8→超时后为 5 |
| art/banner-dns.svg | 主机→本地 DNS→根→顶级→权限 DNS 的递归与迭代查询 | 王道《计算机网络》第 6 章；本地 DNS 代查，根/顶级给下一站指引 |
| art/banner-duplex.svg | 单工、半双工、全双工信道方向 | 王道《计算机网络》第 2 章；单工单向，半双工双向不同时，全双工双向同时 |
| art/banner-email.svg | 发件人 UA→发送方服务器→接收方服务器→收件人 UA，SMTP 推送、POP3/IMAP 拉取 | 王道《计算机网络》第 6 章 |
| art/banner-encoding.svg | NRZ、RZ、曼彻斯特、差分曼彻斯特波形与判读规则 | 王道《计算机网络》第 2 章；曼彻斯特每位中间必跳变 |
| art/banner-ethernet-address.svg | 48 位 MAC 地址：24 位 OUI + 24 位序列号，全 1 广播，I/G 位 | 王道《计算机网络》第 3 章 |
| art/banner-ethernet-frame.svg | 以太网 V2 帧：目的/源 MAC 各 6 B、类型 2 B、数据 46–1500 B、FCS 4 B | 同上；最小帧 64 B，不足 46 B 填充 |
| art/banner-fiber.svg | 单模光纤直线传播与多模光纤多次反射对比 | 王道《计算机网络》第 2 章；单模纤芯细、多模纤芯粗 |
| art/banner-fragmentation.svg | 3800 B 数据分 3 片：1400/1400/1000 B，偏移 0/175/350，MF 1/1/0 | 王道《计算机网络》第 4 章；片偏移以 8 B 为单位 |
| art/banner-framing-four.svg | 字符计数、字符填充、零比特填充、违规编码四类组帧法 | 王道《计算机网络》第 3 章；DLE 转义、每 5 个 1 插 0、违例码作边界 |
| art/banner-framing.svg | 01111110 标志定界与每 5 个连续 1 插 0 的透明传输 | 同上；接收端删除填充的 0，恢复原比特流 |
| art/banner-hamming-code.svg | m=4→r=3，7 位海明码按 1、2、4 位放校验位并由三组偶校验定位 | 王道《计算机网络》第 3 章；2^r ≥ m+r+1，信息位 1100 |
| art/banner-hdlc.svg | HDLC 首尾 01111110 定界、零比特填充与 I/S/U 三类帧 | 同上；控制字段区分信息帧、监督帧、无编号帧 |
| art/banner-icmp-errors.svg | ICMP 五类差错报告：终点不可达、源点抑制、时间超过、参数问题、改变路由 | 王道《计算机网络》第 4 章；源点抑制已废弃但教材保留 |
| art/banner-icmp.svg | ICMP 差错报文携带原 IP 首部 + 原数据前 8 B 及四类常见报文 | 同上；用于源点识别与诊断 |
| art/banner-ip-special-review.svg | 0.0.0.0、255.255.255.255、127/8、私有地址、169.254/16 五类特殊地址速记 | 《计网理论总复习》第 4 章；全 0 作源、全 1 作目的、169.254 为 DHCP 失败地址 |
| art/banner-ip-special.svg | 六类特殊 IPv4：0.0.0.0、0.x、255.255.255.255、net.0、net.255、127.x | 王道《计算机网络》第 4 章 |
| art/banner-ipv4-class.svg | A～E 五类地址的首字节前缀、范围、默认前缀与用途 | 同上；A 1–126、B 128–191、C 192–223、D 组播、E 保留 |
| art/banner-ipv4-fields.svg | IPv4 首部固定前 2 行（每行 32 位）关键字段：版本、首部长度、区分服务、总长度、标识、标志、片偏移 | 同上；首部长度单位 4 B，总长度单位 1 B，固定首部 20 B |
| art/banner-ipv4-protocols.svg | IPv4 协议字段常见值：ICMP 1、IGMP 2、TCP 6、UDP 17、IPv6 41、OSPF 89 | 同上 |
| art/banner-ipv6.svg | IPv6 固定首部 40 B、地址 128 位，取消首部检验和、分片交给源主机 | 王道《计算机网络》第 4 章 |
| art/banner-min-frame.svg | 争用期 2τ 内发送端仍在发送，最短帧长 L_min = R × 2τ | 王道《计算机网络》第 3 章；CSMA/CD 能检测冲突的条件 |
| art/banner-mobile-ip.svg | 归属代理把归属网络永久地址经隧道转交到外部网络的转交地址 | 王道《计算机网络》第 4 章；永久地址表身份，转交地址表位置 |
| art/banner-modulation.svg | ASK 调幅、FSK 调频、PSK 调相三种波形 | 王道《计算机网络》第 2 章；幅度、频率、相位分别携带信息 |
| art/banner-multiplex.svg | FDM 频分、TDM 时分、WDM 波分、CDMA 码分四类复用 | 同上；按频段、时隙、波长、码片划分信道 |
| art/banner-nat.svg | NAT 转换表两行：内网 IP:端口 ↔ 公网 IP:端口 | 王道《计算机网络》第 4 章；全球 IP 加不同端口区分内网主机 |
| art/banner-network-router.svg | 源主机→路由器查转发表选出口→目的网络逐跳转发 | 同上；路由选择建表、分组转发查表 |
| art/banner-osi-roles.svg | OSI 三层关系：同层协议、服务为层间接口、下层向上层提供 | 王道《计算机网络》第 1 章；协议是同级对等实体规则，服务是上下层接口 |
| art/banner-osi-tcpip.svg | OSI 七层与 TCP/IP 协议栈及各层代表协议 | 同上；应用层 HTTP/DNS/SMTP/POP3/FTP/DHCP，传输层 TCP/UDP，网际 IP/ARP/ICMP/IGMP |
| art/banner-ospf-area.svg | 区域 1、2 经 ABR 连接骨干区域 0，ASBR 连接其他 AS | 王道《计算机网络》第 4 章；所有非主干区域须与骨干相连 |
| art/banner-parity.svg | 奇偶校验、CRC 循环冗余、海明码三类差错控制手段对比 | 王道《计算机网络》第 3 章；奇偶只检奇数位错，CRC 检错，海明可纠错 |
| art/banner-pcm-flow.svg | PCM 三步：采样→量化→编码，模拟信号转数字信号 | 王道《计算机网络》第 2 章 |
| art/banner-pipeline.svg | 4 个分组经 2 段链路流水线转发，总时延 (4+2−1)T = 5T | 同上；每个单位 T 为一个分组发送时延 |
| art/banner-ppp.svg | PPP 帧：7E 标志、FF 地址、03 控制、2 B 协议、信息、FCS、7E 标志 | 王道《计算机网络》第 3 章；首尾 7E，异步字节填充保透明传输 |
| art/banner-rate-relation.svg | 4 进制码元映射 2 bit，R_b = R_B × log₂M | 王道《计算机网络》第 2 章；码元速率与信息速率换算 |
| art/banner-rip.svg | RIP 以跳数为距离，最大 15，16 表示不可达，慢收敛逐轮加 1 | 王道《计算机网络》第 4 章；每轮与邻居交换整张距离向量表 |
| art/banner-rip-update.svg | R1 原表项 10.8.0.0/16 距离 4、下一跳 R3；收到 R2 通告距离 2，加 1 得候选 3，3<4，更新为距离 3、下一跳 R2 | 王道《计算机网络》第 4 章；候选距离 = 邻居通告距离 + 1，更短才替换 |
| art/banner-rip-result.svg | R6 新路由表三行：10.1.0.0/16 为 4/R4（新增）、10.2.0.0/16 为 5/R4（原下一跳是 R4）、10.3.0.0/16 为 2/R4（经 R4 更短） | 同上；R6 旧表与 R4 通告 3、4、1 加 1 的对照结果 |
| art/banner-router-ports.svg | 路由器输入端口→交换结构→输出端口，队列溢出导致丢包 | 同上；输入查表、交换、输出排队封装发送 |
| art/banner-routing-compare.svg | AS 内部运行 RIP/OSPF，AS 之间运行 BGP：RIP 用 UDP 520、OSPF IP 协议号 89、BGP 用 TCP 179 | 王道《计算机网络》第 4 章；内部网关协议与外部网关协议的分工 |
| art/banner-routing-encap.svg | 三种路由协议的封装：RIP 报文装 UDP 520 再进 IP，OSPF 报文直接装进 IP（协议号 89），BGP 报文装 TCP 179 再进 IP | 同上；路由协议本身也是网络层或应用层报文，需经下层封装 |
| art/banner-serial-parallel.svg | 串行 1 条信道逐位发送与并行 8 条信道同一拍发送 | 王道《计算机网络》第 2 章；串行按时间展开，并行按空间展开 |
| art/banner-sliding-window.svg | 滑动窗口：已发送已确认、已发送未确认、还可发送三段 | 王道《计算机网络》第 3 章；窗口随 ACK 向右滑动 |
| art/banner-subnet-mask.svg | 202.168.12.72/26 与掩码按位与得到网络地址 .64，广播 .127，可用 62 台 | 王道《计算机网络》第 4 章；子网划分与主机数计算 |
| art/banner-switching-band.svg | 电路交换、报文交换、分组交换的时延与流水线对比 | 王道《计算机网络》第 2 章；分组交换按流水线并行转发，时延小、利用率高 |
| art/banner-sync-async.svg | 同步传输统一时钟成块发送与异步传输按字符起止位成帧对比 | 同上；同步靠共用时钟，异步靠起始位与停止位 |
| art/banner-tcp-seq-window.svg | TCP 按字节编号的发送窗口：已确认、已发送未确认、窗内还可发送 | 王道《计算机网络》第 5 章；确认号为期望收到的下一字节 |
| art/banner-vlan.svg | 802.1Q VLAN 标签 4 B 插入源 MAC 后，包含 TPID 0x8100、PRI、CFI/DEI、VID 12 位 | 王道《计算机网络》第 3 章；VID 1–4094，带标签帧最长 1522 B |
| art/banner-window-size.svg | GBN 与 SR 序号空间与窗口上限：GBN W_T ≤ 2^n−1，SR W_T+W_R ≤ 2^n | 同上；n=3 时 GBN 最大窗口 7，SR 收发窗口最大各 4 |
| art/banner-phy-interface.svg | 物理层接口机械、电气、功能、过程四项特性 | 王道《计算机网络》第 2 章；连接器形状、电平范围、线缆功能与事件顺序四方面规定接口 |
| art/banner-frag-example.svg | 320 B IP 数据报按 MTU 120 B 分为 96、96、96、12 B 四片及片偏移 | 王道《计算机网络》第 4 章；每片数据除最后一片外按 8 B 对齐，片偏移以 8 B 为单位 |
| art/lan-ieee802.svg | 局域网 LLC/MAC 子层与 IEEE 802.3、802.11、802.1Q 标准 | 王道《计算机网络》第 3 章；LLC 与媒体无关，MAC 与媒体有关 |
| art/banner-udp-datagram.svg | UDP 首部 8 B 字段与面向报文保留应用报文边界 | 王道《计算机网络》第 5 章；UDP 不合并、不拆分应用报文 |
| art/banner-tcp-cache.svg | TCP 发送缓存、接收缓存与全双工字节流 | 王道《计算机网络》第 5 章；已发未确认保留至确认，失序数据先缓存 |
| art/tcp-header.svg | TCP 报文段首部 20～60 B 字段布局与六个标志位 | 王道《计算机网络》第 5 章；数据偏移以 4 B 为单位，校验和加 12 B 伪首部 |
| art/banner-tcp-retransmit.svg | TCP 累计确认、失序缓存与 3 个重复 ACK 触发快重传 | 王道《计算机网络》第 5 章；失序报文回重复确认，缺口补齐后确认号前移 |

## 网络层推演图

| 文件 | 内容 | 绘制依据 |
| --- | --- | --- |
| art/nw-sdn.svg | SDN 接口与规则下发 | RFC 7426，项目原创，随仓库公开 |
| art/nw-queue.svg | 两个入口竞争一个出口 | 等长分组的队列守恒，项目原创，随仓库公开 |
| art/nw-vlsm.svg | 192.0.2.0/24 的变长分配 | CIDR 块长与边界验算，项目原创，随仓库公开 |
| art/nw-spf.svg | 以 A 为根的最短路径树 | Dijkstra 算法手算示例，项目原创，随仓库公开 |
| art/nw-frac.svg | MTU 为 623 B 的分片验算 | RFC 791，项目原创，随仓库公开 |
| art/nw-mask.svg | 等长子网划分的位数 | RFC 4632，项目原创，随仓库公开 |
| art/nw-ipv6.svg | IPv6 地址补零 | RFC 5952，项目原创，随仓库公开 |
| art/nw-dv.svg | 经不同邻居到达同一结点 | 距离向量逐分量取最小，项目原创，随仓库公开 |
| art/nw-dhcp.svg | 首次获取地址的报文方向 | RFC 2131，项目原创，随仓库公开 |
| art/nw-ospf.svg | 区域内的最短路径计算 | RFC 2328，项目原创，随仓库公开 |
| art/nw-cast.svg | 组播分支复制 | RFC 1112，项目原创，随仓库公开 |
| art/nw-mac.svg | 不同组播 IP 映射到同一 MAC | RFC 1112，项目原创，随仓库公开 |
| art/nw-joint.svg | 出口帧字段核对 | RFC 1812 与 RFC 826，项目原创，随仓库公开 |
| art/nw-bgp.svg | BGP 环路检查与选路 | RFC 4271，项目原创，随仓库公开 |
| art/nw-ttl.svg | TTL 在第二跳耗尽 | RFC 1812，项目原创，随仓库公开 |
| art/nw-check.svg | 链路代价改变后的重算 | Dijkstra 手算，项目原创，随仓库公开 |
| art/nw-scope.svg | 域间与域内选路 | RFC 4271，项目原创，随仓库公开 |
| art/nw-len.svg | IPv4 字段量纲 | RFC 791，项目原创，随仓库公开 |
| art/nw-rip.svg | R1 路由表 10.2.0.0/16 表项：原 4/R2，收到 R2 通告 16 后变 16/—，随后 R3 通告 5，变 6（5+1）/R3 | RFC 2453，项目原创，随仓库公开 |
| art/nw-lpm.svg | 跨越前缀边界的两个目的地址 | RFC 4632，项目原创，随仓库公开 |
| art/nw-pri.svg | 三段私有地址的范围 | RFC 1918，项目原创，随仓库公开 |
| art/nw-sub.svg | 直接广播的跨字节计算 | RFC 1812，项目原创，随仓库公开 |
