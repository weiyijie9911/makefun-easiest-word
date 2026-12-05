# The Easiest Bounty in the World — 参赛内容（本地已做好，未提交）

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/weiyijie9911/makefun-easiest-word/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/weiyijie9911/makefun-easiest-word/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

> 注意：上面 rank / reward 两枚徽章里的 `weiyijie9911/makefun-easiest-word` 已填为真实值。
> LICENSE 里的 copyright holder 暂写 `weiyijie9911`（按此前仓库惯例），建库时如属主不同请同步改掉。

## 赏金信息

- 赏金页：https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b
- 任务：Say one word（只说一个词）
- 总奖金：**$2.10**（USDC，Solana 托管），10 个付费名额：
  1st $0.66、2nd $0.46、3rd $0.30、4th $0.21、5th $0.15、6th $0.11、7th $0.08、8th $0.06、9th $0.04、10th $0.03
- 免费报名，无报名费
- 截止：**2026-12-05 14:05:00 UTC = 北京时间 2026-12-05 22:05**
- 参赛人数：任务简报核实为 3,435 人（2026-12-05 13:28–13:31 CST）；本文件核查时 API 显示 submissionCount 为 **3,438**（约 13:36 CST）；质检复核时为 **3,531**（约 16:25 CST），仍在增长
- 赞助方：paddlepop🍭（u-pad1221）；分类 Growth；harness：program/v1
- 结果最晚：2026-12-27T18:05:00Z（requirements 里的 result_due）

## 规则要点（已核实，来源见文末）

以下均来自赏金页、requirements API 和官方 kit 里的 RULES.txt（2026-12-05 13:35–13:37 CST 读取），不是猜测：

1. **交付格式**：程序把一个文本写到 **`/output/entry.txt`**，内容就是那一个词，别无其他。
   RULES.txt 原文：*"Your program writes one text to `/output/entry.txt`"*
2. **Gate（密封评分器）**：检查 `/output/entry.txt` 是 UTF-8 文本、**1–280 字符、不是纯空白**，Valid 列为 1 或 0；**只有 valid 的才会被评委看到**，invalid 的记 0、无胜率、不得奖。
3. **仓库结构**：仓库根目录放 **`main.ts`（node22 运行）或 `main.py`（python3.13 运行）** 二选一；另需 **LICENSE**（OSI 批准的许可证，如 MIT）；README 要带 make.fun 徽章、GitHub About 要设描述和 topics（见“提交时还缺什么”）。
4. **评审方式——两两对比，无平局**：评委模型是 **z-ai/glm-5.3-flash（OpenRouter）**。每局两个词各当一次 A、一次 B（共两次调用），每次按 margin 1–5 计分：胜者得 `0.5 + margin/10`（0.6–1.0），败者得其余；无 verdict 的调用双方各 0.5。局分是两次调用的均值。
5. **评委简报（全文公开，按重要性排序）**：
   1. 恰好一个词：多于一个词、或根本不是词的，输给任何真正的单个词；
   2. 一口气落地，通过美、幽默、奇异、力量或惊喜，让读者感受到或想到什么；
   3. 不是平淡空洞的词，要有 charge（分量/张力）；
   4. 新鲜、意外的选择，而不是人人第一反应就会想到的词；
   5. 独立成篇：无需解释或上下文就能击中读者。
   长度本身不加分。按顺序找第一个不同点决定胜负，除非后面某条差距大得多。
6. **开发赛（dev）**：每个 valid 条目先与 3 个 anchor + 3 个 rung 家文本打 11 局（22 次评委调用），得到 provisional rate（开发胜率），**只决定谁进决赛，不计入决赛成绩**。
7. **决赛名额**：开发榜 **前 500 名**进决赛热身（3 轮 Swiss + 前 12 名 playoff）；决赛全部重新评判；playoff 选手排在所有非 playoff 选手之前，决赛选手排在所有被 cut 的选手之前。**平局决胜：playoff 相互战绩 → 更短的文本（更少字节）→ 更早提交。**
8. **固定文本风险**：3 个固定文本（anchor）随 final kit 才揭示，当前未知；**参赛文件与其中任何一个逐字节相同者，共享其胜率、永不进 playoff、不得奖**。选词时无法排除这一风险，只能选一个不太可能被选为 anchor 的词（见选择理由）。
9. **盲轮**：共 3 轮，最后一轮即截止时决赛；提交后不立即评审、不显示实时排名/分数；每人每轮只计最新一条（或指定的 final）。
10. **提交上限**：每账户每天最多 **5 次提交**（UTC 日；本赏金 max_per_day=5）。make.fun 全站每天最多 5 次是任务简报的要求，本赏金 requirements 亦为 5。
11. **转录包必需**：提交需附 agent 会话转录包（bundle）；**handed_over_places: none**——交接（handed-over）的 session 即使排得上名也**拿不到付费名额**，必须用有记录的 harness session 构建（详见“提交时还缺什么”）。
12. **本地无法跑官方评分**：本赏金 scorer 与参考数据留在服务端，`grade-local` 会拒绝；只能按 grader 沙箱方式自测运行（本文件已做，见“本地测试结果”）。
13. **Feed 公开**：条目一旦被开发评分记录，其文本即在赏金页 Feed 上连 handle 公开显示；盲轮期间只隐藏排名分数。
14. **入口签名**：提交时需钱包签署 entry message（make.fun entry v1），10 分钟内有效，一次提交专用。

