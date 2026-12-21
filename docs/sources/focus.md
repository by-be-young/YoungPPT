# 计算机网络物理层（focus，58 页）

正式文稿，分类 `计网`，沿用 `focus` 目录与旧文件名。内容按《王道计算机网络》物理层章节（附件 `CN_1_物理层.pdf`，38 页）重写，面向知道 1 B = 8 bit、会做时间与十进制单位换算的初学者。公开教学，建议分两次学习：先完成数据通信基础与编码调制，再学习定理、介质、时延与交换。学完应能：区分码元速率与信息速率；按规则写出常见编码波形并识别调制方式；用奈氏准则、香农定理估算极限速率；区分导向与非导向介质；计算发送、传播、存储转发时延并比较三种交换方式。

## 页表

| # | 文件 | 母版 | 标题（名词性短语） | 证据与学习动作 |
| --- | --- | --- | --- | --- |
| 1 | cover.html | cover | 计算机网络物理层 | 观察网口实拍，明确“把比特送过介质”这一目标 |
| 2 | look.html | concept | 比特流与物理信号 | 据光纤照片口述 0/1 如何变成可见光脉冲 |
| 3 | map.html | map | 物理层知识地图 | 沿三分支说出接口特性、编码调制、定理与介质的位置 |
| 4 | interfaces.html | terms | 物理层的四大接口特性 | 为机械、电气、功能、过程各举一个接口例子 |
| 5 | divider-01.html | divider | 数据通信基础 | 回答“数据进链路前要先弄清什么” |
| 6 | model.html | figure | 数据通信系统模型 | 在系统框图上指认信源、发送端、信道、接收端、信宿 |
| 7 | terms-basic.html | terms | 数据、信号与两类信号 | 区分模拟与数字、基带与频带、数据与信号 |
| 8 | symbol.html | term | 码元 | 说出码元与比特何时相等、何时不等 |
| 9 | communication-map.html | map | 通信方式的分类框架 | 按单/双向、串/并行、同步/异步三组维度归类 |
| 10 | duplex.html | table3 | 单工、半双工与全双工 | 对照三个实例判断信道方向与同时性 |
| 11 | serial-parallel.html | table | 串行传输与并行传输 | 比较线数、距离与成本，预测何时选串行 |
| 12 | sync-async.html | table | 同步传输与异步传输 | 从时钟与分组方式解释开销差异 |
| 13 | rate.html | formula | 码元速率与信息速率 | 在公式页对照码元、进制与比特率的关系 |
| 14 | rate-example.html | example | 码元速率与信息速率换算 | 先独立计算 8 进制 1600 Baud 与 4 进制 2400 bit/s，再核对 |
| 15 | rate-practice.html | practice | 进制变换下的速率换算 | 完成“进制增大，波特率与比特率如何变”的推理 |
| 16 | rate-chart.html | chart | 三种进制方案的比特率对比 | 比较 2/4/8 进制在 3000 Baud 下的条形并归纳规律 |
| 17 | bandwidth.html | table | 带宽的两种含义 | 区分模拟带宽（Hz）与数字带宽（bit/s） |
| 18 | divider-02.html | divider | 编码与调制 | 回答“数字数据怎样变成合适信号” |
| 19 | conversions.html | terms | 数据与信号的四种转换 | 对四种转换各说出一种典型设备 |
| 20 | encoding-figure.html | figure | 基带编码的波形对照 | 沿波形图识别 NRZ、曼彻斯特、差分曼彻斯特、AMI |
| 21 | encoding-rules.html | terms | 常用数字编码规则 | 口述四种编码的跳变规则与自同步能力 |
| 22 | b45b.html | term | 4B/5B 编码 | 解释为什么用 5 位码字替代 4 位并以 100 BASE-TX 举例 |
| 23 | modulation-figure.html | figure | 数字调制的基本波形 | 在波形上指认 ASK、FSK、PSK 的幅度/频率/相位变化 |
| 24 | modulation-table.html | table3 | 三种基本调制方式 | 对照三种调制的波形特征、频带利用率与典型应用 |
| 25 | qam.html | term | QAM 正交振幅调制 | 用“相位 × 振幅”计算星座状态点个数 |
| 26 | pcm-formula.html | formula | PCM 采样定理 | 说出采样率、量化位数与数据率的关系 |
| 27 | pcm-steps.html | steps3 | PCM 模数转换三步 | 按采样、量化、编码顺序复述语音数字化 |
| 28 | pcm-example.html | example | PCM 语音速率计算 | 计算 4 kHz 语音、8 位编码的 PCM 速率 |
| 29 | baseband.html | table | 基带信号与频带信号 | 区分是否经过载波调制，解释“粗缆不能传数字” |
| 30 | divider-03.html | divider | 奈氏准则与香农定理 | 回答“一条信道最高能传多快” |
| 31 | isi.html | term | 码间串扰 | 用前后码元互相干扰解释为何要限速 |
| 32 | nyquist.html | formula | 奈氏准则 | 用公式说明码元速率上限与码元状态数的关系 |
| 33 | shannon.html | formula | 香农定理 | 用公式说明带宽、信噪比与极限数据率的关系 |
| 34 | theorem-table.html | table | 奈氏准则与香农定理 | 对照适用条件、限制量和结果单位 |
| 35 | nyquist-example.html | example | 奈氏准则下的最大数据率 | 计算 3000 Hz、4 种状态时的最大码元速率与信息速率 |
| 36 | shannon-example.html | example | 香农定理下的极限数据率 | 计算 3000 Hz、30 dB 时的极限速率 |
| 37 | both-example.html | example | 两个定理共同约束数据率 | 比较 8000 bit/s 与 28000 bit/s，取较小值 |
| 38 | snr-practice.html | practice | 分贝信噪比与速率估算 | 把 20 dB 换成 100 并估算 3000 Hz 信道的极限速率 |
| 39 | divider-04.html | divider | 传输介质与设备 | 回答“比特在什么东西上跑” |
| 40 | media-map.html | map | 传输介质的分类 | 按导向/非导向与电/光/波分类 |
| 41 | wired.html | table3 | 双绞线、同轴电缆与光纤 | 比较三种导向介质的速率、距离、抗干扰与成本 |
| 42 | fiber-figure.html | figure | 光纤的全反射与传输模式 | 在图上指认纤芯、包层与单模/多模光路 |
| 43 | fiber-table.html | table | 单模光纤与多模光纤 | 比较芯径、光源、距离与成本 |
| 44 | wireless.html | terms | 四种非导向传输介质 | 说出无线电、微波、红外、激光的传播特点 |
| 45 | devices.html | table | 中继器与集线器 | 说明二者都在物理层放大/广播信号 |
| 46 | rule543.html | term | 5-4-3 规则 | 说出 10BASE-T 共享式以太网的网段与中继器数量限制 |
| 47 | divider-05.html | divider | 传输时延与数据交换 | 回答“一比特从发送到到达要多久” |
| 48 | delay.html | formula | 发送时延与传播时延 | 对照两个公式预测“提速”和“拉长链路”的效果 |
| 49 | worked.html | example | 发送时延的字节换算 | 计算 1500 B 在 100 Mbit/s 下的发送时延并反算 |
| 50 | chart.html | chart | 速率提升与发送时延减半 | 比较 10/50/100 Mbit/s 的三根条形，归纳反比关系 |
| 51 | exchange-map.html | map | 数据交换方式谱系 | 按电路交换、报文交换、分组交换分类 |
| 52 | circuit-steps.html | steps3 | 电路交换的三阶段 | 复述建立连接、通信、释放连接 |
| 53 | exchange-figure.html | figure | 三种交换方式的时序对比 | 比较三种交换在时间轴上的时延差异 |
| 54 | exchange-table.html | table3 | 电路、报文与分组交换 | 对照建立连接、存储转发、时延与适用场景 |
| 55 | datagram.html | table | 数据报与虚电路 | 对照是否预先建立逻辑连接、分组路由与顺序性 |
| 56 | flow.html | flow | 数据报方式的转发流程 | 按“分组进入—查表—选出接口—下一跳”复述转发 |
| 57 | exchange-practice.html | practice | 分组交换的存储转发时延 | 计算 4000 bit 报文拆成 4 组、经 2 段链路的时延 |
| 58 | end.html | end | 最后一比特的到达时刻 | 独立完成计算任务并分开列出两类时延 |

