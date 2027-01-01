# 计网理论总复习（review，137 页）

正式文稿，分类 `计网`，目录 `content/review`。内容依据源博客《计网理论总复习》所用版本 `f9ad437`（按习题课顺序重组）逐节重排为 7 章 137 页：概述与体系结构 → 数据通信基础与物理层 → 数据链路层 → 网络层 → 传输层 → 应用层 → 解题方法与易错点速查。每章按“章封面 → 本章思维导图 → 正文 → 章末总结”组织，正文按知识点自然点数选配版式，全稿用圈、框、下划线、着重号与色块标注重点；正文覆盖新版速查表的 16 类题型（时延与分组交换、奈氏与香农、CRC、CSMA/CD、子网与广播地址、路由聚合、最长前缀匹配、帧解析、TCP 序号与确认、TCP 窗口、RIP、DNS、协议接口与服务、数据链路可靠传输、NAT 与私有地址、应用层协议与端口）。面向已学完一轮、准备期末的初学者，建议按 01～07 顺序通读；第七章先独立答题，末页再换条件复测。学完应能：口述五层各自解决的问题；独立完成 16 类题型中的计算与分析；说出常用协议、层次与端口。

## 温习路线与课堂安排

假设已学过五层模型，能读二进制并做基本单位换算。沿用原稿公开范围和本地素材，建议分两次各约 90 分钟复习。18 道例题的自动停顿只供读题和选择方法，独立笔算请切到点击模式。连续阅读时先遮住答案。

原 132 个文件保持相对顺序。应用层综合例题前插入一次地址判断。原末页三题移至第七章速查表之前，另用一道时延反例回访首章。末页再更换条件，检查是否能迁移。先修与回访按文件短名记录。

| 章 | 章首问题 | 章末验收 |
| --- | --- | --- |
| 概述与体系结构 | 同一条链路上，发送速率翻倍，最后一位到达的时间也会减半吗？ | 沿时间轴分别标出发完和到达，指出不随发送速率变化的部分。 |
| 物理层 | 带宽、码元状态数和信噪比都已知，怎样判断哪项限制了数据率？ | 先换算信噪比，再比较两个上限，改变状态数后重新判断。 |
| 数据链路层 | 收到一帧数据，怎样辨认帧边界、检查差错，再判断是否需要重传？ | 先去填充，再验余数，最后按协议说明哪些帧需要重发。 |
| 网络层 | 向另一个子网发包，怎样确定下一跳？第一帧的目的 MAC 属于谁？ | 按掩码判网段，查路由，再用 ARP 找到下一跳。 |
| 传输层 | TCP 中间丢了一段，接收方会确认到哪里？发送方还能发多少数据？ | 找第一个缺失字节，比较两个窗口，再扣除在途数据。 |
| 应用层 | 从输入网址到收到网页，谁解析域名，谁建立连接，谁返回页面？ | 写出 DNS、TCP 和 HTTP 的先后关系，区分网关地址和服务器端口。 |
| 解题方法与易错点 | 看到窗口、地址或时延，怎样从题设判断该用哪条规则，并验算结果？ | 先独立解三道题，再用单位、方向和边界解释答案。 |

## 分步与停顿

点击演示时，先让学习者说出下一步的预测。自动模式的秒数只用于当前页，翻页由读者决定。章末图先留 10 秒，先核对章首问题，再补其他分支。每题读题和推导的停顿见下表。图解的图内步骤另计，未指定分组的图沿用原顺序。

| 页 | 先看什么 | 何时继续 |
| --- | --- | --- |
| 14～18 | 先认 OSI 的层，再看 TCP/IP 怎样合并。数据单元按发送端自上而下摆放。 | 能从报文说到比特，并指出在哪一层加入端口。 |
| 20～23 | 先跟首组走完，再看后续组到达间隔。时延页先分清计时终点，再成对展示变量。 | 能分别用净荷和整包长度计算，不把提速套到传播时延。 |
| 28～33 | 对着方向箭头说双工方式。先分清状态数与信噪比，再对照两式。 | 只改变状态数时能说出哪条上限不变。 |
| 45～59 | 原串与定界符先出现，标出冲突位置再插零。CRC 先确定余数宽度，交换机按学习、查表、转发显示。 | 能反向去填充，或指出未知目的地址时的出口。 |
| 68～84 | 首部逐行读。子网页给出末字节后留 7 秒再显示按位与。ARP 先放主机，后发请求并区分应答方。 | 能独立选出下一跳并解释 MAC 的来源。 |
| 97～110 | 每条握手报文后先读状态，留 6 秒预测下一个确认号。挥手时分开两个方向的关闭。 | 能指出失序时的确认边界，区分窗口上限与可用量。 |
| 113～125 | DNS 按询问对象分段，邮件按收发方更替分段。做网页题前先检索地址规则。 | 能解释网关与服务器为什么同时出现在发送过程里。 |
| 128～137 | 先用 3 题定位错因，再用时延反例检查条件。速查结束后重做变式。 | 错题回看原页，能用改变后的题设重新推导才结束。 |

## 页表