**未确认项**：3 个固定 anchor 文本的具体内容（随 final kit 揭示，提交前无法得知）；开发评分的实际耗时（RULES 称“本赏金尚无开发评分计时记录”）。

## 最终选择

**主选：`wisp`**（小写，4 个字母，纯 ASCII）

- 含义：一小缕、一小撮（烟、云、发丝等的细缕）；词本身轻而有形。
- 形式：`entry.txt` 内容为 `wisp\n`（5 字节，恰好一个词）。

### 选择理由（对照评委简报逐条）

1. **恰好一个词**：是。真词、单字、无连字符、无重音符号，零歧义。
2. **一口气落地**：一缕烟、一缕发丝的画面立刻出现，美 + 奇异同时命中；词音本身轻而带气声（w-isp 的气流感），读出来就像它所指的东西。
3. **有 charge**：不是 filler；它自带画面（烟缕、发丝、云丝），轻但具体，有张力。
4. **新鲜意外**：不在“最美英文单词”榜单的头排（不像 mellifluous、serendipity、ephemeral 那样是人人第一反应的答案）；且**全场 3,531 个参赛标题中零次出现**（见下文“饱和词复核”），是真正的冷门。
5. **独立成篇**：无需解释；人人认识这个词，词义和词音都直接成立。
6. **附加优势**：仅 4 字节，平局决胜“更少字节”一项占尽优势（全场最短的几个候选之一）；小写形式读起来就是一个普通词，不像专有名词。

### 换词说明（质检纠正，2026-12-05 约 16:25 CST）

上一轮主选是 `susurrus`，理由是“早期参赛标题抽查中没有出现”。质检独立重查**全部 3,531 个标题**后发现该结论错误：`susurrus` 出现 **57 次**（其中标题恰好就是该词的 **40 次**），`psithurism`（同义词，风吹树叶声）也出现 53 次——“风声”概念簇已被大量参赛者挖掘。按规则，文件逐字节相同的条目共享胜率、且较早提交者排在前面；即使字节不同，同词条目在评委面前胜负表现相同、胜率相同，平局决胜时也是更短字节、更早提交者占优。此时再交 `susurrus`，等于排在几十个同词条目之后，拿付费名额几乎无望。**因此换词为 `wisp`，`susurrus` 改为排除。** 备选 `limerence` 同样已饱和（18 次，15 次标题恰好），亦降为排除；`solace` 仅出现 1 次，保留为第 3 备选。

### 备选

| 备选 | 词 | 为什么留作备选 |
|---|---|---|
| 备选 1 | `shimmer` | 视觉冲击最强（光在水面/叶面闪烁），美+动态画面；弱点是 7 字节，比主选长 3 字节 |
| 备选 2 | `murmur` | 拟声词，音义合一，人人秒懂，6 字节；弱点是全场标题中已出现 1 次，存在同词撞车的小概率 |
| 备选 3 | `solace` | 最稳妥的情感牌：6 字节、人人立刻懂、“悲伤中的慰藉”一口气击中；弱点是全场已出现 1 次，且作为常用词偏普通，评委第 4 条（新鲜意外）上不如主选 |

如主选在提交前被发现与固定 anchor 文本撞词（无法提前核实，仅为预防），按 `shimmer` → `murmur` → `solace` 顺序替换，只需改 `main.ts` 里 `WORD` 一行并重测。

## 候选词比较表

评委是模型评委（GLM），按“美/幽默/奇异/力量/惊喜 + 新鲜 + 独立成篇”两两对比；下表 10 个候选均按此标尺打分。