## 材料来源

- 知识框架、术语、公式与题型：附件《王道计算机网络》物理层讲义（`CN_1_物理层.pdf`，38 页）。编码、调制与 PCM 部分参考该讲义对应章节；公式与考点表述以讲义为准。
- 时延公式、带宽与时延的直观解释：[明尼苏达大学网络时延与丢包讲义](https://www.d.umn.edu/~gshute/net/delays-losses.html)。
- OSI 分层背景：[IBM OSI 模型说明](https://www.ibm.com/think/topics/osi-model)；物理层概述：[IEEE Technav 物理层](https://technav.ieee.org/topic/physical-network-layer/)。
- 实拍照片来源见 [photos.md](photos.md)；自绘 SVG 图示依据见 [diagrams.md](diagrams.md)。
- 题目、口诀与生活化批注为教学示例；图表按公式计算，标注的数据口径为“固定带宽与上限时的教学示意”。

## 假设与口径

- 理想链路：不计主机处理时延、排队时延、发送前导码、帧头与确认开销；传播速率默认 `2×10^8 m/s`（金属介质，光纤/空气按题目指定）。
- 速率恒定；奈氏准则按理想低通信道；香农定理按带宽 B、信噪比 S/N，分贝换算用 `S/N = 10^(dB/10)`。
- 码元速率（波特率）以 Baud 为单位，信息速率以 bit/s 为单位；k 取 10³，二进制带宽与码元速率数值相等。
- QAM 状态数 = 相位种数 × 振幅种数；4B/5B 码率为 4 位数据/5 位码元，带载效率 80%。
- PCM 语音示例取 4 kHz 采样率、8 位编码、单声道；若题给其他采样位数按题改算。
- 5-4-3 规则仅针对 10 Mbit/s 共享式以太网的中继段与中继器限制，现代交换式以太网不适用。

## 例题与练习答案

- 页 14：四进制系统 8000/4 = 2000 Baud，×log₂4 = 4000 bit/s；十六进制系统 7200/6 = 1200 Baud，×log₂16 = 4800 bit/s；十六进制系统信息速率更快。
- 页 15：八进制 1600 Baud × log₂8 = 4800 bit/s；四进制 2400 bit/s ÷ log₂4 = 1200 Baud（换算前后信息速率不变）。
- 页 16：四进制 2000 Baud → 4000 bit/s；八进制 1600 Baud → 4800 bit/s；十六进制 1200 Baud → 4800 bit/s，表明进制越高，每码元携带比特越多，同样信息速率所需 Baud 越低。
- 页 25：1200 Baud 链路、4 相位 × 每相位 4 振幅 = 16 种状态，每码元 4 bit，信息速率 1200 × 4 = 4800 bit/s。
- 页 28：4 kHz → 采样率 8 kHz，8 bit/样本，速率 8000 × 8 = 64000 bit/s = 64 kbit/s。
- 页 32、34 要点：奈氏准则 `C = 2W log₂V`，极限码元速率 `2W` Baud；香农定理 `C = W log₂(1 + S/N)`；两者同时给出时取较小值。
- 页 35：3 kHz、4 相位 × 4 振幅 QAM（V = 16）→ 极限码元速率 2W = 6000 Baud，C = 6000 × log₂16 = 24000 bit/s = 24 kbit/s。
- 页 36：30 dB → S/N = 10³ = 1000，C = 3000 × log₂(1+1000) ≈ 29910 bit/s ≈ 30 kbit/s。
- 页 37：4 kHz、S/N = 127、V = 2 → 奈氏 2 × 4000 × log₂2 = 8000 bit/s，香农 4000 × log₂(1+127) = 28000 bit/s，取较小值 8000 bit/s。
- 页 38：20 dB → S/N = 100；C = 3000 × log₂(1+100) = 3000 × log₂101 ≈ 19980 bit/s ≈ 20 kbit/s（约 19.98 kbit/s）。
- 页 49：1500 B × 8 = 12000 bit，÷ 100 Mbit/s = 120 μs；反算 100 × 10⁶ × 120 × 10⁻⁶ = 12000 bit = 1500 B。
- 页 48/58 综合：发送时延 = 数据量 ÷ 发送速率；传播时延 = 链路长 ÷ 传播速率。20 km、20 Mbit/s、1000 B、2×10⁸ m/s → 发送 0.4 ms、传播 0.1 ms、合计 0.5 ms；反算分别为 1000 B 与 20 km。
- 页 50：固定 1500 B，10/50/100 Mbit/s 对应发送时延 1200/240/120 μs，发送时延与速率成反比。
- 页 57：4000 bit 报文拆 4 个 1000 bit 分组，经 2 段链路、1 Mbit/s → 每个分组每跳 1 ms，流水线公式 (n + k − 1)T = (4 + 2 − 1) × 1 ms = 5 ms；整报文存储转发需 2 × 4 ms = 8 ms，分组交换节省 3 ms。

## 待核实与维护注意

- 页 35 的 QAM 题用 4 相位 × 每相位 4 振幅 = 16 状态，配 3 kHz 带宽得到 24 kbit/s；页 25 术语示例用 1200 Baud 配 16 状态得到 4800 bit/s。若后续调整题设，需同步改动对应页面与批注、本文件答案。
- 考试中若不特别说明，奈氏准则与香农定理的单位（bit/s、Hz、dB）必须写全；分贝信噪比换算按题目要求的有效数字保留。
- 修改任何页面时保留原文件名与目录 ID；如改例题答案，重新运行 `npm run check && npm test && npm run build`。