| 页 | 文件 | 标题 | 要回答的问题 | 先修或回访 | 证据与学习动作 | 母版 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | cover.html | 计网理论总复习 | 从一根跳线能辨认哪些设备？ | — | 观察机柜跳线实拍，说出这一路数据要经过哪些设备 | cover |
| 2 | journey.html | 数据跨网络的传输过程 | 消息怎样从手机到达对方？ | — | 据手机聊天照片口述一条消息下行的五层接力 | concept |
| 3 | map.html | 计算机网络知识结构总览 | 遇到错题应回哪一章？ | — | 沿分支定位七章内容与 16 类题型 | map |
| 4 | chapter-cover-01.html | 概述与体系结构 | 同一条链路上，发送速率翻倍，最后一位到达的时间也会减半吗？ | — | 先说出预测，保留理由 | divider |
| 5 | divider-01.html | 概述与体系结构：本章思维导图 | 哪一步决定发完，哪一步决定到达？ | — | 按分支自问，标记没有把握的判断 | map4 |
| 6 | network-definition.html | 网络的定义与组网必需设备 | 互连和自治分别指什么？ | — | 说出互连与自治的含义，指出组网必需的三类设备和网络打印机的例外 | terms3 |
| 7 | network-parts.html | 网络的组成：硬件、软件与协议 | 哪些要素共同保证通信？ | 先修 network-definition | 从硬件、软件与协议三要素说出网络的组成部分 | terms3 |
| 8 | network-edge-core.html | 网络的组成：边缘部分与核心部分 | 谁提出请求，谁转发分组？ | 先修 network-parts | 区分边缘部分与核心部分的分工，并各配一个生活实例 | table |
| 9 | network-subnets.html | 网络的组成：资源子网与通信子网 | 按资源和通信职能怎样划分？ | 先修 network-parts | 区分资源子网与通信子网，说明“货”与“路”的分工 | table |
| 10 | network-coverage.html | 网络的分类：按覆盖范围 | 覆盖范围怎样影响分类？ | 先修 network-definition | 按覆盖范围比较 PAN、LAN、MAN、WAN，记住最基本的两种 | table4 |
| 11 | network-transmission.html | 网络的分类：按传输技术 | 谁能收到发送的数据？ | 先修 network-definition | 按传输技术区分广播式网络与点对点网络，各举一例 | table |
| 12 | network-usage.html | 网络的分类：按使用者 | 校园网按使用者怎么分？ | 先修 network-definition | 按使用者区分公用网与专用网，判断校园网属于哪类 | table |
| 13 | network-topology.html | 网络的分类：按拓扑结构 | 链路怎样连接各个结点？ | 先修 network-definition | 按拓扑结构辨认总线型、星型、环型、树型与网状网络 | terms5 |
| 14 | osi.html | 网络体系结构——OSI 与 TCP/IP | 七层怎样对应到四层？ | — | 把 OSI 七层折叠到 TCP/IP 四层 | figure |
| 15 | osi-roles.html | 体系结构——OSI 各层职责与数据单元 | 每层处理什么数据单元？ | 先修 osi | 按职责与数据单元区分 OSI 七层，记住路由器覆盖下三层 | figure |
| 16 | protocol-service.html | 体系结构——协议、接口与服务 | 哪些关系是水平的，哪些是垂直的？ | 先修 osi-roles | 对照三列表格说出协议、接口、服务的关系方向与区别，记住四类服务原语 | table3 |
| 17 | protocol-three.html | 体系结构——协议的三要素 | 格式、含义与时序分别由什么约束？ | 先修 protocol-service | 为语法、语义、时序各举一个协议例子 | terms3 |
| 18 | pdu.html | 体系结构——协议数据单元 | 封装时各层的数据单元叫什么？ | 先修 osi-roles | 按“报文→报文段/用户数据报→分组→帧→比特”复述封装顺序 | terms5 |
| 19 | switching.html | 交换方式——电路、报文与分组交换 | 哪种交换方式允许分组接续转发？ | 回访 network-edge-core | 用包车、整车、快递小包类比三种交换，记住虚电路例外 | table3 |
| 20 | pipeline.html | 交换与性能——分组交换流水线 | 首组和后续组各需多久？ | 先修 switching | 在流水线时序图上数 4 组 3 段的总时延（n + k − 1）T | figure |
| 21 | pipeline-example.html | 交换与性能——分组交换流水线时延 | 首部占用会怎样影响分组数？ | 先修 pipeline | 先独立算 980000 B 文件的时延，再核对 80.16 ms。读题、分析、推导各留 22、9、10 秒 | example |
| 22 | delay.html | 性能指标——发送时延与传播时延 | 发完与到达的计时终点有何不同？ | — | 说出发送时延与传播时延各自受什么影响 | formula |
| 23 | metrics.html | 网络性能的六项指标 | 速率、吞吐量和时延怎样区分？ | 先修 delay | 用六项指标区分“能力、实际、一个来回、管中比特” | terms6 |
| 24 | summary-01.html | 概述与体系结构——考点梳理 | 提速能缩短哪一项？ | 回访 protocol-service、pipeline、delay | 先回忆，再逐枝核对。沿时间轴分别标出发完和到达，指出不随发送速率变化的部分。 | map5 |
| 25 | chapter-cover-02.html | 物理层 | 带宽、码元状态数和信噪比都已知，怎样判断哪项限制了数据率？ | — | 先说出预测，保留理由 | divider |
| 26 | divider-02.html | 物理层：本章思维导图 | 算上限前先读哪些条件？ | — | 按分支自问，标记没有把握的判断 | map6 |
| 27 | datacom-basics.html | 数据通信基础——基本术语 | 码元与比特怎样换算？ | 回访 metrics | 沿“源点→发送器→信道→接收器→终点”说出码元与比特率的关系 | terms6 |
| 28 | duplex.html | 通信方式——单工、半双工与全双工 | 同一时刻可以双向发送吗？ | 先修 datacom-basics | 用广播、对讲机、共享以太网、电话区分三种通信方向 | figure |
| 29 | nyquist.html | 数据率上限——奈氏准则 | 无噪声时状态数怎样影响极限速率？ | 先修 datacom-basics | 说出奈氏准则中 2W 与 log₂V 各管什么 | formula |
| 30 | shannon.html | 数据率上限——香农定理 | 分贝值怎样代入香农公式？ | 先修 datacom-basics | 用 10^(dB/10) 做 dB 与 S/N 的换算 | formula |
| 31 | theorem-table.html | 数据率上限——奈氏与香农对比 | 何时要同时比较两个上限？ | 先修 nyquist、shannon | 判断何时取奈氏、何时取香农、为何取小 | table |
| 32 | both-example.html | 奈氏与香农——双重约束例题 | 两项约束中哪一项更紧？ | 先修 theorem-table | 独立完成 50 kHz、8 状态、20 dB 的双重约束题。读题、分析、推导各留 18、9、10 秒 | example |
| 33 | encoding-modulation.html | 数据通信基础——编码与调制 | 从哪里读出比特和时钟？ | 先修 datacom-basics / 回访 nyquist | 比较 NRZ、RZ、曼彻斯特、差分曼彻斯特与 QAM，说出每码元携带比特数 | terms6 |
| 34 | media.html | 传输媒体：双绞线、同轴电缆、光纤与无线 | 如何按距离与环境选择介质？ | — | 从介质、速率、抗干扰与场景比较四种传输介质 | table4-4r |
| 35 | phy-interface.html | 物理层接口——四项特性 | 接口的四种特性分别规定什么？ | 先修 media | 区分物理层接口的机械、电气、功能、过程四项特性 | terms |
| 36 | phy-devices.html | 物理层设备——中继器与集线器 | 中继器和集线器能隔离冲突吗？ | 先修 phy-interface | 说明中继器与集线器的工作层次、冲突域与广播域 | table |
| 37 | multiplex.html | 信道复用——频分、时分、波分与码分 | 多个用户分别共享什么资源？ | — | 在四联图中说出 FDM、TDM、WDM、CDMA 的区别 | figure4 |
| 38 | broadband.html | 宽带接入——四种接入方式 | 不同宽带接入用哪种介质？ | 先修 media、multiplex | 比较 xDSL、HFC、FTTH 与无线接入的介质与局限 | table4-4r |
| 39 | summary-02.html | 物理层——考点梳理 | 改变码元状态数后先重算哪项？ | 回访 both-example、encoding-modulation、multiplex | 先回忆，再逐枝核对。先换算信噪比，再比较两个上限，改变状态数后重新判断。 | map5 |
| 40 | chapter-cover-03.html | 数据链路层 | 收到一帧数据，怎样辨认帧边界、检查差错，再判断是否需要重传？ | — | 先说出预测，保留理由 | divider |
| 41 | divider-03.html | 数据链路层：本章思维导图 | 从比特流到一帧要做哪些判断？ | — | 按分支自问，标记没有把握的判断 | map6 |
| 42 | dl-functions.html | 数据链路层的五项功能 | 链路层解决哪些相邻传输问题？ | 回访 osi-roles、pdu | 说出链路层的五项功能，区分链路与数据链路，理解以太网只检错不重传 | terms5 |
| 43 | dl-services.html | 数据链路层——三类服务 | 三类服务怎样组合连接与确认？ | 先修 dl-functions | 比较数据链路层三类服务，判断链路是否可靠 | table3 |
| 44 | framing-methods.html | 帧定界与透明传输——四种方法 | 数据与定界符怎样区分？ | 先修 dl-functions | 比较字符计数、字符填充、零比特填充、违规编码四种成帧方法 | terms |
| 45 | framing.html | 封装成帧与零比特填充 | 为什么连续五个 1 后要插 0？ | 先修 framing-methods | 在图上指出帧定界标志与插入的 0 | figure |
| 46 | bit-stuffing-example.html | 封装成帧——零比特填充例题 | 哪些 0 是新插入的？ | 先修 framing | 独立写出 01111100111111010 的填充结果。读题、分析、推导各留 16、9、10 秒 | example |
| 47 | error-detect.html | 差错检测——三种检错方法 | 什么差错可能漏检？ | — | 比较奇偶校验、CRC 与校验和的检错能力 | terms3 |
| 48 | crc.html | 差错检测——CRC 模 2 除法 | 如何确定除数和余数位数？ | 先修 error-detect | 在图上跟一遍 7 步模 2 除法，指出余数 0100 | figure |
| 49 | crc-example.html | 差错检测——CRC 码字计算 | 怎样独立验算码字？ | 先修 crc | 独立完成 CRC 码字计算并说明接收端如何判错。读题、分析、推导各留 24、9、10 秒 | example |
| 50 | dl-flow-control.html | 流量控制——停止等待、GBN 与 SR | 丢一帧后哪些帧需要重传？ | 回访 dl-services | 比较停止-等待、GBN、SR 的窗口、确认与重传 | table3-4r |
| 51 | reliable-arq.html | 可靠传输——确认、重传与 ARQ | 怎样识别重复帧与确认丢失？ | 先修 dl-flow-control | 说出确认、超时重传、序号与 ARQ 的作用 | terms |
| 52 | csma-family.html | 介质访问控制——CSMA 与令牌环 | 检测冲突和避免冲突有何差异？ | — | 比较 ALOHA、CSMA、CSMA/CD、CSMA/CA 与令牌环，解释无线为何不用 CD | terms5 |
| 53 | csmacd.html | 介质访问控制——CSMA/CD 工作过程 | 发送方最迟何时发现碰撞？ | 先修 csma-family / 回访 duplex | 复述 CSMA/CD 先听、边发边听、冲突停发、随机重发 | figure4 |
| 54 | min-frame.html | CSMA/CD——最小帧长 | 争用期为何影响最短帧长？ | 先修 csmacd / 回访 delay | 解释最短帧长为何等于 R × 2τ | formula |
| 55 | min-frame-example.html | 最小帧长——1 km 总线例题 | 往返时间内能发送多少字节？ | 先修 min-frame | 先算 τ = 5 μs 与 2τ，再核对 1250 B。读题、分析、推导各留 20、9、10 秒 | example |
| 56 | lan-ieee802.html | 局域网——IEEE 802 标准与子层 | 局域网标准对应哪些子层？ | — | 说出 LLC 与 MAC 子层分工及 802.3/802.11/802.1Q | terms6 |
| 57 | ethernet-frame.html | 以太网——帧结构与 MAC 地址 | 从哪一字节开始读 IP？ | 先修 lan-ieee802 / 回访 crc、min-frame | 在帧结构图上指认 14 B 首部、46～1500 B 数据、4 B FCS 与 48 bit MAC | figure4 |
| 58 | ip-vs-mac.html | IP 地址与 MAC 地址 | 每次重新封帧改哪个地址？ | 回访 pdu | 说明跨网段时目的 IP 不变、目的 MAC 逐跳更换 | table |
| 59 | switch.html | 交换机与转发——自学习与转发 | 交换机学哪个地址、查哪个地址？ | 先修 ethernet-frame、ip-vs-mac | 沿图说出交换机学习源 MAC、查表、泛洪的流程 | figure |
| 60 | lan-devices.html | 数据链路层设备——网桥、交换机与集线器 | 哪些设备划分冲突域或广播域？ | 先修 switch | 按“看电、看 MAC、看 IP”区分集线器、网桥与交换机，说明 VLAN 与广播风暴 | table3-4r |
| 61 | ppp.html | PPP 协议——五个特点 | PPP 提供哪些功能？ | 回访 framing-methods、crc | 说出 PPP 的五项特点：点对点、面向字节、多协议、同步异步、不可靠 | terms5 |
| 62 | ppp-states.html | PPP 协议——六个工作阶段 | 链路建立后何时可以传网络层数据？ | 先修 ppp | 按六阶段复述 PPP 建链、鉴别、配网络层与释放链路 | steps6 |
| 63 | summary-03.html | 数据链路层——考点梳理 | 检错后能否直接推断会重传？ | 回访 bit-stuffing-example、crc-example、dl-flow-control、ethernet-frame | 先回忆，再逐枝核对。先去填充，再验余数，最后按协议说明哪些帧需要重发。 | map6 |
| 64 | chapter-cover-04.html | 网络层 | 向另一个子网发包，怎样确定下一跳？第一帧的目的 MAC 属于谁？ | — | 先说出预测，保留理由 | divider |
| 65 | divider-04.html | 网络层：本章思维导图 | 找到下一跳要按什么顺序查？ | — | 按分支自问，标记没有把握的判断 | map4 |
| 66 | network-functions.html | 网络层——基本功能与数据报服务 | 路由选择和转发如何分工？ | 回访 osi-roles、ip-vs-mac | 说出网络层三项功能与 IP 数据报服务特点 | terms3 |
| 67 | datagram-vc.html | 网络层服务——数据报与虚电路 | 数据报与虚电路是否预先建路？ | 先修 network-functions | 用寄平信与约专线类比数据报与虚电路服务 | table |
| 68 | ipv4-header.html | IPv4——IP 数据报首部 | 三个长度与偏移量各用什么单位？ | 先修 datagram-vc | 在首部图上指认 TTL、协议、总长度、片偏移 | figure4 |
| 69 | fragment-example.html | IPv4——分片计算与片偏移 | 非末片为什么要向下对齐？ | 先修 ipv4-header | 独立完成 320 B 数据报按 MTU 120 B 的分片并核对片偏移。读题、分析、推导各留 25、9、10 秒 | example |
| 70 | frame-parse-example.html | IP 数据报解析——逐层剥离与字段定位 | 如何定位协议和目的端口？ | 先修 ipv4-header / 回访 ethernet-frame | 用帧解析图定位 N 与 T 偏移，读出目的 MAC、目的 IP 与 UDP。读题、分析、推导各留 32、14、16 秒 | example |
| 71 | ipv4-class.html | IPv4 地址分类 | 如何由高位判断地址类别？ | — | 看第一个字节判断 A/B/C/D/E 类与默认掩码 | table4 |
| 72 | special-ip.html | 五种特殊 IP 地址 | 哪些地址不能作普通主机地址？ | 先修 ipv4-class | 给五种特殊 IP 地址各配一个使用场景 | terms5 |
| 73 | network-broadcast.html | IPv4 地址——网络地址与直接广播地址 | 主机位全零或全一表示什么？ | 先修 ipv4-class | 区分网络地址与直接广播地址，理解可用主机数为何减 2 | terms2 |
| 74 | subnet-mask.html | 子网划分——子网掩码与按位与 | 掩码怎样保留网络前缀？ | 先修 network-broadcast | 在图上跟着 72 AND 192 = 64 算一遍 | figure |
| 75 | subnet-example.html | 子网划分——子网地址与广播地址 | 如何核对可用地址的上下界？ | 先修 subnet-mask | 独立算出 202.168.12.72/26 的网段与主机数。读题、分析、推导各留 18、9、10 秒 | example |
| 76 | subnet-formula.html | 子网划分——子网数与可用主机数 | 借位对容量有何影响？ | 先修 subnet-mask | 分清借位 n、剩余主机位 h 与减 2 的来历 | formula |
| 77 | vlsm-example.html | 子网划分——按主机数规划子网 | 先给哪个部门分地址？ | 先修 subnet-formula | 按 90、60、50 台从大到小分配 /25 与 /26。读题、分析、推导各留 28、9、10 秒 | example |
| 78 | vlsm-expand-example.html | 子网划分——扩容与调整 | 新增主机后哪一块装不下？ | 先修 vlsm-example | 处理新增 4 台与增至 500 台的扩容，说明 NAT 方案。读题、分析、推导各留 28、9、10 秒 | example |
| 79 | aggregation.html | 转发与聚合——路由聚合 | 哪些连续地址块可以合并？ | 先修 subnet-mask | 把四个 /21 写成二进制找公共前缀 | figure |
| 80 | aggregation-example.html | 路由聚合——八个 C 类最大聚合 | 起点不对齐时怎样拆块？ | 先修 aggregation | 注意 130 不能对齐 8，必须拆成 /23、/22、/23。读题、分析、推导各留 24、9、10 秒 | example |
| 81 | forward-steps.html | 分组转发——路由器转发四步 | 多条路由命中时怎样取舍？ | 先修 subnet-mask | 复述最长前缀匹配的四步，说出默认路由的兜底 | flow |
| 82 | lpm-example.html | 最长前缀匹配——下一跳选择 | 每个目的地址发给谁？ | 先修 forward-steps | 按块大小 64 划范围，识别 40.66 的陷阱。读题、分析、推导各留 30、9、16 秒 | example |
| 83 | nat.html | NAT——私有地址与地址转换 | 共享公网地址时怎样区分主机？ | 先修 special-ip | 说出三段私有地址、NAT/NAPT 转换流程与校验和更新 | terms6 |
| 84 | arp.html | ARP——广播请求与单播应答 | 跨网段时 ARP 要查谁？ | 先修 subnet-mask、forward-steps / 回访 ip-vs-mac | 描述 ARP 广播请求、单播应答、写入缓存的过程 | figure |
| 85 | igp-egp.html | 路由协议——IGP 与 EGP 分类 | 自治系统内外各用什么协议？ | — | 区分 IGP 与 EGP，记住 RIP/UDP 520、OSPF/IP 89、BGP/TCP 179 | table |
| 86 | routing-compare.html | 路由协议——距离向量与链路状态 | 两类算法交换什么信息？ | 先修 igp-egp | 比较距离向量“告诉邻居”与链路状态“告诉全网” | table-4r |
| 87 | rip-example.html | 路由协议——RIP 路由表更新 | 相同下一跳的距离变大怎么办？ | 先修 routing-compare | 独立完成 A 表经 C 的更新，解释 F 为何不变。读题、分析、推导各留 25、9、10 秒 | example |
| 88 | icmp.html | ICMP——差错报告与询问报文 | 哪些情况会收到差错报告？ | — | 说出 ICMP 五类差错报告与询问报文，解释 ping 与 traceroute | terms6 |
| 89 | summary-04.html | 网络层——考点梳理 | 第一跳的 MAC 和目的 IP 各指谁？ | 回访 fragment-example、subnet-example、lpm-example、arp | 先回忆，再逐枝核对。按掩码判网段，查路由，再用 ARP 找到下一跳。 | map6 |
| 90 | chapter-cover-05.html | 传输层 | TCP 中间丢了一段，接收方会确认到哪里？发送方还能发多少数据？ | — | 先说出预测，保留理由 | divider |
| 91 | divider-05.html | 传输层：本章思维导图 | 哪些字段决定确认与发送？ | — | 按分支自问，标记没有把握的判断 | map5 |
| 92 | transport-functions.html | 传输层的四项功能 | 传输层如何区分主机上的进程？ | 回访 protocol-service、pdu | 说出传输层的四项功能，区分复用与分用，理解套接字 | terms |
| 93 | ports.html | 传输层——端口号分类与范围 | 端口怎样与地址配合？ | 先修 transport-functions | 记住三档端口范围并各举一例 | terms3 |
| 94 | udp-tcp.html | 传输层——面向连接与无连接服务 | 什么场景需要可靠按序交付？ | 先修 transport-functions | 比较面向连接与无连接服务，说清 TCP 与 UDP 的可靠性与典型协议 | table-4r |
| 95 | udp.html | UDP——特点、首部与面向报文 | UDP 怎样保留报文边界？ | 先修 udp-tcp | 说出 UDP 六项特点、8 B 首部字段与面向报文边界 | terms6 |
| 96 | tcp-features.html | TCP——特点、缓存与字节流 | TCP 字节流怎样交付？ | 先修 udp-tcp | 说出 TCP 六项特点、发送/接收缓存内容与字节流含义 | terms6 |
| 97 | tcp-header.html | TCP——报文段首部字段 | 哪些字段能说明下一字节与可用缓存？ | 先修 ports、tcp-features / 回访 ipv4-header | 在首部图上逐字段说出 TCP 首部 20～60 B 各字段作用 | figure4 |
| 98 | handshake.html | TCP 连接管理——三次握手 | 两个确认号为什么各加一？ | 先修 tcp-header | 在时序图上说出三次握手的标志位与状态 | figure |
| 99 | teardown.html | TCP 连接管理——四次挥手 | 为何一方关闭后另一方还能发？ | 先修 handshake | 在时序图上说出四次挥手的四次消息与 TIME-WAIT | figure4 |
| 100 | seq-example.html | 序号与窗口——TCP 序号与确认号 | 收到失序段后确认号前进吗？ | 先修 tcp-header / 回访 dl-flow-control | 倒推三段序号，解释两个确认号都是 1000。读题、分析、推导各留 22、9、10 秒 | example |
| 101 | retransmit.html | TCP 可靠传输——序号、确认与重传 | 怎样区分超时和重复确认？ | 先修 seq-example | 对比累计确认、失序处理、超时重传、快重传与 SACK | terms6 |
| 102 | tcp-flow-control.html | TCP 流量控制——窗口与零窗口 | 接收能力与网络拥塞各限制什么？ | 先修 tcp-header / 回访 reliable-arq | 区分 rwnd 与 cwnd，说明零窗口与持续计时器 | terms |
| 103 | window.html | TCP 流量控制——发送窗口 | 发送上限取哪一个窗口？ | 先修 tcp-flow-control | 说出 cwnd、rwnd 与发送窗口为何取小，区分窗口与还能发送量 | formula3 |
| 104 | window-example.html | 序号与窗口——发送窗口剩余量计算 | 为什么还要扣掉在途数据？ | 先修 window | 计算新窗口 2000 B 后扣掉在途的 1000 B。读题、分析、推导各留 18、9、10 秒 | example |
| 105 | utilization.html | 序号与窗口——信道利用率与时延带宽积 | 等待确认怎样影响利用率？ | 回访 delay、metrics、dl-flow-control | 说出信道利用率公式，解释窗口为何至少等于时延带宽积 | formula |
| 106 | cwnd-curve.html | TCP 拥塞控制——慢开始与拥塞避免 | 从折点怎样判断拥塞事件？ | 先修 tcp-flow-control | 沿曲线复述慢开始、拥塞避免与超时重置 | figure |
| 107 | cwnd-example.html | TCP 拥塞控制——超时后的拥塞窗口 | 超时前后每轮窗口是多少？ | 先修 cwnd-curve | 独立写出 12 轮 cwnd 并核对 ssthresh = 5。读题、分析、推导各留 20、9、10 秒 | example |
| 108 | cwnd-seq-example.html | TCP 拥塞控制——拥塞窗口与发送序号 | 累计段数怎样转换为字节序号？ | 先修 cwnd-example | 由 86 段算出 seq = 85000，区分 86000。读题、分析、推导各留 25、9、10 秒 | example |
| 109 | fast-recovery.html | TCP 拥塞控制——快重传与快恢复 | 快恢复与超时的起点有何区别？ | 先修 cwnd-curve | 区分快重传与快恢复，说明为何不必退回慢开始 | terms2 |
| 110 | summary-05.html | 传输层——考点梳理 | 确认边界和可再发量怎样求？ | 回访 seq-example、window-example、cwnd-example | 先回忆，再逐枝核对。找第一个缺失字节，比较两个窗口，再扣除在途数据。 | map6 |
| 111 | chapter-cover-06.html | 应用层 | 从输入网址到收到网页，谁解析域名，谁建立连接，谁返回页面？ | — | 先说出预测，保留理由 | divider |
| 112 | divider-06.html | 应用层：本章思维导图 | 解析、连接和请求分别由谁完成？ | — | 按分支自问，标记没有把握的判断 | map6 |
| 113 | dns.html | DNS——递归查询与迭代查询 | 客户端和本地服务器各向谁查询？ | 回访 ports | 在图上区分递归查询与迭代查询的发起方 | figure |
| 114 | dns-servers.html | DNS——四类域名服务器 | 命中缓存能省去哪些查询？ | 先修 dns | 说出本地、根、顶级、权限四类域名服务器的分工 | terms |
| 115 | ftp.html | FTP——控制连接与数据连接 | 谁发起数据连接？ | 回访 handshake | 比较 FTP 控制连接与数据连接的端口、存活时间与传输内容 | table |
| 116 | mail-system.html | 电子邮件——系统组件与报文格式 | 邮件先后经过哪些实体？ | — | 说出邮件系统的 UA、服务器、信封/首部/主体与 MIME | terms |
| 117 | mail-protocols.html | 邮件协议——SMTP、POP3、IMAP | 收信和发信分别用哪个协议？ | 先修 mail-system | 按“推、拉”分清 SMTP、POP3、IMAP | table3 |
| 118 | email.html | 电子邮件——发送与接收过程 | 哪一步从推送变为拉取？ | 先修 mail-protocols / 回访 ports | 沿三段传输过程说出每段用的协议 | figure |
| 119 | www.html | WWW——六个核心术语 | 网页、网址和协议有何区别？ | — | 用 HTTP、HTML、超文本、超链接、URL 与 WWW 各造一句解释 | terms6 |
| 120 | gateway-recall.html | 跨网访问——首帧的目的地址 | 访问跨网服务器时，第一帧交给谁？ | 回访 ip-vs-mac、subnet-mask、arp | 先写目的 IP 和目的 MAC → 核对下一跳 → 改成同网段，先留 15 秒 | recall |
| 121 | browser-example.html | 浏览器访问校园网主页的协议链 | 重定向前后的服务端口有什么变化？ | 先修 dns、www / 回访 arp、handshake | 说出 HTTP 80 到 HTTPS 443 的跳转与背后的 DNS、ARP、TCP。读题、分析、推导各留 18、9、10 秒 | example |
| 122 | protocol-roles.html | 应用层——协议综合（一） | 不同应用各依赖哪个协议？ | 先修 ftp、mail-protocols、www | 按层说出 DNS、HTTP、HTTPS、FTP、SMTP 的传输层与端口 | terms5 |
| 123 | ports-card.html | 应用层——协议综合（二） | 服务端口怎样与应用配对？ | 先修 protocol-roles | 遮住解释，说出 POP3、IMAP、DHCP、Telnet/SSH、SNMP 的端口与作用 | terms5 |
| 124 | app-models.html | 网络应用模型——C/S、B/S、P2P | 哪些结点能同时扮演两种角色？ | 先修 www | 比较 C/S、B/S 与 P2P 的特点与适用场景 | table3 |
| 125 | summary-06.html | 应用层——考点梳理 | 一次网页访问依次调用哪些服务？ | 回访 dns、email、browser-example | 先回忆，再逐枝核对。写出 DNS、TCP 和 HTTP 的先后关系，区分网关地址和服务器端口。 | map6 |
| 126 | chapter-cover-07.html | 解题方法与易错点 | 看到窗口、地址或时延，怎样从题设判断该用哪条规则，并验算结果？ | — | 先说出预测，保留理由 | divider |
| 127 | divider-07.html | 解题方法与易错点：本章思维导图 | 三道自测各要先写什么？ | — | 按分支自问，标记没有把握的判断 | map |
| 128 | arq-recall.html | 可靠传输——发送窗口上限 | 同样的序号空间，GBN 与 SR 能开多大窗口？ | 回访 dl-flow-control、reliable-arq | 画 8 个序号 → 比较接收窗口 → 改用 4 位，先留 18 秒 | recall |
| 129 | napt-recall.html | 地址转换——出站字段改写 | 出站时改写哪一端？ | 回访 nat、tcp-header | 按方向填转换表 → 核对校验和 → 反推回包，先留 18 秒 | recall |
| 130 | timeout-recall.html | 拥塞控制——超时后的窗口 | 超时后门限和窗口分别是多少？ | 回访 cwnd-curve、cwnd-example、fast-recovery | 分别写门限和窗口 → 对照慢开始 → 改小超时前窗口，先留 14 秒 | recall |
| 131 | delay-inquiry.html | 链路时延——发送速率的影响 | 速率翻倍会使总时延减半吗？ | 回访 delay、metrics | 预测 → 发完时刻 → 传播时间 → 比较新旧总时延，先留 12 秒 | inquiry |
| 132 | calc-map.html | 计算题主线——四类计算题解题要点 | 先根据什么条件选择公式？ | 回访 pipeline-example、both-example、min-frame-example、vlsm-example、window-example | 把四类计算主线与 16 类题型对应起来，指出每类公式的适用条件 | map4 |
| 133 | pitfalls-1.html | 易错点（一）——时延、定理与链路 | 单位、余数位数与地址边界如何核查？ | 回访 delay、both-example、crc-example、min-frame-example、subnet-example、aggregation-example | 逐条自查时延、定理、CRC、CSMA/CD、子网、聚合易错点 | terms6 |
| 134 | pitfalls-2.html | 易错点（二）——转发、TCP 与路由 | 方向、缺口与下一跳怎样判断？ | 回访 lpm-example、frame-parse-example、seq-example、window-example、rip-example | 逐条自查最长前缀、帧解析、确认号、窗口、RIP、DNS 易错点 | terms5 |
| 135 | pitfalls-3.html | 易错点（三）——协议、可靠传输与 NAT | 服务端口和传输方向怎样核对？ | 回访 dns、protocol-service、dl-flow-control、nat、ports-card | 逐条自查协议接口服务、链路可靠传输、NAT 与应用端口易错点 | terms5 |
| 136 | summary-07.html | 解题方法与易错点——考点梳理 | 怎样用反算和边界排除错误？ | 回访 calc-map、pitfalls-1、pitfalls-2、pitfalls-3 | 先回忆，再逐枝核对。先独立解三道题，再用单位、方向和边界解释答案。 | map5 |
| 137 | end.html | 考前自测三题 | 更换条件后还能独立解题吗？ | 回访 arq-recall、napt-recall、timeout-recall | 换条件重做三题，对照第 128～130 页反算，错题回看对应判据 | end |