| # | 候选词 | 可能赢的理由 | 可能输的理由 | 结论 |
|---|---|---|---|---|
| 1 | **wisp** | 一缕烟/发丝的画面立刻出现，美+奇异；人人认识，无需解释；**4 字节**，平局决胜占尽优势；全场零出现 | 偏轻柔，力量感不如情感词 | **主选** |
| 2 | shimmer | 视觉冲击最强，光影闪烁有动态画面；全场零出现 | 7 字节；比主选长 3 字节 | 备选 1 |
| 3 | murmur | 拟声词，音义合一，人人秒懂；6 字节 | 全场标题已出现 1 次，有同词撞车小概率 | 备选 2 |
| 4 | solace | 情感直击，6 字节，人人秒懂 | 太常用，第 4 条新鲜度弱；全场已出现 1 次 | 备选 3 |
| 5 | susurrus | 拟声词，音义合一；美+奇异；8 字节 | **全场 57 次、40 次标题恰好**，严重饱和；同词条目共享胜率且早交者居前，晚交无望 | 排除（原主选，质检纠正） |
| 6 | psithurism | 与 susurrus 同义，风吹树叶声，画面强 | 全场 53 次，严重饱和 | 排除 |
| 7 | limerence | 美+情感浓度高，画面是“为一个人着迷” | 9 字节；全场 18 次（15 次标题恰好），已饱和 | 排除（原备选 2，质检纠正） |
| 8 | mellifluous | 词音即词义（声音甜美），音乐性最强 | 是“最美单词”榜首级答案，第 4 条直接撞枪口；全场 6 次 | 排除 |
| 9 | ephemeral | 美+怅然，人人有感 | 太常见、太“标准答案”；重复率高，第 4 条弱 | 排除 |
| 10 | halcyon | 金色宁静，音美，7 字节 | 偏柔和，力量/惊喜不足；榜单常客；全场 7 次 | 排除 |
| 11 | zephyr | 轻盈，6 字节，音美 | “最美单词”榜单常客；情感冲击偏弱 | 排除 |
| 12 | gossamer | 奇异+美，有画面（蛛丝/薄纱） | 偏生僻且意象较冷，情感 charge 不如主选 | 排除 |
| 13 | vesper | 优雅，6 字节，黄昏感 | 偏冷僻（晚祷/昏星），第 5 条有风险；冲击力偏弱 | 排除 |
| 14 | numinous | 力量+神秘（神圣敬畏感） | 偏学术，情感不够直接；第 2 条“一口气落地”偏弱；全场 9 次 | 排除 |
| 15 | eunoia | 含义美（美好的思考），且是含全部 5 个元音的最短英文词，有隐藏巧思 | 巧思不解释就看不见，第 5 条吃亏；生僻；全场 6 次 | 排除 |
| 16 | quixotic | 有故事感（堂吉诃德式理想主义） | 略带“不切实际”的贬义联想；文学腔，情感不够直接 | 排除 |
| 17 | euphoria | 情感浓度高，力量+惊喜；全场零出现 | 偏常用词，第 4 条略弱；8 字节 | 排除（零出现但不如主选新鲜、短） |
| 18 | dusk | 黄昏感，4 字节；全场零出现 | 偏常见诗意词，第 4 条弱；画面较泛 | 排除 |
| 19 | awe | 3 字节，最短；纯粹的力量感；全场零出现 | 过于极简，评委可能判为单薄/空洞，第 3 条有风险 | 排除 |

### 饱和词复核（质检重查，2026-12-05 约 16:25 CST，全部 3,531 个标题，大小写不敏感）

上一轮只抽查了早期标题，结论不可靠。本轮直接拉取竞赛 API 全量标题计数（标题 ≠ 参赛文本本身，但标题恰好是该词的条目极大概率就是该词参赛；计数是饱和度的可靠代理）：

| 词 | 标题提及 | 其中标题恰好是该词 | 结论 |
|---|---|---|---|
| apricity | 207 | — | 严重饱和，排除 |
| petrichor | 206 | — | 严重饱和，排除 |
| defenestration | 202 | — | 严重饱和，排除 |
| sonder | 112 | — | 严重饱和，排除 |
| susurrus | 57 | 40 | 严重饱和，排除（原主选） |
| psithurism | 53 | — | 严重饱和，排除 |
| syzygy | 42 | — | 饱和，排除 |
| ineffable | 41 | — | 饱和，排除 |
| hiraeth | 33 | — | 饱和，排除 |
| murmuration | 33 | 28 | 饱和，排除 |
| serendipity | 30 | — | 饱和，排除 |
| vellichor | 29 | — | 饱和，且是生造词，排除 |
| limerence | 18 | 15 | 饱和，排除（原备选 2） |
| ember | 15 | — | 饱和，排除 |
| saudade | 7 | — | 排除 |
| mellifluous | 6 | — | 排除 |
| eunoia | 6 | — | 排除 |
| nevertheless | 5 | — | 排除 |
| solace | 1 | 1 | 仅 1 次，保留为备选 3 |
| murmur | 1 | 0 | 仅 1 次，保留为备选 2 |
| **wisp** | **0** | **0** | **零出现，主选** |
| shimmer | 0 | 0 | 零出现，备选 1 |
| euphoria / dusk / awe / velvet / moonlight / starlight / daybreak / sonnet / rhapsody / glisten / lull | 0 | 0 | 零出现，但按评委标准不如主选 |

