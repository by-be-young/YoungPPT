# 计算机网络网络层 · 2027 考研 408

文稿 ID 为 network。共 167 页，含 12 章、65 页插图、11 道例题、11 道独立练习、6 次跨页回忆和 5 页探究。保留原有短名和阅读版本。按已学帧、MAC、二进制和按位与的考生设计。建议分四次，每次约 50 分钟，含手算和讲评。时长为备课估计。

## 教学路径与考纲核对

[高教社书目](https://xuanshu.hep.com.cn/front/h5Mobile/bookDetails?bookId=6aa97a0be119ac9729dd09ea)显示，教育部教育考试院编写的 2027 版于 2026 年 9 月出版，ISBN 978-7-04-068451-3。网络层范围交叉对照[快易知整理版](https://www.kuaiyizhi.cn/zh-cn/exams/kaoyan/computer-408/syllabus-2027/)和 [BOK408 公开条目](https://zhenti.beokayy.club/outline)。出版社页面仅有书目信息，未逐字核验纸书。下表按学习任务归纳。

| 范围 | 章与页 | 学习证据与易错点 |
| --- | --- | --- |
| 网络层功能 | 01，第 4–21 页 | 识别异构链路上换帧与查表，画出 SDN 规则下发和数据转发两条路径，按输入输出判断排队。区分拥塞和接收能力。 |
| 路由算法 | 06，第 82–93 页 | 说明静态与动态路由，比较邻居距离和拓扑信息。手算距离向量及最短路径树，改权重后重算首跳，解释为何按 AS 分层。 |
| IPv4 | 01–04，第 13–69 页 | 数据报与分片、地址与端口映射、掩码与聚合、CIDR 查表、ARP、DHCP 和 ICMP。验算数据总量和地址边界。 |
| IPv6 | 05，第 70–81 页 | 还原八组地址并按 IP 版本判断 MTU 超限处理。 |
| 路由协议 | 06–10，第 90–139 页 | 先分域内与域间，再判断 RIP 表项更新、OSPF 区域同步、BGP 环路和路由策略。分清协议号与端口。 |
| IP 组播 | 11，第 140–152 页 | 给出地址范围，指出复制点。低 23 位映射、IGMP 与组播树用于解释机制。 |
| 移动 IP | 12，第 153–158 页 | 标注归属代理注册绑定和隧道封装，区分永久地址与转交地址。 |
| 网络层设备 | 12，第 159–167 页 | 画出路由器查表与交换路径，写出出口帧目的、目的 IP 和 TTL。 |

第 1 次课从换帧到分片与地址转换，第 2 次课从前缀推到地址解析和版本差异，第 3 次课从一般算法推到 RIP、OSPF、BGP，第 4 次课做协议辨析、特殊交付和综合查表。协议报文细节、组播树和变长子网题用于解释或迁移，不单列为新增考纲要求。

## 材料与使用范围

沿用仓库旧稿的题型、数据及本地授权照片。原资料登记为《王道计算机网络》网络层讲义 CN_3_网络层.pdf，本次以旧页和协议标准复核，未重新获取讲义。新增算例与图示为本项目自拟，供公开静态文稿使用，不标为真题。未收录书页、试卷原图或讲义附件。照片见 [实拍许可](photos.md)，图示见 [绘制依据](diagrams.md)。

协议依据包括 [控制平面与 SDN · RFC 7426](https://www.rfc-editor.org/rfc/rfc7426.html)、[IPv4 · RFC 791](https://www.rfc-editor.org/rfc/rfc791.html)、[路由器转发及 ICMP 限制 · RFC 1812](https://www.rfc-editor.org/rfc/rfc1812.html)、[停用源点抑制 · RFC 6633](https://www.rfc-editor.org/rfc/rfc6633.html)、[ARP · RFC 826](https://www.rfc-editor.org/rfc/rfc826.html)、[DHCP · RFC 2131](https://www.rfc-editor.org/rfc/rfc2131.html)、[私有地址 · RFC 1918](https://www.rfc-editor.org/rfc/rfc1918.html)、[CIDR · RFC 4632](https://www.rfc-editor.org/rfc/rfc4632.html)、[NAT 和 NAPT · RFC 3022](https://www.rfc-editor.org/rfc/rfc3022.html)、[IPv6 · RFC 8200](https://www.rfc-editor.org/rfc/rfc8200.html)、[地址架构 · RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html)、[推荐地址写法 · RFC 5952](https://www.rfc-editor.org/rfc/rfc5952.html)、[RIPv2 · RFC 2453](https://www.rfc-editor.org/rfc/rfc2453.html)、[OSPFv2 · RFC 2328](https://www.rfc-editor.org/rfc/rfc2328.html)、[BGP-4 · RFC 4271](https://www.rfc-editor.org/rfc/rfc4271.html)、[组播映射 · RFC 1112](https://www.rfc-editor.org/rfc/rfc1112.html)、[移动 IPv4 · RFC 5944](https://www.rfc-editor.org/rfc/rfc5944.html)。

## 验算记录

- 第 18、20 页分别按数据起点反算。350 × 8 + 1000 = 3800 B，150 × 8 + 100 = 1300 B。MTU 623 时减 20 再按 8 取整得到 600 B。
- 第 30、32 页把回包 40002 逆查到 .4:30001，正向代回恢复同一公网端点。
- 第 38–49 页核对地址端点。第三字节 72 同时落在 64–127 与 64–95。/22 的 77 落在 76–79。/20 共 4096 个地址，/27 共 32 个。VLSM 块长 128 + 64 + 32 + 32 = 256。四个 /21 恰好覆盖第三字节 32–63。237 超出 232–235，回到 /11。普通广播子网按去首尾计算，不外推到 /31 点对点或 /32 主机路由。
- 第 58 页五台中间路由器对应六段以太网，缓存为空，各一次。第 77 页 ff05::b3 的零组数为 8 − 2 = 6。
- 第 87–89 页枚举 A 到 D 的简单路径，原代价为 9、8、5、14，改 BC 后为 9、8、13、22。距离向量例题经 B、D、E 分别加 6、3、5，逐列取小且自身置零，得到 (11,6,0,3,5,8)。第 102 页同源 10.2.0.0/16 变为 5，异源 10.3.0.0/16 变为 2。RIP 简化为直连 1、单路径，等长异源保留原项。
- 第 130 页先排除含本地 AS20 的路径。150 高于 100，因此选 C。第 146 页首字节差异不进入低 23 位，两个组均映到 01-00-5E-01-02-03。第 165 页 /16 优先于 /8，查到 R2 的 M2，余下两跳计数。
- 第 167 页验收答案为 /27，掩码 255.255.255.224，末字节从 0 起每 32 一块至 224。分片数据为 1480、1480、40 B，总长为 1500、1500、60 B，偏移为 0、185、370，MF 为 1、1、0。10.1.2.3 选 B，10.2.3.4 选 A，均优先于默认路由。

## 逐页教学表

组号指原始 data-step，括号为中速停留，合并用加号。图解单步另计。四张新详图依次紧随第 2、3、4 组，其余按清单或默认顺序播放。临时提示只在所列组出现。空白依赖表示无额外引用。

| 页 | 文件 | 母版 | 标题 | 问题 | 学习者动作 | 先修或回访 | 图示或证据 | 分组与停顿 | 临时提示 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | cover.html | cover | 计算机网络网络层 | 从源接口到目的接口要完成什么？ | 观察光纤接口，指出分组交付目标 |  | fiber.jpg | 整页 |  |
| 2 | concept.html | concept | 网络层——跨网访问的地址变化 | 无线帧拆掉后如何去往校外？ | 在纸上分列 IP 与 MAC |  | rack.jpg | 1(1.6s) → 2(6.4s) → 3 |  |
| 3 | map.html | map6 | 网络层——跨网交付的知识结构 | 从哪一类规则开始判断跨网转发？ | 按六个分支复述先修关系 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5(3.3s) → 6(3.3s) → 7 |  |
| 4 | chapter-cover-01.html | divider | 功能与数据报 | 谁决定出口，谁执行转发，出口太忙或装不下一个分组时又会怎样？ | 先预测答案，章末按证据核对 |  | 引导问题 | 1(1.6s) → 2(2.3s) → 3 |  |
| 5 | chapter-01.html | map4 | 功能与数据报：本章思维导图 | 本章将用哪些依据回答引导问题？ | 依次指出 分组交付 的分支 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 6 | network-functions.html | terms3 | 网络层功能——路由、互联与拥塞控制 | 谁决定路径，谁处理单个分组？ | 为路由选择、异构网络互联、拥塞控制各举一例 |  | banner-network-router.svg | 1(1.6s) → 2+3+4(6.4s) → 5(4.2s) |  |
| 7 | frame-hop.html | inquiry | 异构网络互连——逐跳换帧 | 链路变化后目的地址如何变化？ | 对照同一数据报的两帧 | network-functions | 理由与结论 | 1(9s) → 2(6.5s) → 3(6.5s) → 4 |  |
| 8 | sdn.html | figure | 软件定义网络——控制与转发分离 | 规则由谁生成，谁执行？ | 沿南北向接口指认规则和数据路径 | network-functions | nw-sdn.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 | 4 看规则从哪里下发 / 5 沿业务流向核对执行者 |
| 9 | sdn-miss.html | inquiry | 软件定义网络——流表匹配 | 每个包都要经过控制器吗？ | 分别推演命中和未命中动作 | sdn | 理由与结论 | 1(9s) → 2(6.5s) → 3(6.5s) → 4 |  |
| 10 | queue.html | figure | 拥塞控制——排队与丢包 | 接收端空闲时为何仍会丢包？ | 由两条入流和一个出口算积压 | frame-hop | nw-queue.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 | 4 输入总量减去输出量 |
| 11 | congestion.html | table | 拥塞控制——预防与反馈 | 反馈出现前后各能做什么？ | 按决策依据区分开环、闭环 | queue | 同维度对照 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5 |  |
| 12 | protocol-stack.html | figure | 网络层协议——TCP/IP 协议栈定位 | 哪些协议直接放入链路层帧？ | 沿 `art/network-stack.svg` 指出 IP 与 ARP、ICMP、IGMP 的位置及封装关系 | network-functions | network-stack.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 13 | ipv4-header.html | figure | IPv4 首部——固定部分字段布局 | 哪些字段组成固定的 20 B？ | 沿 `art/ipv4-header.svg` 指认 20 B 固定首部的各字段与位宽 | protocol-stack | ipv4-header.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 14 | ipv4-fields-a.html | terms6 | IPv4 首部字段——版本长度与分片标识 | 哪些字段限定长度和分片权限？ | 说出首部长度、总长度、标识、DF/MF 的含义与单位 | ipv4-header | banner-ipv4-fields.svg | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7(4.2s) → 8(4.2s) |  |
| 15 | ipv4-fields-b.html | terms6 | IPv4 首部——片偏移、TTL与地址 | 哪些首部字段会因转发而变化？ | 解释片偏移单位、TTL 减 1、首部检验和只校验首部 | ipv4-header | 并列要点 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7(4.2s) → 8 |  |
| 16 | ipv4-units.html | term | IPv4 首部——长度与片偏移单位 | 字段值怎样还原为字节数？ | 区分 4 B、1 B、8 B 三种单位并完成换算 | ipv4-fields-a、ipv4-fields-b | nw-len.svg | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4(6.4s) |  |
| 17 | fragmentation.html | figure4 | IP 数据报分片——MTU 与分片字段 | 超长报文能否分片，在哪里重组？ | 沿 `art/network-fragmentation.svg` 指认分片后总长、MF 与片偏移 | ipv4-units | network-fragmentation.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7 |  |
| 18 | fragmentation-example.html | example | IPv4 分片——片长与偏移计算 | 各片的起点与总长度怎样对应？ | 独立完成 3820 B 数据报分 3 片的计算并验算 | fragmentation | banner-fragmentation.svg | 1(16s) → 2(6.5s) → 3(6.5s) → 4(6.5s) → 5(6.5s) | 1 先辨认链路限制的对象 / 2 每片扣除一次首部 / 3 偏移不累计各片首部 |
| 19 | protocol-numbers.html | terms6 | IPv4 首部——协议字段常见取值 | 怎样判断 IP 负载由谁处理？ | 记住 ICMP 1、IGMP 2、TCP 6、UDP 17、IPv6 41、OSPF 89 | ipv4-fields-b | banner-ipv4-protocols.svg | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7(4.2s) → 8(4.2s) |  |
| 20 | frag-check.html | practice | IPv4 分片——非末片对齐 | MTU 减首部后不能整除八怎么办？ | 写出片长和偏移并反算 | fragmentation-example | nw-frac.svg | 1(18s) → 2(6.5s) → 3(6.5s) → 4(6.5s) | 3 舍去不能对齐的三个字节 |
| 21 | summary-01.html | map5 | 功能与数据报——考点梳理 | 谁决定出口，谁执行转发，出口太忙或装不下一个分组时又会怎样？ | 遮住分支，复述判据并解释一个易错点 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5(3.3s) → 6 |  |
| 22 | chapter-cover-02.html | divider | IPv4 地址 | 32 位 IPv4 地址如何划分为网络号与主机号，特殊地址各有何用途？ | 先预测答案，章末按证据核对 |  | 引导问题 | 1(1.6s) → 2(2.3s) → 3 |  |
| 23 | chapter-02.html | map4 | IPv4 地址：本章思维导图 | 本章将用哪些依据回答引导问题？ | 依次指出 IPv4 地址 的分支 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 24 | ipv4-address.html | term | IPv4 地址——网络号与主机号 | 单播地址标识主机还是接口？ | 说明 32 位地址、点分十进制与接口标识 |  | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 25 | classful-address.html | table3-4r | 分类 IPv4 地址——A、B、C 三类 | 传统分类怎样确定默认前缀？ | 对照前缀、首字节范围、网络号位数与主机数 | ipv4-address | banner-ipv4-class.svg | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) |  |
| 26 | classful-de.html | terms2 | 分类 IPv4 地址——D 类与 E 类 | 首位组合 1110 和 1111 分别表示什么？ | 区分 D 类组播地址与 E 类保留地址 | classful-address | banner-ipv4-class.svg | 1(1.6s) → 2+3(6.4s) → 4(4.2s) |  |
| 27 | special-addresses.html | terms6 | IPv4 特殊地址——用途与边界 | 直接广播的末字节必须是 255 吗？ | 由主机位宽度解释 /26 的广播边界 | ipv4-address | 并列要点 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7(4.2s) → 8 |  |
| 28 | private-address.html | terms3 | 私有 IPv4 地址——三段地址范围 | 172 开头的地址都是私有地址吗？ | 圈出三个私有地址块的边界 | ipv4-address | nw-pri.svg | 1(1.6s) → 2+3+4(6.4s) → 5(4.2s) |  |
| 29 | nat-figure.html | figure | 网络地址转换——NAT 与 NAPT | 两个共享公网地址的连接如何区分？ | 沿 `art/network-nat.svg` 指认双向转换与转换表 | private-address | network-nat.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 | 5 把出站与回包方向对调 |
| 30 | nat-example.html | example | 地址转换——NAPT 映射表 | 两个公网端口分别映到哪个内网端点？ | 写两行转换表并核对出站目的 | nat-figure | banner-nat.svg | 1(16s) → 2(6.5s) → 3(6.5s) → 4(6.5s) → 5(6.5s) |  |
| 31 | nat-limit.html | term | 网络地址转换——NAT 的作用与局限 | 入站新连接为什么可能无法交付？ | 说明 NAT 节省地址的作用与破坏端到端透明性的局限 | nat-example | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 32 | nat-return.html | practice | 地址转换——回包的目的端口 | 两个内网端点共用公网地址，回包交给谁？ | 按端口逆查映射 | nat-example | 独立答案与验算 | 1(18s) → 2(6.5s) → 3(6.5s) → 4 |  |
| 33 | summary-02.html | map5 | IPv4 地址——考点梳理 | 32 位 IPv4 地址如何划分为网络号与主机号，特殊地址各有何用途？ | 遮住分支，复述判据并解释一个易错点 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5(3.3s) → 6 |  |
| 34 | chapter-cover-03.html | divider | 子网划分与 CIDR | 把主机位借出一部分划分子网后，怎样用掩码和前缀判断一个地址属于哪个网络？ | 先预测答案，章末按证据核对 |  | 引导问题 | 1(1.6s) → 2(2.3s) → 3 |  |
| 35 | chapter-03.html | map4 | 子网划分与 CIDR：本章思维导图 | 本章将用哪些依据回答引导问题？ | 依次指出 地址块 的分支 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 36 | subnet-need.html | term | 子网划分——三级 IPv4 地址结构 | 子网号从哪几位借来？ | 说明子网号插入位置与子网划分的对外透明性 | ipv4-address | nw-mask.svg | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4(6.4s) |  |
| 37 | subnet-mask.html | figure | 子网掩码——按位与求网络地址 | 前缀与主机号的分界在哪里？ | 沿 `art/subnet-mask.svg` 完成 202.168.12.72/26 的按位与 | subnet-need | subnet-mask.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 38 | subnet-example1.html | example | 子网掩码——同一 IP 配不同掩码 | 不同掩码能得到相同网络起点吗？ | 比较 141.14.72.24 配 /18 与 /19 掩码的结果 | subnet-mask | banner-subnet-mask.svg | 1(16s) → 2(6.5s) → 3(6.5s) → 4(6.5s) → 5(6.5s) |  |
| 39 | subnet-broadcast.html | example | 子网广播——直接广播地址的求法 | 广播地址会跨过第三字节吗？ | 反查下一块的起点 | subnet-mask | nw-sub.svg | 1(16s) → 2(6.5s) → 3(6.5s) → 4(6.5s) → 5(6.5s) | 2 前两个主机位也要置一 |
| 40 | subnet-count.html | formula3 | 子网划分——子网数与可用主机数 | 借位和剩余位各决定哪一个数量？ | 写出借 k 位与剩 h 位的两个计数式 | subnet-need | nw-mask.svg | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7(4.2s) |  |
| 41 | cidr-term.html | term | 无分类编址 CIDR——网络前缀与地址块 | 斜线后的数如何决定块长？ | 解释 a.b.c.d/n 与连续地址组成的地址块 | subnet-mask | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 42 | cidr-block.html | example | CIDR 地址块——/20 地址块计算 | /20 横跨多少个 /24？ | 求 128.14.35.7/20 的最小、最大地址与掩码 | cidr-term | 推导与反算 | 1(16s) → 2(6.5s) → 3(6.5s) → 4(6.5s) → 5 |  |
| 43 | cidr-practice.html | practice | CIDR 地址块——/27 主机位计算 | 怎样从 .82 找到 /27 的首尾地址？ | 独立求 192.199.170.82/27 的地址块、地址数与可用主机数 | cidr-block | 独立答案与验算 | 1(18s) → 2(6.5s) → 3(6.5s) → 4 |  |
| 44 | vlsm.html | figure | 变长子网掩码——按需分配 | 三个网段容量不等如何分配？ | 沿边界分配后检查剩余块 | subnet-count、cidr-practice | nw-vlsm.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 | 3 先满足最大需求 / 5 核对余量是否对齐 |
| 45 | route-aggregation.html | figure | 路由聚合——CIDR 构成超网 | 相邻的块在什么条件下能精确聚合？ | 沿 `art/aggregation.svg` 找出共同前缀 011 与 /19 | cidr-term | aggregation.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 46 | aggregation-example.html | example | 路由聚合——四条 /21 路由的合并计算 | 四块的第三字节有多少个共同高位？ | 求 /19 并用地址总数反算 | route-aggregation | banner-aggregation.svg | 1(16s) → 2(6.5s) → 3(6.5s) → 4(6.5s) → 5(6.5s) |  |
| 47 | longest-prefix.html | term | 最长前缀匹配——CIDR 路由选择规则 | 同时匹配多个前缀时如何选路？ | 解释为什么前缀越长路由越具体 | cidr-term | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 48 | subnet-forward.html | steps6 | 分组转发——使用子网时的转发步骤 | 直连、非直连和无匹配各怎样处理？ | 按照匹配、选择、交付依次说明分支 | longest-prefix | 流程判据 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7 |  |
| 49 | longest-prefix-example.html | example | 最长前缀匹配——下一跳路由选择例题 | 为什么更长的 /22 不能入选？ | 对 132.19.237.5 逐项匹配并选 R2 | subnet-forward | banner-cidr-match-network.svg | 1(16s) → 2(6.5s) → 3(6.5s) → 4(6.5s) → 5(6.5s) | 3 先排除没有命中的长前缀 / 4 只在命中项里比较长度 |
| 50 | lpm-check.html | practice | 最长前缀匹配——边界地址 | 相邻两个地址会从不同出口转发吗？ | 列出两个地址分别命中的全部前缀 | longest-prefix-example | nw-lpm.svg | 1(18s) → 2(6.5s) → 3(6.5s) → 4(6.5s) |  |
| 51 | summary-03.html | map6 | 子网划分与 CIDR——考点梳理 | 借用主机位划分子网后，怎样用掩码、前缀与最长前缀匹配确定网络？ | 遮住分支，复述判据并解释一个易错点 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5(3.3s) → 6(3.3s) → 7 |  |
| 52 | chapter-cover-04.html | divider | 地址解析与辅助协议 | IP 地址怎样找到对应的 MAC 地址，主机又怎样自动取得地址、网络怎样报告差错？ | 先预测答案，章末按证据核对 |  | 引导问题 | 1(1.6s) → 2(2.3s) → 3 |  |
| 53 | chapter-04.html | map4 | 地址解析与辅助协议：本章思维导图 | 本章将用哪些依据回答引导问题？ | 依次指出 辅助协议 的分支 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 54 | gateway.html | recall | 跨网交付——首帧的接收者 | 目标在另一子网，先找谁的地址？ | 回访掩码和逐跳换帧 | 回访 subnet-mask、frame-hop | 判据与迁移 | 1(13s) → 2(6.5s) → 3 |  |
| 55 | arp-figure.html | figure | ARP 协议——广播请求与单播应答 | 为什么请求用广播而应答通常用单播？ | 沿 `art/arp.svg` 复述请求广播、应答单播、写入缓存 | gateway | arp.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 56 | arp-flow.html | flow | ARP 协议——地址解析的四个步骤 | 地址缓存命中后可以省去哪几步？ | 按查缓存、广播请求、单播应答、写缓存复述 | arp-figure | banner-arp.svg | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) |  |
| 57 | arp-cases.html | terms | ARP 协议——四种典型解析情形 | 四种交付情形分别查询哪个接口？ | 判断本网或跨网时解析的是目的主机还是网关 MAC | arp-figure | 并列要点 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 58 | arp-example.html | example | ARP 解析次数——跨 5 个路由器 | 经过五台路由器要解析多少次？ | 按 6 段链路计算共 6 次 ARP 解析 | arp-cases | 推导与反算 | 1(16s) → 2(6.5s) → 3(6.5s) → 4(6.5s) → 5 | 2 别漏掉源主机到首跳这一段 |
| 59 | dhcp-term.html | term | DHCP 协议——动态配置 IP 地址 | 尚未取得地址的主机怎样请求配置？ | 说出 DHCP 的层次、端口与可分配的配置参数 | ipv4-address | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 60 | dhcp-flow.html | flow | DHCP 协议——获取地址的四步交互 | 谁提出地址，谁选择租约？ | 按 Discover→Offer→Request→ACK 复述交互 | dhcp-term | nw-dhcp.svg | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) |  |
| 61 | icmp-figure.html | figure | ICMP 协议——报文格式与封装 | ICMP 类型和代码分别放在哪里？ | 沿 `art/network-icmp.svg` 指认 8 B 首部与 IP 封装 | ipv4-fields-b | network-icmp.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 62 | icmp-errors.html | terms5 | ICMP 差错——常见类型与历史机制 | 哪种差错报告已经废弃？ | 区分终点不可达、源点抑制、时间超过、参数问题、改变路由 | icmp-figure | 并列要点 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7 |  |
| 63 | icmp-no-send.html | terms | ICMP 差错报告——不发送的四种情形 | 哪些报文不能再触发差错报告？ | 说出四类不发送 ICMP 差错报告的例外 | icmp-errors | 并列要点 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 64 | icmp-query.html | terms | ICMP 询问报文——四种查询类型 | 哪些询问可以测试连通性或时钟？ | 区分回送、时间戳、掩码地址、路由器询问和通告 | icmp-figure | 并列要点 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 65 | icmp-app.html | terms2 | ICMP 应用——PING 与路径跟踪 | 连通性检测与路径跟踪利用哪些应答？ | 说明 PING 与 Traceroute 各使用哪种 ICMP 报文 | icmp-errors、icmp-query | 并列要点 | 1(1.6s) → 2+3(6.4s) → 4 |  |
| 66 | icmp-error-data.html | term | ICMP 差错报文——数据字段的内容 | 为什么要带回原报的开头？ | 记住原 IP 首部 + 原数据前 8 B 并解释用途 | icmp-errors | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 67 | protocol-compare.html | table3 | 辅助协议——ARP、DHCP、ICMP | 地址解析、配置和报错各由谁承担？ | 对照所属层次、封装方式与主要作用 | arp-figure、dhcp-term、icmp-figure | 同维度对照 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5 |  |
| 68 | ttl-check.html | practice | ICMP 诊断——超时位置 | TTL 为 2 的报文在哪一跳终止？ | 给每个接口旁标注剩余跳数 | ipv4-fields-b、icmp-errors | nw-ttl.svg | 1(18s) → 2(6.5s) → 3(6.5s) → 4(6.5s) |  |
| 69 | summary-04.html | map6 | 地址解析与辅助协议——考点梳理 | IP 地址如何解析为 MAC 地址，DHCP 与 ICMP 又各自解决什么问题？ | 遮住分支，复述判据并解释一个易错点 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5(3.3s) → 6(3.3s) → 7 |  |
| 70 | chapter-cover-05.html | divider | IPv6 | 下一代 IP 协议 IPv6 怎样用 128 位地址与简化首部应对 IPv4 地址耗尽？ | 先预测答案，章末按证据核对 |  | 引导问题 | 1(1.6s) → 2(2.3s) → 3 |  |
| 71 | chapter-05.html | map4 | IPv6：本章思维导图 | 本章将用哪些依据回答引导问题？ | 依次指出 IPv6 的分支 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 72 | ipv6-need.html | terms2 | IPv6——IPv4 地址耗尽的应对 | 地址扩展与地址复用有什么差别？ | 比较地址复用与扩大地址空间 | nat-limit、cidr-term | 并列要点 | 1(1.6s) → 2+3(6.4s) → 4 |  |
| 73 | ipv6-features.html | terms6 | IPv6 主要特点——地址、首部与分片 | 地址、基本首部和分片位置怎样变化？ | 说出 128 位地址、40 B 固定首部、只在源主机分片 | ipv6-need | banner-ipv6.svg | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7(4.2s) → 8(4.2s) |  |
| 74 | ipv6-header.html | figure4 | IPv6 首部——40 B 与八个字段 | 有效载荷长度包含扩展首部吗？ | 沿 `art/network-ipv6-header.svg` 指认八个字段及位宽 | ipv6-features | network-ipv6-header.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7 |  |
| 75 | ipv6-vs-ipv4.html | table-4r | IPv6 与 IPv4——首部与机制对比 | 两个版本的长度与上层协议字段如何对应？ | 从地址、首部、字段、配置四维比较两种协议 | ipv4-header、ipv6-header | 同维度对照 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 76 | ipv6-address.html | term | IPv6 地址——冒号十六进制与零压缩 | 为何双冒号最多只能出现一次？ | 说明 8 组 16 位写法、前导 0 省略与 :: 只用一次 | ipv6-features | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 77 | ipv6-address-example.html | example | IPv6 地址——零压缩与展开的写法 | 双冒号代表多少组零？ | 压缩首地址并将 ff05::b3 补足八组 | ipv6-address | nw-ipv6.svg | 1(16s) → 2(6.5s) → 3(6.5s) → 4(6.5s) → 5(6.5s) | 3 用八减去可见组数 |
| 78 | ipv6-types.html | terms3 | IPv6 地址类型——单播、多播与任播 | 一组接口中只交付一个应选什么地址？ | 区分三种地址类型并指出没有广播地址 | ipv6-address | 并列要点 | 1(1.6s) → 2+3+4(6.4s) → 5 |  |
| 79 | ipv6-transition.html | terms2 | IPv6 过渡——双栈协议与隧道技术 | 途中只有 IPv4 网络时怎样承载 IPv6？ | 说明双栈与隧道如何实现平滑过渡 | protocol-numbers、ipv6-features | 并列要点 | 1(1.6s) → 2+3(6.4s) → 4 |  |
| 80 | mtu-check.html | recall | IP 分片——版本与禁止分片位 | 同一瓶颈下两种 IP 版本如何反应？ | 分别判断源端和中间路由器动作 | 回访 fragmentation、ipv6-features | 判据与迁移 | 1(13s) → 2(6.5s) → 3 |  |
| 81 | summary-05.html | map5 | IPv6——考点梳理 | IPv6 怎样用 128 位地址与简化首部应对 IPv4 地址耗尽？ | 遮住分支，复述判据并解释一个易错点 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5(3.3s) → 6 |  |
| 82 | chapter-cover-06.html | divider | 路由算法与层次路由 | 距离向量与链路状态算法如何计算最佳路由，层次路由又为何必要？ | 先预测答案，章末按证据核对 |  | 引导问题 | 1(1.6s) → 2(2.3s) → 3 |  |
| 83 | chapter-06.html | map4 | 路由算法与层次路由：本章思维导图 | 本章将用哪些依据回答引导问题？ | 依次指出 路由选择 的分支 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 84 | routing-goal.html | term | 路由选择——最佳路由与度量 | 跳数最少的路是否一定最快？ | 解释“最佳”相对度量而言 | longest-prefix | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 85 | routing-static-dynamic.html | table | 路由算法——静态路由与动态路由 | 链路变化后谁来更新表项？ | 比较来源、变化处理与维护成本 | routing-goal | 同维度对照 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5 |  |
| 86 | routing-dv-ls.html | table-4r | 路由算法——距离向量与链路状态 | 两种算法各依赖邻居提供什么信息？ | 对比信息范围、交换内容、典型算法与协议 | routing-static-dynamic | 同维度对照 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 | 3 先分清传播的是距离还是链路 |
| 87 | spf.html | figure | 链路状态算法——最短路径树 | 多一跳会更便宜吗？ | 按最小暂定距离逐次松弛 | routing-dv-ls | nw-spf.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 | 4 沿权重为一的边更新距离 / 5 反查前驱再写首跳 |
| 88 | spf-check.html | practice | 最短路径树——链路代价变化 | 改一个权重后下一跳是否变化？ | 重算源点到终点的代价和首跳 | spf | nw-check.svg | 1(18s) → 2(6.5s) → 3(6.5s) → 4(6.5s) |  |
| 89 | dv-vector-example.html | example | 距离向量算法——逐目的地更新 | C 如何根据三个邻居的通告更新向量？ | 按列求最小并将自身置零 | routing-dv-ls | nw-dv.svg | 1(16s) → 2(6.5s) → 3(6.5s) → 4(6.5s) → 5(6.5s) |  |
| 90 | as-concept.html | term | 自治系统——内部网关与外部网关 | 自治系统对外需要统一什么？ | 解释 AS、IGP、EGP 与 BGP 的关系 | routing-dv-ls | nw-scope.svg | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4(6.4s) |  |
| 91 | hier-routing-figure.html | figure | 层次路由——自治系统与网关协议 | 域内路径和跨域出口分别如何确定？ | 沿 `art/network-as.svg` 指认 AS 内 IGP 与 AS 间 BGP | as-concept | network-as.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 92 | routing-table-basic.html | term | 路由表——表项字段与含义 | 下一跳和最终目的地址如何区分？ | 说出目的网络、掩码、下一跳与接口，区分路由表与转发表 | hier-routing-figure | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 93 | summary-06.html | map5 | 路由算法与层次路由——考点梳理 | 距离向量与链路状态算法如何计算最佳路由，层次路由又为何必要？ | 遮住分支，复述判据并解释一个易错点 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5(3.3s) → 6 |  |
| 94 | chapter-cover-07.html | divider | RIP 协议 | RIP 如何与邻居交换距离向量、更新路由表，又为什么会出现慢收敛？ | 先预测答案，章末按证据核对 |  | 引导问题 | 1(1.6s) → 2(2.3s) → 3 |  |
| 95 | chapter-07.html | map4 | RIP 协议：本章思维导图 | 本章将用哪些依据回答引导问题？ | 依次指出 RIP 的分支 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 96 | rip-basics.html | term | RIP 协议——距离向量路由选择协议 | RIP 用什么度量比较到同一前缀的路线？ | 说出域内距离向量和 UDP 520 | routing-dv-ls、as-concept | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 97 | rip-distance.html | term | RIP 度量——跳数与不可达距离 | 直连起算值和不可达值各是多少？ | 解释直连网络距离 1、最大 15、16 表示不可达 | rip-basics | banner-rip.svg | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4(6.4s) |  |
| 98 | rip-table.html | figure | RIP 路由表——表项字段与读法 | 目的网络、距离与下一跳在一张表里怎样对应？ | 沿 `art/network-rip-table.svg` 读出三行表项，指出直连与经 R2 的距离和下一跳 | rip-distance | network-rip-table.svg | 1+2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 99 | rip-questions.html | terms3 | RIP 协议——通告范围与更新周期 | 周期通告与失效计时有何不同？ | 比较约 30 秒的更新和 180 秒的路由超时 | rip-distance、rip-table | 并列要点 | 1(1.6s) → 2+3+4(6.4s) → 5 |  |
| 100 | dv-algorithm.html | flow | 距离向量算法——RIP 路由表更新步骤 | 何时接受变差的更新？ | 逐项比较来源与候选距离 | rip-questions | 流程判据；banner-rip-update.svg | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5 |  |
| 101 | dv-recall.html | recall | 距离向量——链路代价与跳数 | 如何把邻居距离换成本地距离？ | 对照一般代价和单位代价 | 回访 routing-dv-ls、rip-distance | 判据与迁移 | 1(13s) → 2(6.5s) → 3 |  |
| 102 | rip-update-example.html | example | RIP 路由更新——R6 与 R4 例题 | 哪一条旧路要接受更大距离？ | 完成 R6 收到 R4 报文后的路由表更新 | dv-recall | 推导与反算；banner-rip-result.svg | 1(16s) → 2(6.5s) → 3(6.5s) → 4(6.5s) → 5 | 3 先判断更新是否来自原下一跳 / 4 同一来源也可能变远 |
| 103 | rip-update-table.html | figure | RIP 路由更新——R6 路由表对照 | 旧表、R4 通告与新表逐行怎样对应？ | 沿 `art/network-rip-update-table.svg` 对照三张表，说明每行新增、变差接受或改走更短 | rip-update-example | network-rip-update-table.svg | 1+2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 104 | rip-packet.html | figure | RIP 报文——首部与路由项格式 | 一个响应能携带多少个普通路由项？ | 沿 `art/network-rip-packet.svg` 指认 4 B 首部与 20 B 路由项 | rip-questions、rip-update-table | network-rip-packet.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 105 | rip-slow.html | figure | RIP 慢收敛——环路与计数上升 | 为什么故障后的距离反而逐轮增大？ | 沿 `art/network-rip-slow.svg` 对照 R1、R2 路由表的网 1 表项，复述距离轮流加 1 升至 16 | rip-update-example、rip-update-table | network-rip-slow.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 106 | rip-convergence.html | term | RIP 协议——慢收敛的抑制措施 | 如何避免把旧路线再报给原邻居？ | 说出水平分割、毒性逆转、触发更新与最大距离 15 | rip-slow | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 107 | rip-fail.html | practice | RIP 更新——不可达通告 | 原下一跳报告 16 时能否保留旧值？ | 写出失效项和备选项 | rip-update-example、rip-convergence | nw-rip.svg | 1(18s) → 2(6.5s) → 3(6.5s) → 4(6.5s) |  |
| 108 | summary-07.html | map4 | RIP 协议——考点梳理 | RIP 如何与邻居交换距离向量、更新路由表，又为什么会出现慢收敛？ | 遮住分支，复述判据并解释一个易错点 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 109 | chapter-cover-08.html | divider | OSPF 协议 | OSPF 怎样通过链路状态洪泛同步区域拓扑，并利用区域结构适应大规模网络？ | 先预测答案，章末按证据核对 |  | 引导问题 | 1(1.6s) → 2(2.3s) → 3 |  |
| 110 | chapter-08.html | map4 | OSPF 协议：本章思维导图 | 本章将用哪些依据回答引导问题？ | 依次指出 OSPF 的分支 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 111 | ospf-basics.html | term | OSPF 协议——链路状态路由协议 | 同一区域内的路由器为何算出不同的树？ | 说明以自己为根计算最短路径树的理由 | spf、as-concept | nw-ospf.svg | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4(6.4s) |  |
| 112 | ospf-questions.html | terms3 | OSPF 协议——链路状态通告 | 哪些状态需要在本区继续传播？ | 区分区域内洪泛、变化触发和周期刷新 | ospf-basics | 并列要点 | 1(1.6s) → 2+3+4(6.4s) → 5 |  |
| 113 | link-state-steps.html | steps6 | OSPF 协议——邻接同步与路径计算 | 从建立邻居到计算路径需要哪些信息？ | 按 Hello、DD、LSR、LSU、LSAck、SPF 复述 | ospf-questions | 流程判据 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7 |  |
| 114 | ospf-packet-types.html | terms5 | OSPF 协议——五种分组类型 | 摘要、请求和更新分别用哪种分组？ | 区分 Hello、DD、LSR、LSU、LSAck 的职责 | link-state-steps | 并列要点 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7 |  |
| 115 | ospf-encap.html | term | OSPF 协议——IP 数据报直接封装 | 在 IP 首部哪个字段识别 OSPF？ | 记住 OSPF 直接用 IP、协议号 89 | protocol-numbers、ospf-packet-types | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 116 | ospf-area-figure.html | figure4 | OSPF 区域——主干区域与区域划分 | 为什么区域划分能减少拓扑同步开销？ | 沿 `art/network-ospf-area.svg` 指认主干区域、ABR、ASBR 与区域 | ospf-basics | network-ospf-area.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7 | 4 从区域边界找到主干 |
| 117 | ospf-router-roles.html | terms | OSPF 路由器——四类角色划分 | ABR 与 ASBR 可以是同一台设备吗？ | 区分内部、主干、ABR、ASBR | ospf-area-figure | banner-ospf-area.svg | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) |  |
| 118 | ospf-other.html | inquiry | OSPF 收敛——故障后的路径重算 | 故障后为何仍需收敛时间？ | 区分检测、传播和重算 | rip-convergence、ospf-area-figure | 理由与结论 | 1(9s) → 2(6.5s) → 3(6.5s) → 4 |  |
| 119 | area-check.html | recall | OSPF 区域——链路变化的影响 | 一区的链路代价改变，二区要同步哪些信息？ | 判断重算与区域摘要的范围 | 回访 ospf-basics、ospf-area-figure | 判据与迁移 | 1(13s) → 2(6.5s) → 3 |  |
| 120 | summary-08.html | map5 | OSPF 协议——考点梳理 | OSPF 怎样通过链路状态洪泛同步区域拓扑，并利用区域结构适应大规模网络？ | 遮住分支，复述判据并解释一个易错点 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5(3.3s) → 6 |  |
| 121 | chapter-cover-09.html | divider | BGP 协议 | BGP 为什么采用路径向量与策略路由，并在 TCP 上交换四种报文？ | 先预测答案，章末按证据核对 |  | 引导问题 | 1(1.6s) → 2(2.3s) → 3 |  |
| 122 | chapter-09.html | map4 | BGP 协议：本章思维导图 | 本章将用哪些依据回答引导问题？ | 依次指出 BGP 的分支 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 123 | bgp-basics.html | term | BGP 协议——域间可达性 | 邻居需要知道另一个 AS 的全部拓扑吗？ | 解释 BGP 是 EGP、交换路径向量、按策略选路 | hier-routing-figure | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 124 | bgp-questions.html | terms3 | BGP 协议——对等体与增量更新 | 建邻之后还需定期发送整表吗？ | 说出与邻站发言人换、换 AS 路径、变化时增量更新 | bgp-basics | 并列要点 | 1(1.6s) → 2+3+4(6.4s) → 5 |  |
| 125 | bgp-speaker-figure.html | figure | BGP 发言人——跨自治系统的路由交换 | 对等体如何建立可靠会话？ | 沿 `art/network-bgp.svg` 指认 IGP 与 BGP 会话、TCP 179 | bgp-questions | network-bgp.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 126 | bgp-path.html | term | BGP 路径向量——AS 路径的通告 | 哪个路径属性有助于发现跨域环路？ | 解释通告时在路径前加自身 AS 号与防环作用 | bgp-speaker-figure | banner-bgp.svg | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4(6.4s) |  |
| 127 | bgp-encap.html | term | BGP 协议——TCP 连接与报文首部 | 通用首部的三个字段总长多少？ | 记住 TCP 179 与 19 B 通用首部 | bgp-speaker-figure | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 128 | bgp-messages.html | terms | BGP 报文——四种基本类型 | 如何撤销已通告的路径？ | 区分 OPEN、UPDATE、KEEPALIVE、NOTIFICATION | bgp-encap | 并列要点 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 129 | bgp-features.html | inquiry | BGP 策略——本地优先级 | 最短的 AS 路径一定入选吗？ | 先比较本地优先级 | bgp-path | 理由与结论 | 1(9s) → 2(6.5s) → 3(6.5s) → 4 |  |
| 130 | bgp-loop.html | practice | BGP 选路——环路与策略 | 策略优先级高就能绕过环路检查吗？ | 先排环，再比策略优先级 | bgp-path、bgp-features | nw-bgp.svg | 1(18s) → 2(6.5s) → 3(6.5s) → 4(6.5s) | 3 先排除返回本域的路由 |
| 131 | summary-09.html | map4 | BGP 协议——考点梳理 | BGP 为什么采用路径向量与策略路由，并在 TCP 上交换四种报文？ | 遮住分支，复述判据并解释一个易错点 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 132 | chapter-cover-10.html | divider | 路由协议比较 | RIP、OSPF 与 BGP 在作用范围、封装方式、度量和更新上如何区分？ | 先预测答案，章末按证据核对 |  | 引导问题 | 1(1.6s) → 2(2.3s) → 3 |  |
| 133 | chapter-10.html | map4 | 路由协议比较：本章思维导图 | 本章将用哪些依据回答引导问题？ | 依次指出 路由协议比较 的分支 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 134 | protocol-check.html | recall | 路由协议——封装字段识别 | 89、179、520 应分别在哪一层读？ | 指出字段与协议的对应关系 | 回访 rip-packet、ospf-encap、bgp-encap | 判据与迁移 | 1(13s) → 2(6.5s) → 3 | 2 核对数字所在的首部 |
| 135 | routing-compare.html | table3-4r | 路由协议——RIP、OSPF 与 BGP | 如何从交换范围区分三种协议？ | 从协议类型、算法度量、交换方式、封装四维比较 | protocol-check | banner-routing-compare.svg | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) |  |
| 136 | routing-encap.html | terms3 | 路由协议——报文封装层次 | 哪些报文需要传输层封装？ | 记住 RIP 用 UDP、OSPF 直接用 IP、BGP 用 TCP | routing-compare | banner-routing-encap.svg | 1(1.6s) → 2+3+4(6.4s) → 5(4.2s) |  |
| 137 | routing-metric.html | table | 路由协议——度量与交换范围对比 | 跳数与总代价会选出不同路径吗？ | 对比 RIP 跳数与 OSPF 链路代价、交换范围与收敛 | routing-compare | 同维度对照 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5 |  |
| 138 | routing-exam-points.html | inquiry | 路由协议——周期报文辨析 | 周期报文能唯一确定协议吗？ | 给出一个反例并补充判据 | routing-encap | 理由与结论 | 1(9s) → 2(6.5s) → 3(6.5s) → 4 |  |
| 139 | summary-10.html | map | 路由协议比较——考点梳理 | RIP、OSPF 与 BGP 在作用范围、封装方式、度量和更新上如何区分？ | 遮住分支，复述判据并解释一个易错点 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4 |  |
| 140 | chapter-cover-11.html | divider | IP 组播 | 一台主机向一组接收者发送数据时，组播地址怎样表示这一组，成员关系与转发路径又由谁管理？ | 先预测答案，章末按证据核对 |  | 引导问题 | 1(1.6s) → 2(2.3s) → 3 |  |
| 141 | chapter-11.html | map4 | IP 组播：本章思维导图 | 本章将用哪些依据回答引导问题？ | 依次指出 IP 组播 的分支 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 142 | transmission-modes.html | table3 | IP 传输方式——单播、广播与组播 | 三种交付方式的接收集合有什么区别？ | 从发送对象、地址类型、复制位置比较三种方式 | classful-de | 同维度对照 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5 |  |
| 143 | multicast-concept.html | term | IP 组播——一对多的高效传输 | 组播的共享链路需要传几份？ | 解释源只发一份、分叉处复制与组播路由器作用 | transmission-modes | nw-cast.svg | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4(6.4s) |  |
| 144 | multicast-address.html | term | IP 组播地址——D 类地址范围 | 哪些地址可以标识 IPv4 组播组？ | 记住 224.0.0.0～239.255.255.255 与只作目的地址 | multicast-concept | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 145 | multicast-mac.html | figure | 硬件组播——IP 组播到 MAC 映射 | 为什么网卡接收后还要核对组地址？ | 沿 `art/network-multicast-mac.svg` 指认 01-00-5E 与低 23 位映射 | multicast-address | network-multicast-mac.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 | 4 只保留组标识中的低位 |
| 146 | mac-check.html | practice | IPv4 组播——地址映射冲突 | 两个不同组地址能否映到同一 MAC？ | 按位保留低 23 位再核对 IP | multicast-mac | nw-mac.svg | 1(18s) → 2(6.5s) → 3(6.5s) → 4(6.5s) |  |
| 147 | igmp-role.html | term | IGMP 协议——本地组播成员管理 | 本地路由器需要知道所有成员数量吗？ | 说明 IGMP 只对本地局域网有效、协议号 2 | multicast-address | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 148 | igmp-stages.html | terms2 | IGMP 成员关系——报告与查询 | 报告与查询各由谁发起？ | 区分主机主动报告与路由器周期探询 | igmp-role | 并列要点 | 1(1.6s) → 2+3(6.4s) → 4 |  |
| 149 | multicast-routing-tree.html | term | 组播路由——组播转发树的构造 | 多个接收点如何共享上游链路？ | 指出分叉点与树根 | multicast-concept | 定义与例证 | 1(1.6s) → 2(6.4s) → 3(6.4s) → 4 |  |
| 150 | multicast-routing-methods.html | terms2 | 组播路由——源树与共享树 | 源树与共享树如何区分？ | 指出根与共享范围 | multicast-routing-tree | 并列要点 | 1(1.6s) → 2+3(6.4s) → 4 |  |
| 151 | igmp-vs-routing.html | table | 组播协议——IGMP 与组播路由协议 | 发现成员后还需要谁计算跨网路径？ | 对比作用范围、主要任务与实现方式 | igmp-role、multicast-routing-methods | 同维度对照 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5 |  |
| 152 | summary-11.html | map5 | IP 组播——考点梳理 | 组播地址与 IGMP 如何确定本地有哪些组需要接收数据，组播路由怎样构造转发树？ | 遮住分支，复述判据并解释一个易错点 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5(3.3s) → 6 |  |
| 153 | chapter-cover-12.html | divider | 移动 IP 与网络设备 | 主机搬到另一个网络后，原来的 IP 地址还能收到数据报吗？路由器又怎样完成查表与转发？ | 先预测答案，章末按证据核对 |  | 引导问题 | 1(1.6s) → 2(2.3s) → 3 |  |
| 154 | chapter-12.html | map4 | 移动 IP 与网络设备：本章思维导图 | 本章将用哪些依据回答引导问题？ | 依次指出 移动交付 的分支 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5 |  |
| 155 | mobile-concepts.html | terms5 | 移动 IP——五个基本概念 | 哪个地址表示身份，哪个反映位置？ | 区分移动结点、归属代理、外部代理、永久地址、转交地址 | ipv6-transition | banner-mobile-ip.svg | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7(4.2s) |  |
| 156 | mobile-figure.html | figure | 移动 IP 通信——归属网络与外部网络 | 报文怎样到达外部网络？ | 沿 `art/network-mobile-ip.svg` 指认归属网络、外部网络、隧道与注册 | mobile-concepts | network-mobile-ip.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 157 | mobile-flow.html | flow | 移动 IP 通信——获取转交地址到交付 | 注册完成后由谁封装，谁解封？ | 按获取转交地址、注册、隧道转发、外部交付复述 | mobile-figure | 流程判据 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5 |  |
| 158 | tunnel-check.html | recall | 移动 IP——隧道内外层目的地址 | 跨网漫游时哪个地址发生改变？ | 从隧道出口倒推两层首部 | 回访 ipv6-transition、mobile-figure | 判据与迁移 | 1(13s) → 2(6.5s) → 3 | 2 从内层终点移到隧道出口 |
| 159 | router-figure.html | figure4 | 路由器——组成部件与分组转发路径 | 哪个部件负责选路，哪个部件传送分组？ | 沿 `art/network-router.svg` 指认处理机、路由表、转发表、端口与交换结构 | sdn | network-router.svg | 1+2(1.8s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6(4.2s) → 7 |  |
| 160 | router-ports.html | terms3 | 路由器——输入端口、交换结构与输出端口 | 哪些位置可能排队或丢包？ | 说明各部件职责与队列溢出丢包 | router-figure | banner-router-ports.svg | 1(1.6s) → 2+3+4(6.4s) → 5(4.2s) |  |
| 161 | routing-vs-forwarding.html | table | 路由选择与分组转发——两个过程的区别 | 控制平面与数据平面的工作依据有何不同？ | 从依据、工作内容、实现方式区分控制与执行 | router-ports | 同维度对照 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5 |  |
| 162 | routing-table-term.html | terms2 | 路由表与转发表——表项与关系 | 为什么两张表的表项可以不同？ | 比较两者表项并说明转发表由路由表派生 | routing-vs-forwarding | 并列要点 | 1(1.6s) → 2+3(6.4s) → 4 |  |
| 163 | layer-devices.html | table3-4r | 网络层设备——集线器、网桥与路由器 | 三个设备按什么依据转发？ | 核对工作层次、冲突域和广播域 | router-figure | 同维度对照 | 1(1.6s) → 2(4.2s) → 3(4.2s) → 4(4.2s) → 5(4.2s) → 6 |  |
| 164 | forwarding-practice.html | practice | 分组转发——直接交付与默认网关判断 | .190 和 .200 在主机的直连范围内吗？ | 判断 192.168.1.130/26 发往 .190 与 .200 的路径 | arp-cases、routing-table-term | 独立答案与验算 | 1(18s) → 2(6.5s) → 3(6.5s) → 4 |  |
| 165 | joint.html | practice | 跨网转发——前缀、帧与跳数 | 给出路由和 TTL，如何填写出口帧？ | 联立查表、地址解析与 TTL 递减 | longest-prefix-example、arp-cases、routing-table-term | nw-joint.svg | 1(18s) → 2(6.5s) → 3(6.5s) → 4(6.5s) | 3 从命中前缀查下一跳 |
| 166 | summary-12.html | map5 | 移动 IP 与网络设备——考点梳理 | 移动 IP 如何把数据报转交到外部网络，路由器又怎样完成查表与分组转发？ | 遮住分支，复述判据并解释一个易错点 |  | 导图分支 | 1(1.6s) → 2(3.3s) → 3(3.3s) → 4(3.3s) → 5(3.3s) → 6 |  |
| 167 | end.html | end | 网络层——综合计算与转发自测 | 如何用边界、长度守恒与最长匹配验算三题？ | 独立完成子网划分、分片、最长前缀匹配三题并验算 |  | 三题答题纸 | 1(1.6s) → 2 |  |

## 先修边界修订（2027-01-02）

按 AGENTS.md「先修边界」与内容规范第 11 节逐页回查术语第一次出现的位置，只改页面文字与图注，未增删页面、未改文件名与步骤钩子。主要调整：

- 导入与总览：`concept` 首次给出「目的 IP」「目的 MAC」的含义并注明 NAT 第 2 章细讲；总览与章首导图把纯缩写改为「中文功能 + 缩写」；`frame-hop` 给网关、下一跳、地址转换补一句定位。
- 第 1 章：`network-functions` 定义 IP；`sdn` 补控制平面/数据平面与南北向接口的说明；`protocol-stack`、`ipv4-fields-a/b`、`protocol-numbers`、`fragmentation` 对 ICMP、IGMP、TCP、UDP、OSPF、IPv6 等以后才学的协议只给一句话功能并写明第几章细讲；`ipv4-header` 不再提前断言首部检验和与 TTL 的结论，改为说明后页逐个展开。
- 第 2 章：`ipv4-address`、`classful-address`、`classful-de`、`special-addresses`、`private-address` 对单播、组播、斜线前缀写法、默认表项等提前出现的说法补白话解释或改写为不依赖后续记法；`nat-figure`、`nat-example` 首次使用端口号时说明它属于传输层、后续细讲；`summary-02` 不再使用「前缀」「子网广播」等后续章节用语。
- 第 3 章：`subnet-need`、`subnet-count` 去掉「地址块」「普通广播子网」等未讲术语；`longest-prefix` 首次出现路由表项时补一句定位，并解释默认路由；`subnet-forward`、`lpm-check` 对报错（ICMP）与转发表补一句话说明。
- 第 4 章：章封面问题改为现象式提问；`arp-figure`、`icmp-figure` 给协议中文全称；`dhcp-term` 首次提到 UDP、端口与 DNS 时给出简明说明；`icmp-no-send`、`icmp-error-data` 去掉「端口和序号」等未学细节。
- 第 5–12 章：`ipv6-need`、`ipv6-features`、`ipv6-types` 去掉服务质量、前缀通告、路由度量等未讲说法；`routing-static-dynamic` 首次出现收敛时间时给释义；`routing-dv-ls` 对洪泛与 Bellman-Ford/Dijkstra 等名字说明身份；`dv-vector-example`、`as-concept`、`routing-table-basic` 注明 RIP 上限、IGP/EGP/BGP、转发表将后文细讲；`rip-basics`、`rip-questions`、`ospf-basics`、`bgp-basics`、`bgp-questions` 补全称并去掉提前使用的术语；`chapter-cover-11`、`chapter-cover-12` 与 `multicast-routing-tree/methods`、`mobile-concepts`、`router-figure` 等页对组播、共享树、绑定、交叉开关等补白话定位；`summary-09` 统一写「本地优先级」。

## 知识点承接与图例举例修订（2027-01-02）

按 AGENTS.md「知识点承接与图例举例」与内容规范第 12 节逐页补齐遗留问题承接并检查图例数值，未增删页面、未改文件名与步骤钩子：

- 承接问题：全部 98 个新知识页（`term` 24、`terms*` 28、`figure*` 21、`table*` 12、`flow`/`steps*` 6、`formula*` 1、`inquiry*` 5、`concept` 1）中，除 `concept` 与 `inquiry*` 写在段首外，其余 92 页在 `h1` 下写入 `<p class="precede" data-step="1" data-anim="up"><b>承接问题</b>…</p>`，用一句话回扣上一页遗留的局限、矛盾或缺失条件；例如 `frame-hop` 先问“上一页说要互连异构网络，跨链路时地址怎么变？”。练习、例题、回忆、导图与总结页不加强制承接。
- 图例数值：为 15 张偏抽象的图解补上合理且前后一致的地址、编号与数值，包括 `banner-arp`（192.168.1.10/20/30 与 MAC）、`arp`（补全主机 B 的 MAC 与主机 C 地址）、`banner-mobile-ip`（131.8.6.7 与 15.5.6.7）、`nw-cast`（源 198.51.100.10、组播组 239.1.1.1）、`nw-ospf`（区域 0.0.0.1、路由器 R1）、`nw-rip`（R2 通告 16、R3 通告 5、网络 10.2.0.0/16）、`nw-scope`（203.0.113.0/24）、`nw-sdn`（192.168.1.10 → 203.0.113.5）、`banner-bgp`（203.0.113.0/24）、`network-bgp`（N1–N4 的具体网段）、`banner-ospf-area`（其他 AS 65010）、`banner-network-router` 与 `network-router`（192.168.1.10、203.0.113.0/24、10.0.0.0/8 → 192.168.1.1）、`network-rip-slow`（网 1 为 192.168.1.0/24）、`nw-mask`（原前缀 192.0.2.0/24）。同步更新对应页 `alt`、`figcaption` 与练习 `rip-fail` 的题干和答案。
- 模板与样式：上述 23 个新知识类母版加入可选 `承接问题` 栏位，`scripts/template.js` 允许整行省略，新增 `src/slides.css` 的 `.precede` 样式与 `term`/`terms`/`figure`/对比表/流程/公式布局适配；原有 5 份文稿无承接栏的页面仍按原结构校验。
- 停留时间：含承接栏的 92 个新知识页首组停留由 1.6 / 1.8 s 统一调到 4.2 s，留出读承接句的时间；`concept` 与 `inquiry*` 页原有停留已足够，未改。


## 路由表图解修订（2027-01-02）

针对 RIP 一章只用文字叙述更新过程、没有画出路由表的问题，新增两页并以路由表重绘相关图示，未改原有文件名与步骤钩子：

- 新增第 98 页 `rip-table`：用 R1—R2—R3 拓扑与 R1 路由表三行（192.168.1.0/24 为 1/直接、192.168.2.0/24 为 2/R2、192.168.3.0/24 为 3/R2）说明目的网络、距离、下一跳三列。
- 新增第 103 页 `rip-update-table`：把 `rip-update-example` 的 R6 例题改写为 10.1.0.0/16、10.2.0.0/16、10.3.0.0/16 三个具体前缀，并用旧表、R4 通告（含 +1 候选）、新表三列对照。
- `dv-algorithm` 增加 `banner-rip-update.svg`（10.8.0.0/16 原 4/R3，R2 通告 2，加 1 得 3，改为 3/R2）；`rip-update-example` 增加 `banner-rip-result.svg` 展示 R6 新表三行。
- 重绘 `network-rip-slow.svg`，把 R1、R2 的距离状态改为两张路由表的 192.168.1.0/24 表项变化（R1：1/直接→16/—→3/R2→3→5→…→15→16；R2：2/R1→2/R1→4/R1→4→6→…→14→16）；重绘 `nw-rip.svg`，把 `rip-fail` 的 10.2.0.0/16 表项画成 4/R2 → 16/— → 6（5+1）/R3。
- 同步更新 `docs/sources/diagrams.md` 登记；现共 167 页、65 页插图。