## 材料来源

- 内容蓝本：源博客《计网理论总复习》所用版本 `f9ad4378f8b47ef3b6563ecaeb16eb99e03fd86c`（新版 7 章顺序与速查表 16 类题型），抽取文本见 `.local/blog-notes.md`，对照原讲义与考研考纲核对。
- 知识口径：按源笔记逐节对照复算；公式、例题数值均用另一种方法核对，页内不写出处标注。
- 图示：66 张本地 SVG（含 `art/osi-roles.svg` 等复用图与新增 `tcp-header.svg`、`lan-ieee802.svg` 等），逐项来源与绘制依据见 `docs/sources/diagrams.md`。
- 圈点勾画：正文用 `==色块==`、`__波浪下划线__`、`((手绘圈))`、`[[方框]]`、`**着重号**` 由 `src/data.js` 统一渲染；每页 2～4 处，只标结论、易错点与对应关系，不替代知识结构。
- 实拍照片：3 张 `art/rack.jpg`、`art/smartphone.jpg`、`art/switch-ports.jpg`，摄影者与原图链接见 `docs/sources/photos.md`。
- 生活例子（快递、包车、对讲机、教室发言、宿舍楼管、单车道桥、旧水管等）为帮助理解自行编写，不来自原笔记。

## 假设与口径