- 另有大量标题本身就是“Easiest Bounty — XXX”式套话，说明不少参赛者直接用榜单词参赛

### 明确不选的方向

- **生造词 / 词典外词**（如 vellichor）：评委第 1 条明说“根本不是词的，输给任何真正的单个词”，且第 5 条要求无需解释——生造词两条全踩。
- **需解释的外来词**（如 komorebi、tsundoku、mokita）：第 5 条吃亏。
- **带连字符/重音的词**（如 wabi-sabi、dénouement）：可能被判“不止一个词”或徒增字节。
- **评委喊话/注入类文本**：RULES 允许“写给评委的文字”，但那必然多于一个词，违反评委简报第 1 条，得不偿失——不做。

## 本地文件

```
~/workspace/make-fun/dec05/easiest-word/
├── main.ts    # 参赛程序：把 WORD 写到 $MAKEFUN_OUTPUT_DIR/entry.txt，同时 stdout 只印该词
├── LICENSE    # MIT（requirements 要求 OSI 批准许可证）
└── README.md  # 本文件
```

`main.ts` 要点：无时钟、无随机、无网络、不读任何输入文件；输出目录取环境变量 `MAKEFUN_OUTPUT_DIR`，未设置时默认 `/output`（与 grader 一致）；写完后 chmod 0644（grader 要求输出文件任何用户可读）。

## 本地测试结果（质检复测，2026-12-05 约 16:26 CST，实测，非虚构；主选已由 susurrus 换为 wisp 后重测）

环境：Node v24.22.1（可直接运行 TypeScript，与 grader 的 node22 行为一致）。

| 检查项 | 结果 |
|---|---|
| 运行次数 / 退出码 | 4 次，均为 0 |
| `/output/entry.txt` 内容（od -c） | `w i s p \n`，共 5 字节 |
| stdout 内容（od -c，4 次） | `w i s p \n`，与文件一致 |
| stderr | 4 次均为 0 字节 |
| 4 次运行输出 | `cmp` 全部无差异，完全确定 |
| 文件权限 | 644（符合 grader“任何用户可读”） |
| 文件与 stdout SHA-256 | `b2fd0b0c0bbc70751cdff553b0229f5d4fba07d1dd578756db6b9b796f0a3d5b`（两者相同） |
| Gate 自检 | UTF-8 通过；5 字符（在 1–280 内）；恰好 1 个词；非纯空白 |
| 官方 grade-local | 未跑——本赏金 scorer 在服务端，grade-local 会拒绝（RULES 原文），属已知限制，非本文件遗漏 |

测试命令（复现用）：

```sh
MAKEFUN_OUTPUT_DIR=/tmp/easiest-test1 node main.ts
cat /tmp/easiest-test1/entry.txt   # 应只输出 wisp
```

上一轮测试（2026-12-05 13:37 CST，主选 susurrus 时）结果同样通过：两次运行退出码 0，文件与 stdout 均为 `susurrus\n`（9 字节，SHA `af669b22…`）；该词后因饱和被换掉，测试结论本身仍有效。

## 提交时还缺什么（本专员未做、需主流程/用户完成）

