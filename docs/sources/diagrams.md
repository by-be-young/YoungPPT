# 教学示意图

以下 SVG 由仓库脚本 `.local/make-diagrams.mjs`、`.local/make-review-diagrams.mjs` 与 `.local/make-datalink-diagrams.mjs` 按统一莫兰迪色板绘制，随仓库公开，供图解母版使用。

| 文件 | 内容 | 绘制依据 |
| --- | --- | --- |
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