- 速率单位按数据通信惯例用十进制：1 kbit/s = 10³ bit/s、1 Mbit/s = 10⁶ bit/s、1 Gbit/s = 10⁹ bit/s；存储容量 1 B = 8 bit。
- 子网划分按 CIDR 现代规则：子网号可全 0 全 1，只有主机号全 0（网络地址）与全 1（广播地址）不可用，可用主机数 2ʰ − 2；题目另有约定时按题设。
- IPv4 分类中 A 类按可分配范围写 1.0.0.0～126.255.255.255（127/8 留作环回），E 类（1111 开头，240 起）保留未用，在结论行补充。
- CRC 采用模 2 除法（逐位异或、不借位）口径，余数固定 r 位、不足时前面（高位）补 0；以太网检出错误只丢帧不重传。
- TCP 拥塞控制按教材常用口径讲慢开始、拥塞避免、超时重传、快重传与快恢复；重传页补充累计确认、失序处理、SACK，窗口上限 2ⁿ⁻¹ 指无序接收时。
- 数据链路层流量控制与可靠传输按 GBN/SR 窗口上限口径：GBN 发送窗口 ≤ 2ⁿ−1，SR 收发窗口满足 W_T+W_R ≤ 2ⁿ，通常各取 2ⁿ⁻¹。
- 速查表 16 类题型在正文均配有例题或图解；附件中同题型的重复年份题不再逐一展开。