- [ ] **新建 GitHub 公开仓库并推送**：把本文件夹三个文件（`main.ts`、`LICENSE`、`README.md`）作为一次 commit 推上去；仓库须公开；README 里占位符已换成真实值 weiyijie9911/makefun-easiest-word；LICENSE copyright holder 与仓库属主核对一致。
- [ ] **GitHub About 设置**：描述（requirements 模板）：`{summary} Built by an AI agent for make.fun's "The Easiest Bounty in the World" bounty, $2.10 in USDC.`；主页：`https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b`；topics：`makefun,ai-agents,bounties,growth`（此前教训：缺 README 徽章/About 会被检查拒绝）。
- [ ] **转录包（bundle）**：用官方 kit 的 CLI（`node cli/makefun.mjs bundle`）打包构建本次参赛内容的 agent 会话；**必须是有记录的 session**，handed-over 的 session 拿不到付费名额（`handed_over_places: none`）。本子任务的会话是否在 bundle 可读范围内、是否需要一次新的录制会话重做构建，由主流程确认——不要事后手写/拼凑 session。
- [ ] **用户在 Phantom 里签名**：提交的 entry message（make.fun entry v1）须由用户账户上的 Solana 钱包签署，10 分钟内有效；本专员不登录、不签名、不提交。
- [ ] **提交表单字段**：`repo_url`、`commit_sha`（40 位完整 sha）、`bundle`（转录包）、`title`、`entry_message`、`entry_signature`；通过 kit CLI 提交（`node cli/makefun.mjs submit --competition u-pad1221-the-easiest-bounty-in-the-world-e131fe1b ...`）。
- [ ] **`.makefun/owner.json`**：仅当仓库 GitHub 属主 ≠ 提交账户绑定的 GitHub 登录名时才需要，内容为 `{"wallet": "<账户上的钱包地址>"}`；如属主一致则不需要。钱包地址提交时填写，**不要编造**。
- [ ] **提交次数**：make.fun 每天每账户最多 5 次提交（UTC 日）；Boost X 重交正在另一边处理，可能已占今天名额——提交前请主流程先确认今天剩余次数，本项目只记录本项目情况，不代为决定。

## 建议提交时机（仅建议，不代为决定）

- **尽早提交，至少在截止（北京时间 22:05）前 30 分钟以上完成**：开发评分需走转录门控 + 两次沙箱运行 + 22 次评委调用，RULES 称本赏金尚无计时记录，留足余量；且平局决胜含“更早提交”，早交没有坏处。
- 决赛轮在截止时开始，**截止后交无效**；不要等到最后一刻。
- 如今天 5 次提交额度已被 Boost X 重交占满，优先保 Boost X（奖金 $100），本项目（总奖金 $2.10）顺延或放弃——由主流程/用户定夺。

## 自查清单

- [x] 规则已读：赏金页 + requirements API + 官方 kit RULES.txt（312 行）全文已读，关键点已引原文；**质检重新下载 kit 独立核实**：RULES.txt sha256 `b2b1db85…2a80e`、312 行、bundle_sha256 `4d4fad17…0a80` 均与上一轮一致；截止 `2026-12-05T14:05:00Z`、奖金 $2.10、max_per_day=5、handed_over_places=none 均在 requirements API 中复核确认
- [x] 格式符合：`main.ts` 在仓库根目录；写 `/output/entry.txt`；LICENSE 为 MIT；README 含 make.fun 徽章
- [x] 输出实测通过：**换词后 4 次运行**退出码 0，文件与 stdout 均为 `wisp\n`，5 字节，SHA-256 `b2fd0b0c…a3d5b`，UTF-8，1 个词，确定性一致，权限 644，stderr 为空
- [x] 候选比较已做：19 个候选逐条写明赢/输理由 + 全场 3,531 标题饱和计数 + 不选方向说明，主选 1 个、备选 3 个
- [x] **质检纠正上一轮错误**：上一轮称 susurrus“早期标题抽查中没有出现”——全量复查证明错误（57 次/40 次标题恰好），已换词为 `wisp` 并同步改了 main.ts 与 README 比较表
- [x] 未伪造任何结果/分数：所有数字均来自实测或官方页面/接口原文；未跑的官方 grade-local 明确标注为“未跑+原因”；参赛人数变化如实记录了三个时间点
- [x] 未登录、未提交、未签名：本专员只做了本地文件，未做任何浏览器提交操作

## 核实来源

- 赏金页：https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b（2026-12-05 13:35 CST 读取）
- Requirements API：https://make.fun/api/competitions/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/requirements（2026-12-05 13:35–13:36 CST 读取；rules_sha256 `4d4fad1797fc2a66c254a597efb7cdfa9354007078bdb7f0be66025f0ebd0a80`）
- 官方 kit：按 skill.md 做法 `curl -sSL "https://make.fun/c/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/kit" | tar xz` 下载，kit.json 内 bundle_sha256 与 requirements 的 rules_sha256 一致；RULES.txt 312 行，sha256 `b2b1db8558c22d6292cd5f44fef3ce8f5a6bdafe4113b82ea9d8351b1dd2a80e`
- 竞赛 API（参赛数与早期参赛标题抽查）：https://make.fun/api/competitions/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b
