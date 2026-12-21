# 计算机网络物理层

沿用 focus 目录和原文件短名。面向知道 1 B = 8 bit、会换算时间单位的初学者，约 10 分钟。公开教学，目标是区分发送与传播时延，并能独立计算一段链路上的两项时延。题设假定链路空闲、速率恒定，不计额外开销。

| 文件 | 母版 | 课堂问题 | 证据与学习动作 |
| --- | --- | --- | --- |
| cover | cover | 网口传递什么 | 观察网口实拍，提出猜想 |
| look | concept | 比特怎样进入链路 | 结合光纤照片解释信号表示 |
| map | map | 不同介质传什么 | 按分支匹配信号 |
| flow | flow | 接收方怎样恢复比特 | 顺着箭头口述收发顺序 |
| delay | table | 两种时延各受什么影响 | 对照公式预测提速效果 |
| worked | example | 发送 1500 B 需要多久 | 独立列式后逐步核对 |
| chart | chart | 速率翻倍时发送时间如何变化 | 比较三根条形，归纳反比关系 |
| end | end | 怎样算出最后一比特的到达时间 | 分开计算再相加 |

基础概念见 [IBM 的 OSI 模型说明](https://www.ibm.com/think/topics/osi-model) 和 [IEEE 的物理层概述](https://technav.ieee.org/topic/physical-network-layer/)。公式参见 [明尼苏达大学网络时延讲义](https://www.d.umn.edu/~gshute/net/delays-losses.html)。[实拍来源](photos.md)。题目自拟，图表按公式计算。

例题反算 100 Mbit/s × 120 μs = 12 000 bit = 1 500 B。变式答案为 8 000 bit ÷ 20 Mbit/s = 0.4 ms，20 000 m ÷ (2 × 10⁸ m/s) = 0.1 ms，合计 0.5 ms。反算分别得到 1 000 B 和 20 km。