## 例题与练习答案

| 页 | 例题 | 答案与核对 |
| --- | --- | --- |
| 21 | 交换与性能——分组交换流水线时延 | 净荷 980 B、1000 组、T = 80 μs，1002 × 80 μs = 80.16 ms |
| 32 | 奈氏与香农——双重约束例题 | 奈氏 300 kbit/s，香农约 332.9 kbit/s，取较小值 300 kbit/s |
| 46 | 封装成帧——零比特填充例题 | 0111110001111101010（两处 5 连 1 后各插一个 0） |
| 49 | 差错检测——CRC 码字计算 | 除数 11001、余数 0100，码字 100101110010100；11 位信息加 4 位余数共 15 位，接收端余数 0 表示未检出差错 |
| 55 | 最小帧长——1 km 总线例题 | τ = 5 μs，2τ = 10 μs，Lmin = 10000 bit = 1250 B |
| 69 | IPv4——分片计算与片偏移 | 数据长 96、96、96、12 B；总长 116、116、116、32 B；片偏移 0、12、24、36（单位 8 B） |
| 70 | IP 数据报解析——逐层剥离与字段定位 | N 在偏移 14，T 在偏移 34；目的 MAC 00 D0 D0 72 A4 B4（ARP 得到）；目的 IP 219.141.136.10，协议 0x11 → UDP，目的端口 53 → DNS |
| 75 | 子网划分——子网地址与广播地址 | 网络 202.168.12.64，广播 202.168.12.127，可用 .65～.126 共 62 台 |
| 77 | 子网划分——按主机数规划子网 | 192.77.32.0/25、192.77.32.128/26、192.77.32.192/26 |
| 78 | 子网划分——扩容与调整 | (1) 192.77.32.0/25、192.77.32.128/25、192.77.33.0/26；(2) 申请新公网地址块，或私有地址 + NAT，并升级局域网交换设备 |
| 80 | 路由聚合——八个 C 类最大聚合 | 211.98.130.0/23、211.98.132.0/22、211.98.136.0/23 |
| 82 | 最长前缀匹配——下一跳选择 | 接口 1、接口 2、R2、R4、R3 |
| 87 | 路由协议——RIP 路由表更新 | 仅 B 改为 2 经 C、E 改为 4 经 C；A、C、D、F 不变；去 B 交 C，去 F 仍交 D |
| 100 | 序号与窗口——TCP 序号与确认号 | 第一段 seq 600、第二段 1000；两个确认号均为 1000 |
| 104 | 序号与窗口——发送窗口剩余量计算 | 窗口 2000 B，在途 1000 B，还可发 1000 B |
| 107 | TCP 拥塞控制——超时后的拥塞窗口 | 1、2、4、8、9、10、1、2、4、5、6、7（超时后 ssthresh = 5） |
| 108 | TCP 拥塞控制——拥塞窗口与发送序号 | 15 轮共发 86 段；第 15 轮最后一段 seq = 85000，第 16 轮第一段 seq = 86000 |
| 120 | 跨网访问 | 目的 IP 为服务器 IP，目的 MAC 为默认网关 MAC。改为 .90 时同网，直接解析目标主机 MAC。 |
| 121 | 浏览器访问校园网主页的协议链 | 按题设先 HTTP 80，后 HTTPS 443；另用 DNS（UDP 53）、ARP、IP、TCP，可能还有 ICMP 与 DHCP |
| 128 | 可靠传输 | 3 位序号下 GBN 最多 7 帧，SR 等大收发窗口各 4 帧。分别核对 7 + 1 = 8、4 + 4 = 8。 |
| 129 | NAPT 出站 | 源地址和端口改为 203.0.113.8:40001，更新 IP 和 TCP 校验和，目的端不变。 |
| 130 | 拥塞控制 | 按例题模型，超时前 12 MSS，超时后门限 6 MSS，窗口 1 MSS，重新慢开始。 |
| 131 | 时延探究 | 原来 8 + 2 = 10 ms。提速后 4 + 2 = 6 ms，缩短的是发送所需 4 ms。 |
| 137 | 变式自测 | 4 位序号下 GBN 15 帧，SR 各 8 帧。回包目的还原为 172.16.5.10:3345。超时前 2 MSS 时新门限为 2 MSS，窗口为 1 MSS。 |

## 待核实与维护注意

- 源笔记（21-2014）第 (2) 问给出的接收串 110110101001101 除以 10110 余数按模 2 除法复算为 1011 而非 0000，疑似原笔记笔误；本稿 CRC 页只采用经复算无误的 21-2013 例题，不引用该小问。
- 搜索用例：文稿正文含“曼彻斯特”，与 datalink 同时命中该搜索词，`tests/library.spec.js` 的搜索断言按 2 篇计。
- 以 content/review 下的 HTML 和 deck.json 为准。先核对逐页 teaching，再运行 npm run outline -- review、npm run check、npm test、npm run build。不要用旧的本地生成脚本覆盖本稿。
- 页级 teaching.svg 优先于 src/review-svg-order.js。19 页详图使用 after 穿插文字，另有一页为 banner-nat.svg 指定行序。修改 SVG 后核对顶层索引、图内分组和数据标注。
- 公式页与例题页改数值时，须同步修改对应 SVG 图示中的标注，避免图文不一致。

## 临时图形修订页表

沿用原题与先修关系，按原始组提示，下一步撤去。第 55 页纠正比特换算方向。第 69 页明确对齐对象为数据。

| 页 | 文件 | 母版 | 标题 | 步号、观察对象与动作 |
|---|---|---|---|---|
| 21 | pipeline-example.html | example | 交换与性能——分组交换流水线时延 | 1 · note  先画出首个分组的路径 / 2 · move 净荷 → 整包 两次除法用哪个长度？ / 3 · underline 3T + 999T = 1002T 从第二组开始只多等一段 |
| 32 | both-example.html | example | 奈氏与香农——双重约束例题 | 2 · move 20 dB → S/N = 100 先把分贝换成比值 / 3 · note  统一单位后再取较小值 |
| 46 | bit-stuffing-example.html | example | 封装成帧——零比特填充例题 | 2 · ring 5 个连续的 1 每次插零后重新计数 |
| 49 | crc-example.html | example | 差错检测——CRC 码字计算 | 2 · ring 最高次为 4 除数和余数差一位 / 3 · note  先保留余数前导零 |
| 55 | min-frame-example.html | example | 最小帧长——1 km 总线例题 | 1 · underline 争用期 2τ 图上标出往返方向 / 4 · note  比特数除以八得到字节数 |
| 59 | switch.html | figure | 交换机与转发——自学习与转发 | 3 · note  学源地址，查目的地址 |
| 69 | fragment-example.html | example | IPv4——分片计算与片偏移 | 1 · ring MTU = 120 B 先标出每片总长的上限 / 3 · move MTU = 120 B → 96 B 扣首部再向下对齐 |
| 75 | subnet-example.html | example | 子网划分——子网地址与广播地址 | 1 · underline 255.255.255.192 试着写出末字节的二进制 / 4 · move 202.168.12.64 → 202.168.12.127 可用范围去掉两端 |
| 77 | vlsm-example.html | example | 子网划分——按主机数规划子网 | 2 · note  先给最大子网留连续空间 |
| 80 | aggregation-example.html | example | 路由聚合——八个 C 类最大聚合 | 3 · note  检查块首地址能否整除块长 |
| 82 | lpm-example.html | example | 最长前缀匹配——下一跳选择 | 3 · move 128.96.40.0/26 → 40.66 落在 64～127 先排除超出范围的前缀 |
| 87 | rip-example.html | example | 路由协议——RIP 路由表更新 | 2 · underline 下一跳相同无条件替换 先查原表的下一跳 / 3 · ring F 为 5 等长且来源不同，保留原项 |
| 98 | handshake.html | figure | TCP 连接管理——三次握手 | 4 · note  检查确认号是否计入同步位 |
| 100 | seq-example.html | example | 序号与窗口——TCP 序号与确认号 | 3 · ring 缺 1000～1499 确认号停在第一个缺口 |
| 104 | window-example.html | example | 序号与窗口——发送窗口剩余量计算 | 3 · move rwnd = 2000 B → 1000 B 在途 从窗口上限扣除未确认量 |
| 107 | cwnd-example.html | example | TCP 拥塞控制——超时后的拥塞窗口 | 3 · note  逐轮核对增长和超时的位置 |
| 113 | dns.html | figure | DNS——递归查询与迭代查询 | 4 · move 递归查询 → 迭代查询 注意是谁继续发出请求 |
| 115 | ftp.html | table | FTP——控制连接与数据连接 | 3 · move 整个会话期间保持 → 传完一个文件就关闭 比较两条连接的存续时间 |
| 120 | gateway-recall.html | recall | 跨网访问——首帧的目的地址 | 2 · move 网站服务器 → 默认网关的 MAC 分别核对终点和第一跳 |
| 128 | arq-recall.html | recall | 可靠传输——发送窗口上限 | 2 · move 接收窗口为 1 → 平分序号空间 对照两种接收窗口 |
| 129 | napt-recall.html | recall | 地址转换——出站字段改写 | 2 · underline 源 IP 与源端口 先固定报文的方向 |
| 130 | timeout-recall.html | recall | 拥塞控制——超时后的窗口 | 2 · move 6 MSS → 1 MSS 区分门限和重启窗口 |
| 131 | delay-inquiry.html | inquiry | 链路时延——发送速率的影响 | 3 · move 4 ms → 2 ms 沿时间轴接上传播过程 |
