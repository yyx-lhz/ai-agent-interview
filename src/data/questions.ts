import type { Question } from '../types'

export const questions: Question[] = [
  // ========== Agent 面试题 (16题) ==========
  {
    id: 1, category: 'agent', categoryLabel: 'Agent 面试题',
    title: '什么是 Agent？与大模型有什么本质不同？',
    tags: ['Agent概念', '架构'],
    answer: `**Agent** = LLM + 规划 + 记忆 + 工具使用，是一个能够自主感知环境、制定计划、执行行动并反思调整的智能体。

**与大模型的本质区别：**
- **LLM**：输入文本 → 输出文本，被动响应，无自主行动能力
- **Agent**：有目标驱动的自主决策能力，能调用工具、与环境交互、多步推理

核心差异在于 Agent 具备 **自主性**：能主动分解任务、调用工具、记忆上下文、反思纠错，而不仅仅是补全文本。`
  },
  {
    id: 2, category: 'agent', categoryLabel: 'Agent 面试题',
    title: 'Agent 的基本架构由哪些核心组件构成？',
    tags: ['Agent概念', '架构'],
    answer: `Agent 的核心四组件：

1. **LLM（大脑）**：负责推理、规划、决策
2. **规划模块（Planning）**：任务分解、制定执行计划、反思调整
3. **记忆模块（Memory）**：
   - 短期记忆：当前对话上下文
   - 长期记忆：向量数据库存储的历史经验
4. **工具使用（Tool Use）**：调用外部 API、数据库、代码执行器等

数据流：用户输入 → 规划模块分解 → LLM 推理 → 工具调用 → 结果反馈 → 记忆存储 → 循环`
  },
  {
    id: 3, category: 'agent', categoryLabel: 'Agent 面试题',
    title: 'Workflow、Agent、Tools 这三个的概念和区别介绍一下？',
    tags: ['Workflow', '架构'],
    answer: `- **Tools**：单一功能的能力单元（如搜索、计算、API 调用），无自主决策，输入→输出
- **Workflow**：预定义的执行流程图，确定性步骤编排（DAG），适合已知流程
- **Agent**：LLM 自主决策下一步做什么，非确定性，适合开放场景

**关键区别**：Workflow 是 "人定流程，机器执行"；Agent 是 "人定目标，机器规划执行"。Agent 可以动态选择是否使用某个 Tool 或 Workflow。`
  },
  {
    id: 4, category: 'agent', categoryLabel: 'Agent 面试题',
    title: '了解哪些其他的 Agent 设计范式？Agent 和 Workflow 的区别是什么？',
    tags: ['设计范式', 'Workflow'],
    answer: `**Agent 设计范式：**
- **ReAct**：Reasoning + Acting，交替推理和行动
- **Plan-and-Execute**：先规划再执行
- **Reflection**：执行后自我反思、优化
- **ReWOO**：Reasoning WithOut Observation，减少工具调用等待
- **LLM Compiler**：并行执行独立子任务

**Agent vs Workflow：**
- Workflow：确定性、可预测、适合标准化流程
- Agent：非确定性、灵活、适合复杂多变任务
- 实际项目常混合使用：确定性步骤用 Workflow，不确定的部分用 Agent`
  },
  {
    id: 5, category: 'agent', categoryLabel: 'Agent 面试题',
    title: 'Agent 推理模式有哪些？ReAct 是啥？具体是怎么实现的？',
    tags: ['ReAct', '推理模式'],
    answer: `**ReAct** = Reasoning（推理） + Acting（行动）交替循环：

\`\`\`
Thought: 我需要先搜索相关信息
Action: search("AI Agent 架构")
Observation: 搜索结果...
Thought: 根据搜索结果，我需要进一步...
Action: ...
\`\`\`

**实现方式：**
1. Prompt 中定义 ReAct 格式（Thought/Action/Observation 循环）
2. 解析 LLM 输出中的 Action
3. 执行 Action（工具调用）
4. 将 Observation 反馈给 LLM
5. 循环直到触发 Finish Action

其他推理模式：**CoT**（链式推理）、**ToT**（思维树）、**Self-Consistency**（多路径投票）`
  },
  {
    id: 6, category: 'agent', categoryLabel: 'Agent 面试题',
    title: 'ReAct、Plan-and-Execute、Reflection 三种范式有什么核心区别？实际项目中该如何选型？',
    tags: ['设计范式', '选型'],
    answer: `| 范式 | 特点 | 适用场景 |
|------|------|----------|
| **ReAct** | 边推理边行动，交替进行 | 信息检索、简单任务 |
| **Plan-and-Execute** | 先制定完整计划，再逐步执行 | 复杂多步任务、可预测场景 |
| **Reflection** | 执行后自我评估，修正错误 | 需要质量保证的场景 |

**选型建议：**
- 简单查询/搜索 → ReAct
- 代码生成/复杂分析 → Plan-and-Execute
- 需要高质量输出（如写作、翻译）→ Reflection
- 实际项目常组合使用：Plan → Execute(ReAct) → Reflect → 迭代`
  },
  {
    id: 7, category: 'agent', categoryLabel: 'Agent 面试题',
    title: '复杂任务怎么做的任务拆分？为什么要拆分？效果如何提升？',
    tags: ['任务拆分', '规划'],
    answer: `**为什么拆分：**
- 降低单次推理复杂度，减少幻觉
- 并行执行子任务，提升效率
- 便于追踪进度和错误定位

**拆分方法：**
1. **LLM 自主拆分**：Prompt 让 LLM 输出子任务列表
2. **模板拆分**：预定义常见任务的分解模板
3. **递归拆分**：子任务可继续分解（树状结构）

**效果提升：**
- 任务完成率从 ~40% 提升到 ~80%（复杂任务）
- 可并行子任务并行执行，耗时减半
- 错误可局部重试，不污染全局`
  },
  {
    id: 8, category: 'agent', categoryLabel: 'Agent 面试题',
    title: '请你介绍一下 AI Agent 的记忆机制，并说明在实际开发中应该如何设计记忆模块？',
    tags: ['记忆机制', '架构设计'],
    answer: `**三级记忆体系：**

1. **工作记忆（Working Memory）**：当前对话上下文窗口
   - 实现：消息列表，滑动窗口管理

2. **短期记忆（Short-term）**：会话级信息
   - 实现：摘要压缩、关键信息提取

3. **长期记忆（Long-term）**：跨会话持久化
   - 实现：向量数据库 + 结构化存储

**实际设计建议：**
- 工作记忆：保持关键信息在上下文窗口内，其余压缩为摘要
- 短期记忆：用 Redis/内存存储会话状态
- 长期记忆：Embedding → 向量数据库（Milvus/Pinecone/Chroma），检索 top-k 相关内容注入上下文`
  },
  {
    id: 9, category: 'agent', categoryLabel: 'Agent 面试题',
    title: 'Agent 的长短期记忆系统怎么做的？记忆是怎么存的？粒度是多少？怎么用的？',
    tags: ['记忆机制', '实现细节'],
    answer: `**存储粒度：**
- **对话级**：整段对话的摘要
- **事实级**：提取的原子事实（用户偏好、知识片段）
- **事件级**：关键交互事件记录

**存储流程：**
1. 对话结束 → LLM 提取关键信息
2. 关键信息 → Embedding 模型生成向量
3. 向量 + 元数据 → 存入向量数据库

**使用流程：**
1. 新对话开始 → 用户问题 Embedding
2. 向量相似度检索 → 召回 top-k 相关记忆
3. 注入上下文 → LLM 参考记忆回答

**压缩策略**：旧对话摘要替代原文、只保留关键事实、LRU 淘汰`
  },
  {
    id: 10, category: 'agent', categoryLabel: 'Agent 面试题',
    title: '什么是 Multi-Agent？',
    tags: ['Multi-Agent', '架构'],
    answer: `**Multi-Agent 系统**：多个 Agent 协作完成复杂任务的架构。

**核心特征：**
- 每个 Agent 有独立的角色、能力和目标
- Agent 之间通过通信协议交互（自然语言或结构化消息）
- 整体任务通过协作/竞争机制完成

**常见模式：**
- **分工协作**：不同 Agent 负责不同子任务
- **辩论模式**：多个 Agent 讨论达成共识
- **层级结构**：主 Agent 调度子 Agent

**典型应用**：代码生成（设计 Agent + 编码 Agent + 测试 Agent + 审查 Agent）`
  },
  {
    id: 11, category: 'agent', categoryLabel: 'Agent 面试题',
    title: '说说 Single-Agent 和 Multi-Agent 的设计方案？',
    tags: ['Multi-Agent', '架构设计'],
    answer: `**Single-Agent 方案：**
- 适用：任务单一、流程清晰
- 优点：简单、延迟低、成本低
- 缺点：复杂任务能力有限

**Multi-Agent 方案：**
- **层级式**：主 Agent 分配任务给子 Agent
- **流水线式**：Agent A → Agent B → Agent C
- **辩论式**：多 Agent 讨论，投票决策
- **黑board式**：共享记忆空间，各 Agent 读写

**选型原则：**
- 任务复杂度 ↑ → 倾向 Multi-Agent
- 延迟要求 ↑ → 倾向 Single-Agent
- 预算有限 → 先 Single-Agent，按需升级`
  },
  {
    id: 12, category: 'agent', categoryLabel: 'Agent 面试题',
    title: 'Agent 记忆压缩通常有哪些方法？',
    tags: ['记忆机制', '优化'],
    answer: `**记忆压缩方法：**

1. **摘要压缩**：LLM 将长对话总结为简短摘要
2. **关键信息提取**：只保留事实/决策/偏好，丢弃冗余对话
3. **滑动窗口**：保留最近 N 轮对话，旧内容丢弃或压缩
4. **分层压缩**：短期→中期→长期，逐层压缩
5. **向量检索替代**：不压缩，而是按需检索相关内容

**实际策略：**
- 最近 5 轮保留原文，5-20 轮摘要，20 轮以上只保留关键事实
- 重要决策/用户偏好永久保留
- 工具调用结果只保留结论，丢弃中间过程`
  },
  {
    id: 13, category: 'agent', categoryLabel: 'Agent 面试题',
    title: '在工程实践中，为什么有时候选择「手搓」Agent，而不是直接用成熟框架？',
    tags: ['工程实践', '框架'],
    answer: `**手搓 vs 框架对比：**

| 维度 | 手搓 | 框架（LangChain/AutoGen等） |
|------|------|---------------------------|
| 灵活性 | ✅ 完全控制 | ❌ 受框架约束 |
| 调试 | ✅ 逻辑透明 | ❌ 黑盒抽象 |
| 性能 | ✅ 无额外开销 | ❌ 多层封装 |
| 定制化 | ✅ 任意定制 | ❌ 需要 hack |
| 开发速度 | ❌ 较慢 | ✅ 快速搭建 |

**选择手搓的场景：**
- 对性能/延迟有极致要求
- 需要深度定制的 Agent 逻辑
- 团队有能力维护且长期迭代
- 框架抽象反而增加复杂度的小项目`
  },
  {
    id: 14, category: 'agent', categoryLabel: 'Agent 面试题',
    title: '如何赋予 LLM 规划能力？',
    tags: ['规划能力', 'Prompt工程'],
    answer: `**赋予 LLM 规划能力的方法：**

1. **Prompt Engineering**：
   - Few-shot 示例展示规划过程
   - 结构化输出要求（先计划，再执行）
   - "Let's think step by step" 引导

2. **ReAct 模式**：在 Thought 阶段进行规划推理

3. **Plan-and-Execute**：
   - 第一阶段：LLM 生成完整计划（JSON 格式）
   - 第二阶段：按计划逐步执行
   - 每步执行后可调整计划

4. **思维树（ToT）**：多路径探索，评估后选最优路径

5. **Reflexion**：执行失败后反思，改进计划

**关键 Prompt 技巧**：明确要求 LLM "先列出步骤，再逐步执行" 比直接要求答案效果好很多。`
  },
  {
    id: 15, category: 'agent', categoryLabel: 'Agent 面试题',
    title: '讲讲 Agent 的反思机制？为什么要用反思？具体怎么实现？',
    tags: ['反思机制', 'Reflection'],
    answer: `**为什么需要反思：**
- LLM 可能产生幻觉或错误推理
- 工具调用可能失败或返回不相关结果
- 复杂任务需要多轮迭代优化

**实现方式：**

1. **自我批评（Self-Critique）**：
   - 执行后让 LLM 评估自己的输出质量
   - "你的回答是否准确？有没有遗漏？"

2. **Reflexion 模式**：
   - 执行 → 评估结果 → 如果失败 → 反思原因 → 重试
   - 反思结果存入长期记忆

3. **外部验证**：
   - 工具调用结果校验
   - 代码执行结果检查
   - 人工反馈回路

**实际效果**：反思机制可使任务成功率提升 20-30%`
  },
  {
    id: 16, category: 'agent', categoryLabel: 'Agent 面试题',
    title: '如何设计多 Agent 的协作与动态切换机制？',
    tags: ['Multi-Agent', '协作', '架构设计'],
    answer: `**协作机制设计：**

1. **消息传递**：Agent 间通过结构化消息（JSON）通信
2. **共享记忆**：向量数据库 + 共享状态存储
3. **任务队列**：主 Agent 分发任务到消息队列
4. **事件驱动**：Agent 订阅/发布事件

**动态切换策略：**
- **意图识别路由**：用户意图 → 匹配最适合的 Agent
- **能力注册**：每个 Agent 注册自己的能力描述
- **负载均衡**：同类型多 Agent 实例轮询

**实际架构：**
\`\`\`
用户 → 路由 Agent → 意图识别
                    ├→ 编码 Agent
                    ├→ 搜索 Agent
                    └→ 分析 Agent
                 结果聚合 Agent → 用户
\`\`\``
  },

  // ========== RAG 面试题 (20题) ==========
  {
    id: 17, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '什么是 RAG？详细描述一个完整 RAG 系统的详细工作流程？',
    tags: ['RAG概念', '工作流'],
    answer: `**RAG**（Retrieval-Augmented Generation）检索增强生成：在 LLM 生成回答前，先从外部知识库检索相关信息，将检索结果注入上下文，使 LLM 基于检索到的知识生成回答。

**完整工作流程：**

1. **离线阶段（索引构建）**：
   - 文档收集 → 文档切割（Chunking） → Embedding 向量化 → 存入向量数据库

2. **在线阶段（查询&生成）**：
   - 用户查询 → Query 改写/优化 → Embedding → 向量相似度检索 → 召回 top-k 文档 → Rerank 重排序 → 拼接上下文 → LLM 生成回答

**关键组件**：文档处理器、Embedding 模型、向量数据库、检索器、重排序器、LLM`
  },
  {
    id: 18, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '大模型的 RAG 主要用来解决什么问题？',
    tags: ['RAG概念', '应用场景'],
    answer: `RAG 主要解决以下问题：

1. **知识时效性**：LLM 训练数据有截止日期，RAG 可接入最新知识
2. **幻觉问题**：LLM 可能编造事实，RAG 提供可溯源的准确信息
3. **私有知识**：企业私有文档 LLM 未见过，RAG 可接入内部知识库
4. **可解释性**：RAG 可引用来源，回答可追溯
5. **成本**：避免频繁微调，知识更新只需更新向量库

**典型场景**：企业知识库问答、客服系统、法律/医疗文档分析、学术研究辅助`
  },
  {
    id: 19, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '相比直接微调 LLM，RAG 解决了什么问题？微调和 RAG 各自的优劣势是什么？',
    tags: ['RAG vs 微调', '选型'],
    answer: `| 维度 | RAG | 微调 |
|------|-----|------|
| 知识更新 | ✅ 实时更新向量库 | ❌ 需要重新训练 |
| 成本 | ✅ 低，无需 GPU | ❌ 高，需要 GPU |
| 可解释性 | ✅ 可溯源 | ❌ 黑盒 |
| 领域理解 | ❌ 浅层检索 | ✅ 深层理解 |
| 推理能力 | ❌ 不改变模型能力 | ✅ 可注入推理模式 |
| 幻觉控制 | ✅ 有据可查 | ❌ 可能学到错误知识 |

**最佳实践**：RAG + 微调组合 —— 微调提升领域理解，RAG 提供最新知识`
  },
  {
    id: 20, category: 'rag', categoryLabel: 'RAG 面试题',
    title: 'RAG 中的文档是怎么存的？粒度是多大？详细说说文档切割（Chunking）策略？',
    tags: ['文档切割', 'Chunking'],
    answer: `**存储方式**：文本 → 切割 → Embedding → 向量数据库（如 Milvus、Pinecone、Chroma）

**切割策略：**

1. **固定大小切割**（最常用）：
   - 如 512 token/chunk，128 token overlap
   - 简单但可能切断语义

2. **语义切割**：
   - 按段落/章节自然边界切割
   - 用 Embedding 相似度检测语义断点

3. **递归切割**：
   - 先按段落 → 段落太长按句子 → 句子太长按字符

4. **结构化切割**：
   - 针对 Markdown/HTML/代码 按语法结构切割

**粒度选择**：太小丢失上下文，太大检索精度下降。通常 256-1024 token 是较优范围。`
  },
  {
    id: 21, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '怎么规避语义被切割掉的问题？',
    tags: ['文档切割', '语义完整性'],
    answer: `**规避语义切割的方案：**

1. **Overlap 滑动窗口**：chunk 之间重叠 10-20%，保证边界信息不丢失
2. **语义切割**：用 Embedding 计算相邻句子相似度，相似度骤降处即为语义边界
3. **父子文档（Parent-Child）**：
   - 检索用小 chunk（精确匹配）
   - 返回大 chunk 或原文（完整上下文）
4. **句子窗口检索**：检索到目标句子后，扩展返回前后 N 句
5. **多粒度索引**：同时建大粒度（段落级）和小粒度（句子级）索引，混合检索`
  },
  {
    id: 22, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '在 RAG 中 Embedding 究竟是什么？如何选择和评估一个 Embedding 模型？',
    tags: ['Embedding', '模型选型'],
    answer: `**Embedding**：将文本映射为高维向量（如 768/1536 维），语义相似的文本向量距离近。

**选择 Embedding 模型考虑因素：**
- **维度**：越高表达能力越强，但存储和检索成本越高
- **最大序列长度**：是否能处理长文档
- **语言支持**：中英文多语言能力
- **领域适配**：通用 vs 垂直领域（如 BGE、E5）

**评估指标：**
- **MTEB 榜单**：标准评测基准
- **检索准确率**：Recall@K、MRR、NDCG
- **实际业务评测**：用自己的数据集做 A/B 测试

**常用模型**：OpenAI text-embedding-3、BGE-M3、E5、Jina Embeddings`
  },
  {
    id: 23, category: 'rag', categoryLabel: 'RAG 面试题',
    title: 'Embedding 有哪几种算法你了解过吗？',
    tags: ['Embedding', '算法'],
    answer: `**Embedding 算法演进：**

1. **静态词向量**：Word2Vec、GloVe、FastText —— 词级，不考虑上下文
2. **预训练语言模型**：BERT、RoBERTa —— 上下文相关，用 [CLS] token 或 mean pooling
3. **对比学习模型**：SimCSE、ConSERT —— 通过对比学习拉近相似句子
4. **指令微调模型**：Instructor —— 按任务指令生成不同 Embedding
5. **多阶段训练**：BGE、E5 —— 预训练 + 对比学习 + 指令微调

**当前主流**：基于 Decoder-only 架构的 Embedding 模型（如 E5-Mistral、GritLM），性能更优。`
  },
  {
    id: 24, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '什么是向量数据库？有没有做过向量数据库的对比选型？',
    tags: ['向量数据库', '选型'],
    answer: `**向量数据库**：专门存储和检索高维向量的数据库，核心能力是 ANN（近似最近邻）搜索。

**主流向量数据库对比：**

| 数据库 | 特点 | 适用场景 |
|--------|------|----------|
| **Milvus** | 分布式、高性能、功能全 | 大规模生产环境 |
| **Pinecone** | 全托管、零运维 | 快速上线、中小规模 |
| **Chroma** | 轻量、嵌入式、开源 | 原型开发、小规模 |
| **Qdrant** | Rust 编写、高性能 | 中大规模、性能敏感 |
| **Weaviate** | GraphQL API、混合搜索 | 需要结构化+向量混合查询 |
| **pgvector** | PostgreSQL 插件 | 已有 PG、省运维 |

**选型考虑**：规模、运维成本、是否需要混合查询、延迟要求、预算`
  },
  {
    id: 25, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '讲讲你用的向量数据库？数据量级是多大？性能如何？遇到过性能瓶颈吗？',
    tags: ['向量数据库', '性能'],
    answer: `**典型回答框架**（以 Milvus 为例）：

**数据量级**：百万级向量，维度 1536，总存储 ~10GB

**性能表现**：
- 索引类型：IVF_FLAT / HNSW
- 检索延迟：P99 < 50ms（top-10）
- 召回率：>95%

**常见性能瓶颈和优化：**
1. **索引选择不当** → 根据数据量选择合适的索引（小数据用 FLAT，大数据用 HNSW）
2. **维度灾难** → 考虑降维（PCA）或量化（PQ）
3. **冷启动慢** → 预热索引、使用 SSD
4. **并发不足** → 读写分离、增加副本
5. **过滤慢** → 标量索引 + 分区剪枝`
  },
  {
    id: 26, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '你使用 RAG 给大模型一个输入，系统是怎样的工作流程？',
    tags: ['RAG', '工作流'],
    answer: `**在线推理流程：**

1. **Query 接收** → 用户输入原始问题
2. **Query 改写** → LLM 改写优化查询（扩展、纠错、消歧）
3. **多路召回** → 向量检索 + 关键词检索并行
4. **融合排序** → RRF（Reciprocal Rank Fusion）融合
5. **Rerank** → 用 Cross-Encoder 模型精排
6. **上下文拼接** → top-k 文档 + System Prompt + 用户问题
7. **LLM 生成** → 模型基于检索内容生成回答
8. **后处理** → 引用标注、格式整理、安全过滤
9. **返回用户** → 回答 + 引用来源`
  },
  {
    id: 27, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '请你介绍一下向量检索和关键词检索的区别？',
    tags: ['检索', '对比'],
    answer: `| 维度 | 向量检索 | 关键词检索（BM25） |
|------|----------|---------------------|
| 原理 | 语义相似度 | 词频匹配 |
| 优势 | 理解语义，同义词/改写 | 精确匹配，专有名词 |
| 劣势 | 可能语义漂移 | 无法理解同义词 |
| 速度 | 较慢（ANN） | 快（倒排索引） |
| 资源 | 需要 GPU/向量库 | 轻量 |

**最佳实践**：混合检索（Hybrid Search）—— 向量检索保证语义覆盖，关键词检索保证精确匹配，融合后效果最优。`
  },
  {
    id: 28, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '如何润色用户的 Query（Query Rewrite）？目的是什么？',
    tags: ['Query优化', 'RAG'],
    answer: `**Query Rewrite 的目的：**
- 用户输入口语化、不完整、有歧义
- 改写后检索命中率显著提升

**常见改写策略：**

1. **消歧**："苹果怎么样" → "苹果公司最新产品怎么样"
2. **补全**：结合对话历史补全省略信息
3. **扩展**：生成多个查询变体，增加召回
4. **分解**：复杂问题拆成多个子查询

**实现**：用 LLM + 专门的改写 Prompt，或专用小模型（如 Query2doc）`
  },
  {
    id: 29, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '什么是多路召回？具体怎么做？',
    tags: ['多路召回', '检索优化'],
    answer: `**多路召回**：用多种检索策略并行召回，再融合排序，取长补短。

**常见召回路径：**
1. **向量召回**：语义相似度 → 覆盖面广
2. **关键词召回**：BM25 → 精确匹配
3. **实体召回**：NER 实体链接 → 结构化知识
4. **图谱召回**：知识图谱关系 → 关联知识

**融合方法：**
- **RRF**（Reciprocal Rank Fusion）：按排名倒数加权融合
- **加权求和**：不同路不同权重
- **学习排序**：用模型学习融合权重

**效果**：多路召回通常比单路召回提升 10-20% 的检索准确率。`
  },
  {
    id: 30, category: 'rag', categoryLabel: 'RAG 面试题',
    title: 'RAG 检索优化策略有哪些？',
    tags: ['检索优化', 'RAG'],
    answer: `**检索优化全景：**

**查询侧：**
- Query Rewrite（查询改写）
- HyDE（生成假设文档再检索）
- Multi-Query（生成多个查询变体）

**索引侧：**
- 优化 Chunk 大小和 Overlap
- 多粒度索引（句子级 + 段落级）
- 元数据过滤索引

**检索侧：**
- 多路召回 + 融合
- Rerank（Cross-Encoder 精排）
- 迭代检索（检索 → 评估 → 补充检索）

**上下文侧：**
- 上下文压缩（去除冗余）
- 重排序（相关性 > 多样性排序）
- 引用标注（来源追溯）`
  },
  {
    id: 31, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '了解哪些更复杂的 RAG 范式？',
    tags: ['高级RAG', '范式'],
    answer: `**高级 RAG 范式：**

1. **Self-RAG**：LLM 自我判断是否需要检索，以及检索结果是否相关
2. **Corrective RAG（CRAG）**：检索结果不相关时自动纠错，重新检索或使用 Web 搜索
3. **Graph RAG**：知识图谱 + RAG，实体关系增强检索
4. **Agentic RAG**：Agent 自主决策检索策略、多步检索
5. **HyDE**：先让 LLM 生成假设性答案，用假设答案做检索（解决 query-document gap）
6. **RAPTOR**：递归摘要树状索引，多粒度检索
7. **Adaptive RAG**：根据问题复杂度自适应选择检索策略`
  },
  {
    id: 32, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '在什么场景下，你会选择使用图数据库来增强传统的向量检索？',
    tags: ['Graph RAG', '图数据库'],
    answer: `**适用 Graph RAG 的场景：**

1. **实体关系密集型**：法律文书、医学知识、企业组织架构
2. **多跳推理**：需要跨越多个实体关系回答问题
3. **结构化知识**：已有知识图谱，需要融合非结构化文档

**Graph + Vector 混合方案：**
- 向量检索找到相关文档/段落
- 图数据库获取实体间关系
- 两者融合 → 更丰富的上下文

**典型技术栈**：Neo4j/Neptune + 向量数据库 + LLM
**代表框架**：Microsoft GraphRAG`
  },
  {
    id: 33, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '如何规避 RAG 系统中大模型的幻觉？',
    tags: ['幻觉', 'RAG优化'],
    answer: `**规避 RAG 幻觉的多层策略：**

1. **检索层**：
   - 提高检索质量（多路召回 + Rerank）
   - 相关性阈值过滤（不相关的不要）

2. **Prompt 层**：
   - 明确指示"只基于提供的文档回答"
   - "如果不确定，请说不知道"

3. **生成层**：
   - 要求引用具体来源
   - 事实性校验（用 NLI 模型检查生成内容是否被文档支持）

4. **后处理层**：
   - 引用验证（检查引用是否真实存在）
   - 矛盾检测

5. **反馈闭环**：
   - 用户反馈 → 标记幻觉 → 优化系统`
  },
  {
    id: 34, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '怎么量化你的 RAG 效果？',
    tags: ['RAG评估', '指标'],
    answer: `**RAG 评估维度：**

**检索质量：**
- Recall@K、MRR、NDCG、Hit Rate

**生成质量：**
- **忠实度（Faithfulness）**：回答是否基于检索内容（RAGAS 框架）
- **答案相关性（Answer Relevance）**：回答是否切题
- **上下文相关性（Context Relevance）**：检索内容是否与问题相关

**端到端评估：**
- 人工评估：准确性、完整性、有用性
- 自动化评估：RAGAS、TruLens、DeepEval

**评估数据集**：构建覆盖各类问题的测试集，每个 case 标注 ground truth`
  },
  {
    id: 35, category: 'rag', categoryLabel: 'RAG 面试题',
    title: 'RAG 知识库如何实现动态与持续更新？',
    tags: ['知识库更新', '运维'],
    answer: `**更新策略：**

1. **全量重建**：定期重新索引全部文档（简单但耗时）
2. **增量更新**：仅处理新增/修改的文档
3. **实时更新**：文档变更 → 消息队列 → 重新 Embedding → 更新向量库

**实现方案：**
- 文档变更监听（Webhook/定时扫描/文件系统监听）
- 变更事件 → 消息队列（Kafka/RabbitMQ）
- 消费端异步处理 Embedding 更新
- 向量库 upsert 操作

**挑战：**
- 删除/过期内容如何从向量库移除
- 更新期间的一致性保证
- 大规模更新的性能影响`
  },
  {
    id: 36, category: 'rag', categoryLabel: 'RAG 面试题',
    title: '在实际落地中，你觉得 RAG 最难的地方是哪里？',
    tags: ['RAG', '实战难点'],
    answer: `**RAG 落地难点 Top 5：**

1. **文档解析**：PDF/扫描件/表格/图片 → 结构化文本，远比想象复杂
2. **检索质量不稳定**：看似简单的查询检索不到，看似不相关的反而被召回
3. **分块策略难调**：没有一刀切的 Chunk 大小，不同文档类型需要不同策略
4. **幻觉依然存在**：检索到了正确内容，模型可能忽略或用错
5. **评估体系不成熟**：缺乏公认的自动化评估标准，人工评估成本高

**应对思路**：小范围验证 → 持续迭代 → 建立评估数据集 → 数据驱动优化`
  },

  // ========== LLM 工具调用面试题 (16题) ==========
  {
    id: 37, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: '什么是 Function Calling？原理是什么？',
    tags: ['Function Calling', '工具调用'],
    answer: `**Function Calling**：LLM 根据用户输入，自动判断需要调用哪个外部函数/API，并生成结构化的函数调用参数。

**原理：**
1. 定义函数 Schema（名称、描述、参数 JSON Schema）
2. 将 Schema 随请求发送给 LLM
3. LLM 判断是否需要调用函数
4. 如需调用，LLM 返回函数名 + 参数 JSON
5. 开发者执行函数，将结果返回给 LLM
6. LLM 基于函数结果生成最终回答

**本质**：LLM 被微调训练为可以输出特定格式的 JSON（函数名+参数），而非直接回答。`
  },
  {
    id: 38, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: 'LLM 是如何学会调用外部工具的？',
    tags: ['工具调用', '训练'],
    answer: `**LLM 工具调用能力的来源：**

1. **指令微调**：训练数据中包含大量 "用户问题 → 函数调用 JSON → 函数结果 → 最终回答" 的示例
2. **格式约束**：训练时强制模型输出特定 JSON Schema
3. **强化学习**：工具调用正确/错误的 Reward 信号反馈

**训练数据构造：**
- 人工标注工具调用场景
- 合成数据（用更强的模型生成工具调用示例）
- 实际生产数据回流

**关键**：模型不是真的"学会了用工具"——它学会了在合适的时候输出符合 Schema 的函数调用 JSON。`
  },
  {
    id: 39, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: '大模型的 Function Call 能力是怎么训练出来的？',
    tags: ['Function Calling', '训练'],
    answer: `**Function Calling 训练方法：**

1. **数据构造**：
   - 收集工具定义 → 用强模型（如 GPT-4）生成标注数据
   - 模板化构造：<工具定义, 用户query, 正确的函数调用JSON>

2. **微调阶段**：
   - SFT：用高质量标注数据做监督微调
   - 重点：模型要学会 "何时不调用工具" vs "调用哪个工具"

3. **对齐优化**：
   - RLHF/DPO：偏好对齐
   - 奖励信号：调用正确 +1，调用错误 -1，该调不调 -1

4. **多轮交互训练**：
   - 模拟多轮 tool calling 场景训练
   - 模型要学会根据工具返回结果调整后续行为`
  },
  {
    id: 40, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: '什么是 MCP（模型上下文协议）？讲讲它的核心内容？',
    tags: ['MCP', '协议'],
    answer: `**MCP**（Model Context Protocol）：Anthropic 提出的开放标准协议，定义 LLM 与外部工具/数据源之间的标准化通信方式。

**核心内容：**
- **Client-Server 架构**：LLM 应用是 Client，工具/数据源是 Server
- **标准化接口**：统一的 Tool 发现、调用、结果返回协议
- **传输层**：支持 stdio（本地进程）和 HTTP+SSE（远程服务）
- **安全模型**：OAuth 2.0 授权，权限控制

**核心概念：**
- **Resources**：暴露数据（文件、数据库记录等）
- **Tools**：暴露可执行功能（API 调用、计算等）
- **Prompts**：预定义的 Prompt 模板

**目标**：取代碎片化的 Function Calling 实现，建立统一的 "AI 应用 → 外部工具" 通信标准。`
  },
  {
    id: 41, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: 'MCP 由哪几部分组成？',
    tags: ['MCP', '架构'],
    answer: `**MCP 架构组成：**

1. **MCP Host**：LLM 应用（如 Claude Desktop、IDE），发起连接
2. **MCP Client**：在 Host 内运行的协议客户端，与 Server 通信
3. **MCP Server**：暴露工具/资源/能力的服务端

**核心 Primitives：**
- **Tools**：Model 可调用的函数（带参数 Schema）
- **Resources**：Model 可读取的数据（文件、API 响应等）
- **Prompts**：预定义的 Prompt 模板
- **Sampling**：Server 请求 LLM 生成内容（反向调用）

**生命周期：**
初始化 → 能力协商 → 工具发现 → 调用执行 → 结果返回`
  },
  {
    id: 42, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: 'MCP 和 Function Calling 有什么区别？有没有实际跑过 MCP？',
    tags: ['MCP', 'Function Calling', '对比'],
    answer: `| 维度 | Function Calling | MCP |
|------|-----------------|-----|
| 范围 | 单次 API 调用的工具选择 | 完整的工具生态系统协议 |
| 标准化 | 各模型自定义格式 | 开放标准，跨模型通用 |
| 工具发现 | 硬编码在请求中 | 动态发现 Server 能力 |
| 连接管理 | 无状态 | 持久连接，会话管理 |
| 安全 | 依赖应用层 | OAuth 2.0 标准授权 |
| 生态 | 孤立的工具定义 | 可复用的 Server 插件 |

**MCP 实际使用**：Claude Desktop 已集成 MCP，可通过配置文件添加各种 MCP Server（文件系统、数据库、API 等）。`
  },
  {
    id: 43, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: 'Function Calling 也属于工具调用，请问什么场景下使用 Function Calling，什么场景下使用 MCP？',
    tags: ['选型', 'MCP', 'Function Calling'],
    answer: `**Function Calling 适用场景：**
- 简单的 API 调用（天气、搜索、计算）
- 单一应用内工具调用
- 快速原型开发
- 工具数量和复杂度有限

**MCP 适用场景：**
- 多应用共享工具生态
- 复杂工具链（需要持久连接、会话管理）
- 需要标准化安全授权
- 构建可复用的工具插件市场
- 跨模型/跨平台工具互通

**简单判断**：一次性的简单工具用 Function Calling；需要复用、共享、标准化的工具生态用 MCP。`
  },
  {
    id: 44, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: '为什么有些特定的推理模型不支持 MCP 协议？',
    tags: ['MCP', '推理模型'],
    answer: `**推理模型不支持 MCP 的原因：**

1. **训练数据不含 MCP 格式**：推理模型专注于 CoT/推理能力，未在 MCP 格式数据上训练
2. **架构不兼容**：某些推理模型只有文本生成能力，没有 Tool Use 训练
3. **上下文窗口限制**：MCP 的工具定义 Schema 占用大量 token，推理模型上下文可能不足
4. **产品定位**：推理模型定位为 "纯推理引擎"，工具调用交给上层编排

**解决方案**：
- 使用支持 MCP 的网关/中间层做协议转换
- 由外层 Agent 框架（而非模型本身）处理 MCP 通信
- 将 MCP 工具转为 Function Calling 格式兼容`
  },
  {
    id: 45, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: 'Skill 是什么？',
    tags: ['Skill', '概念'],
    answer: `**Skill**：预封装的一组能力（Prompt + 工具 + 知识），可被 Agent 动态加载和调用，类似于给 Agent 安装的 "应用插件"。

**Skill 的组成：**
- **指令（Prompt）**：告诉 Agent 这个 Skill 做什么、何时使用
- **工具集（Tools）**：Skill 专属的外部工具/API
- **知识库（Knowledge）**：Skill 专属的参考文档/数据
- **示例（Examples）**：使用示例帮助 Agent 理解

**与 MCP 的关系**：Skill 是更高层抽象——一个 Skill 内部可能使用多个 MCP 工具。Skill 封装了 "做什么" 的领域知识，MCP 提供 "怎么做" 的工具连接。`
  },
  {
    id: 46, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: 'MCP 和 Agent Skill 的区别是什么？',
    tags: ['MCP', 'Skill', '对比'],
    answer: `| 维度 | MCP | Agent Skill |
|------|-----|-------------|
| 层级 | 基础设施/协议层 | 应用/业务层 |
| 关注点 | 如何连接工具 | 如何使用工具完成任务 |
| 内容 | 工具定义、连接、权限 | Prompt、工具编排、知识 |
| 复用 | 通用工具 Server | 领域特化的能力包 |
| 开发者 | 工具提供方 | Agent 应用开发者 |

**关系**：Skill 是 MCP 的上层消费者。一个 Skill "PDF 分析" 可能调用 MCP 的 "文件系统 Server" 和 "OCR Server"。`
  },
  {
    id: 47, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: 'Function Calling、Skill、MCP 这三个有什么区别？',
    tags: ['对比', '工具调用'],
    answer: `**三层级关系：**

1. **Function Calling**：底层 —— 单次 API 调用中让 LLM 选择并调用一个函数
2. **MCP**：中间层 —— 标准化的工具连接协议，定义 Client-Server 通信规范
3. **Skill**：上层 —— 封装完整的业务能力（Prompt + 工具组合 + 知识）

**类比**：
- Function Calling = 一个螺丝刀（单个工具）
- MCP = 工具接口标准（所有工具用同一种接口）
- Skill = 一本维修手册（告诉你用什么工具、怎么修）

**实际使用**：一个 Agent 应用可能 Skill 层做任务编排，MCP 层做工具连接，Function Calling 层做具体调用。`
  },
  {
    id: 48, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: '什么是 A2A 协议？它和 MCP 协议的区别是什么？',
    tags: ['A2A', 'MCP', '协议对比'],
    answer: `**A2A**（Agent-to-Agent Protocol）：Google 提出的 Agent 间通信协议标准。

**A2A vs MCP：**

| 维度 | A2A | MCP |
|------|-----|-----|
| 提出方 | Google | Anthropic |
| 通信对象 | Agent ↔ Agent | LLM ↔ 工具/数据 |
| 目标 | Agent 间互操作 | 模型连接外部世界 |
| 关注点 | 任务委托、结果协商 | 工具发现、能力调用 |

**互补关系**：A2A 管 Agent 之间怎么协作，MCP 管 Agent 怎么用工具。两者可以同时使用——MCP 连接工具，A2A 连接其他 Agent。`
  },
  {
    id: 49, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: 'MCP 协议通常采用什么通信方式？',
    tags: ['MCP', '通信方式'],
    answer: `**MCP 支持的传输方式：**

1. **stdio（标准输入输出）**：
   - 本地进程通信
   - Client 启动 Server 子进程，通过 stdin/stdout 传递 JSON-RPC 消息
   - 适用于本地工具（文件系统、数据库 CLI 等）

2. **HTTP + SSE（Server-Sent Events）**：
   - 远程服务通信
   - HTTP POST 发送请求，SSE 流式返回结果
   - 适用于远程 MCP Server

**选择**：本地工具用 stdio（零网络开销），远程/共享服务用 HTTP+SSE`
  },
  {
    id: 50, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: '说说 WebSocket 和 SSE 通信的区别及局限性？',
    tags: ['通信协议', 'WebSocket', 'SSE'],
    answer: `| 维度 | WebSocket | SSE |
|------|-----------|-----|
| 方向 | 全双工（双向） | 单向（服务器→客户端） |
| 协议 | ws:// 独立协议 | HTTP 协议扩展 |
| 断线重连 | 需手动实现 | 浏览器原生支持 |
| 二进制 | ✅ 支持 | ❌ 仅文本 |
| 复杂度 | 较高 | 简单 |

**MCP 选择 SSE 的原因**：AI 对话场景主要是服务端推送流式内容，不需要客户端频繁推送，SSE 更简单、HTTP 兼容性好。

**SSE 局限性**：单向通信（客户端发送需另开 HTTP 请求）、不支持二进制、浏览器并发连接数限制（6个/域名）。`
  },
  {
    id: 51, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: '为什么要用 WebRTC 协议？它和 WebSocket 在 AI 对话流中的核心差异是什么？',
    tags: ['WebRTC', '通信协议'],
    answer: `**WebRTC 相比 WebSocket 的优势：**

1. **P2P 直连**：数据不经过服务器中转，降低延迟
2. **UDP-based**：基于 UDP，不保证可靠性但延迟极低（WebSocket 基于 TCP）
3. **自适应码率**：根据网络状况调整质量
4. **NAT 穿透**：内置 STUN/TURN 机制

**在 AI 对话场景的价值：**
- **实时语音/视频对话**：WebRTC 天然支持音视频流
- **超低延迟**：对于语音交互场景，TCP 的重传机制反而拖慢体验
- **弱网优化**：WebRTC 的拥塞控制比 TCP 更适合实时通信

**WebSocket 更适的合**：文本流式对话（有可靠性要求，延迟容忍度高）`
  },
  {
    id: 52, category: 'tool-call', categoryLabel: 'LLM 工具调用',
    title: '有没有用过大模型的网关框架？网关层解决了什么问题？',
    tags: ['网关', '架构'],
    answer: `**LLM 网关框架**：如 LiteLLM、OneAPI、Kong AI Gateway、APISIX AI

**网关解决的核心问题：**

1. **统一 API 接口**：不同模型提供商（OpenAI/Anthropic/Google）统一为一种格式
2. **负载均衡**：多模型实例间分发请求
3. **故障转移**：主模型不可用时自动切换备用模型
4. **速率限制**：按用户/API Key 限流
5. **成本控制**：追踪 token 消耗和费用
6. **安全管控**：API Key 集中管理、内容过滤
7. **可观测性**：统一日志、监控、告警

**实际价值**：企业级 AI 应用必备，避免每个应用单独对接多个模型提供商。`
  },

  // ========== 大模型工程面试题 (22题) ==========
  // 由于字数限制，LLM 工程部分精选核心题目
  {
    id: 53, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '什么是大语言模型？和传统 NLP 模型有什么区别？',
    tags: ['LLM基础', '对比'],
    answer: `| 维度 | 传统 NLP | 大语言模型 |
|------|----------|------------|
| 架构 | RNN/LSTM/小Transformer | 大 Transformer（Decoder-only为主） |
| 参数量 | 百万~亿 | 十亿~万亿 |
| 训练方式 | 任务特定训练 | 预训练 + 通用能力涌现 |
| 使用方式 | 一模型一任务 | 一模型多任务（In-Context Learning） |
| 泛化能力 | 弱，需微调 | 强，Few-shot 即可 |

**核心差异**：LLM 通过大规模预训练获得了 "涌现能力"——训练数据中未明确教过的任务也能通过 Prompt 完成。`
  },
  {
    id: 54, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '讲讲 Transformer 架构基本原理？Encoder 和 Decoder 是什么？',
    tags: ['Transformer', '架构'],
    answer: `**Transformer 核心组件：**

1. **Self-Attention**：每个 token 关注序列中所有 token，计算注意力权重
2. **Multi-Head Attention**：多组注意力并行，捕捉不同子空间特征
3. **Feed-Forward Network**：非线性变换
4. **残差连接 + LayerNorm**：稳定训练

**Encoder**：双向注意力，理解输入 → 用于 BERT 类模型
**Decoder**：单向（因果）注意力，自回归生成 → 用于 GPT 类模型

**现代 LLM 大多使用 Decoder-only** 架构（GPT 系列、LLaMA、Claude 等）。`
  },
  {
    id: 55, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '多头注意力（MHA）有哪些局限？MQA、GQA、Flash Attention 怎么解决？',
    tags: ['Attention', '优化'],
    answer: `**MHA 局限：**
- KV Cache 内存大（每层每头都要存 K、V）
- 推理时内存带宽瓶颈

**优化方案：**

**MQA**（Multi-Query Attention）：
- 所有 Head 共享一组 K、V
- KV Cache 减少到 1/head 数

**GQA**（Grouped-Query Attention）：
- 分组共享 K、V（折中方案）
- LLaMA 2/3、Claude 等都在用

**Flash Attention**：
- 算法层面优化，利用 GPU SRAM 减少 HBM 读写
- 不改变模型结构，加速训练和推理
- 精确等价，非近似算法`
  },
  {
    id: 56, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '大模型的位置编码是干什么用的？sin/cos、RoPE、ALiBi 有什么区别？',
    tags: ['位置编码', '架构'],
    answer: `**位置编码**：Transformer 本身没有序列顺序概念，需要位置编码注入位置信息。

| 方法 | 特点 |
|------|------|
| **Sinusoidal（sin/cos）** | 固定函数生成，原始 Transformer 使用 |
| **可学习位置编码** | 作为参数学习，BERT/GPT 使用 |
| **RoPE** | 旋转位置编码，相对位置编码，可外推。LLaMA/Qwen/Claude 使用 |
| **ALiBi** | 加性偏置，线性衰减注意力分数。简单有效，外推能力强（Bloom 使用） |

**当前主流**：RoPE（旋转位置编码），通过旋转变换将相对位置信息编码到注意力计算中，支持长度外推。`
  },
  {
    id: 57, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '什么是大模型项目的分词器？原理是什么？',
    tags: ['分词器', 'Tokenization'],
    answer: `**分词器（Tokenizer）**：将文本转换为模型可处理的 token ID 序列。

**BPE（Byte-Pair Encoding）原理**（GPT 系列使用）：
1. 从字符级开始
2. 统计最高频的相邻 token 对
3. 合并为新的 token
4. 重复直到达到目标词表大小

**主流分词器：**
- **BPE**：GPT 系列（tiktoken）
- **WordPiece**：BERT
- **SentencePiece**：LLaMA、Mistral
- **Unigram**：T5

**关键指标**：词表大小（影响 Embedding 参数量）、压缩率（相同文本的 token 数）、处理多语言能力`
  },
  {
    id: 58, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '大模型是怎么训练出来的？',
    tags: ['训练', '流程'],
    answer: `**LLM 训练全景流程：**

1. **数据准备**：收集海量文本（TB 级）→ 清洗去重 → 分词
2. **预训练（Pre-training）**：自回归语言模型任务，预测下一个 token。需要数千 GPU，训练数月
3. **监督微调（SFT）**：用高质量指令-回答对微调，让模型学会 "对话"
4. **对齐（Alignment）**：RLHF/DPO 等方法让模型输出符合人类偏好
5. **评估 & 部署**：Benchmark 评测 → 量化压缩 → 部署上线

**训练基础设施**：数千张 GPU（A100/H100）、高速互联（InfiniBand）、分布式训练框架（Megatron/DeepSpeed）。`
  },
  {
    id: 59, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '什么是 Scaling Law？大模型的「涌现能力」是怎么回事？',
    tags: ['Scaling Law', '涌现'],
    answer: `**Scaling Law**：模型性能随参数量、数据量、计算量的幂律关系——三者等比增加时，Loss 稳定下降。

**关键发现**（Chinchilla Law）：给定计算预算，最优的参数量和训练 token 数应大致相等（1:1 配比）。

**涌现能力（Emergence）**：
- 小模型上不存在的某种能力，模型大到一定规模后突然出现
- 如：Few-shot 推理、CoT、数学推理、工具使用
- 本质：复杂行为的相变现象，预测困难

**争议**：有人认为是评估指标的非线性导致的统计假象，换个连续指标可能就没有 "突变"。`
  },
  {
    id: 60, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '大模型微调的方案有哪些？',
    tags: ['微调', 'Fine-tuning'],
    answer: `**微调方案对比：**

| 方法 | 参数量 | 效果 | 成本 |
|------|--------|------|------|
| **全量微调** | 全部参数 | 最好 | 最高（需要多卡） |
| **LoRA** | ~1% 低秩矩阵 | 接近全量 | 低（单卡即可） |
| **QLoRA** | ~1% + 量化 | 略低于 LoRA | 极低 |
| **Adapter** | ~2-5% 插入层 | 中等 | 中等 |
| **Prefix Tuning** | 虚拟 token | 中等 | 低 |
| **Prompt Tuning** | 软 Prompt | 一般 | 极低 |

**生产推荐**：QLoRA 性价比最高，单张消费级 GPU 即可微调 7B-70B 模型。`
  },
  {
    id: 61, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '请讲一下 LoRA 技术，除了减少参数量，它还有哪些优点？',
    tags: ['LoRA', '微调'],
    answer: `**LoRA**（Low-Rank Adaptation）：在原始权重旁加低秩矩阵（A×B），只训练 A 和 B。

**核心公式**：W' = W + ΔW = W + BA，其中 B∈R^(d×r), A∈R^(r×k), r<<min(d,k)

**除了省参数的额外优点：**
1. **多任务切换**：不同任务训练不同 LoRA 权重，切换只需换小矩阵（几 MB）
2. **无推理延迟**：可合并到原权重（W' = W + BA），推理时零额外开销
3. **无灾难性遗忘**：原权重冻结，不会破坏预训练知识
4. **可组合**：多个 LoRA 可加法组合（LoRAHub）
5. **存储友好**：一个 7B 模型的 LoRA 仅 ~20MB，可存大量变体`
  },
  {
    id: 62, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: 'SFT 之后还有哪些 Post-Training？RLHF、DPO、GRPO、拒绝采样什么关系？',
    tags: ['Post-Training', '对齐'],
    answer: `**Post-Training 流程**：SFT → 偏好对齐 → 能力增强

**对齐方法：**
- **RLHF**（经典）：训练 Reward Model → PPO 优化策略。效果最好但最复杂
- **DPO**：直接在偏好数据上用分类 Loss 优化，无需 Reward Model。简单稳定
- **GRPO**：DeepSeek 提出的 Group Relative Policy Optimization，组内相对比较
- **拒绝采样**：生成多个候选 → 用 Reward Model 选最好的 → 再训练

**关系**：
\`\`\`
SFT → RLHF/DPO（对齐人类偏好）
      → 拒绝采样（提升推理质量）
      → GRPO（数学/代码能力增强）
\`\`\`

**DeepSeek R1 路线**：SFT → RL(GRPO) → 拒绝采样 → SFT → RL(全场景)`
  },
  {
    id: 63, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '大模型的 DPO 和 PPO 的区别是什么？',
    tags: ['DPO', 'PPO', '对齐'],
    answer: `| 维度 | PPO（RLHF） | DPO |
|------|------------|-----|
| 需要 Reward Model | ✅ 需要额外训练 | ❌ 不需要 |
| 训练复杂度 | 高（4个模型同时加载） | 低（2个模型） |
| 训练稳定性 | 不稳定，需要调参 | 稳定，分类任务 |
| 样本效率 | 在线采样，效率高 | 离线数据，可能过拟合 |
| 效果上限 | 高 | 接近 PPO |

**DPO 优势**：实现简单、训练稳定、不需要 Reward Model
**PPO 优势**：在线探索能力强，复杂任务效果更好

**实际选择**：大部分场景 DPO 够用，追求极致效果用 PPO/在线 RL`
  },
  {
    id: 64, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '大模型生成文本时的解码策略有哪些？贪心、Beam Search、采样分别什么时候用？',
    tags: ['解码策略', '生成'],
    answer: `| 策略 | 原理 | 适用场景 |
|------|------|----------|
| **Greedy** | 每步选最高概率 token | 翻译、代码生成（确定性任务） |
| **Beam Search** | 维护 K 条候选路径 | 翻译、摘要（需要全局最优） |
| **Top-K 采样** | 从概率最高的 K 个中随机选 | 创意写作、对话 |
| **Top-P（Nucleus）** | 累积概率达 P 的 token 中随机选 | 通用对话（最常用） |
| **Temperature** | 调节概率分布平坦度 | 控制创造性 |

**选型建议：**
- 事实性任务（翻译/代码）→ 低温度 + Greedy/Beam Search
- 创意任务（写作/对话）→ 高温度 + Top-P 采样
- 平衡 → Temperature=0.7 + Top-P=0.9`
  },
  {
    id: 65, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '大模型的参数：温度值、Top-P、Top-K 分别是什么？各个场景下的最佳设置是什么？',
    tags: ['解码参数', '调参'],
    answer: `**三大核心参数：**

- **Temperature（温度）**：缩放 logits，T→0 更确定，T→∞ 更随机
- **Top-K**：仅从概率最高的 K 个 token 中采样
- **Top-P（Nucleus Sampling）**：从概率累积达到 P 的最小 token 集合中采样

**推荐设置：**

| 场景 | Temperature | Top-P | Top-K |
|------|------------|-------|-------|
| 代码生成 | 0.1-0.3 | 0.95 | — |
| 事实问答 | 0.2-0.4 | 0.9 | — |
| 通用对话 | 0.6-0.8 | 0.9 | — |
| 创意写作 | 0.8-1.2 | 0.95 | — |
| 数学推理 | 0.0（贪心） | — | — |

**经验法则**：不要同时调 Top-K 和 Top-P（选一个），Temperature 是最重要的参数。`
  },
  {
    id: 66, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: 'KV Cache 是什么？Prompt Caching 的原理是什么？',
    tags: ['KV Cache', '推理优化'],
    answer: `**KV Cache**：
- 自回归生成时，每个 token 的 K、V 值被缓存
- 生成下一个 token 时只需计算新 token 的 QKV，复用之前的 K、V
- 将 O(n²) 计算降为 O(n)，推理速度大幅提升
- 代价：显存占用（这是推理瓶颈之一）

**Prompt Caching**：
- 同一段 Prompt 的 KV Cache 被缓存
- 下次相同/相似 Prompt → 直接复用 KV Cache
- 适用于：系统 Prompt、Few-shot 示例、长文档多次提问

**典型实现**：Anthropic 的 Prompt Caching（跨请求复用）、vLLM 的 Automatic Prefix Caching`
  },
  {
    id: 67, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '大模型量化是什么？INT8/INT4/AWQ/GPTQ 怎么选？',
    tags: ['量化', '推理优化'],
    answer: `**量化**：将模型权重从 FP16/BF16 压缩到低精度（INT8/INT4），降低显存和推理成本。

| 方法 | 精度 | 显存节省 | 速度提升 | 精度损失 |
|------|------|----------|----------|----------|
| **INT8** (bitsandbytes) | 8bit | ~2x | 1.2-1.5x | 极小 |
| **GPTQ** | 4bit | ~4x | 2-3x | 小 |
| **AWQ** | 4bit | ~4x | 2-3x | 比 GPTQ 更小 |
| **GGUF** (llama.cpp) | 2-8bit | 灵活 | CPU 友好 | 可接受 |

**选型建议：**
- GPU 推理：AWQ（精度最好）> GPTQ
- CPU 推理：GGUF（llama.cpp 生态）
- 简单易用：bitsandbytes（HuggingFace 集成）
- 显存紧张但不可损失太多精度：INT8
- 显存极度紧张：4bit AWQ`
  },
  {
    id: 68, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '如何写好 Prompt？分享下 Prompt 工程实践经验？',
    tags: ['Prompt工程', '技巧'],
    answer: `**Prompt 工程核心原则：**

1. **清晰明确**：指令具体，避免歧义
2. **结构化**：使用 ### 分隔符、XML 标签、JSON 格式
3. **Few-shot 示例**：2-3 个高质量示例大幅提升效果
4. **角色设定**："你是一位资深 Python 工程师..."
5. **思维链**："Let's think step by step"
6. **输出格式约束**：明确指定输出格式

**进阶技巧：**
- **Negative Prompting**：明确告诉模型 "不要做什么"
- **Self-Reflection**：让模型检查自己的输出
- **Constrained Decoding**：用语法约束强制格式
- **DSPy**：用程序化方式优化 Prompt

**经验**：把 Prompt 当代码管理——版本控制、A/B 测试、持续优化。`
  },
  {
    id: 69, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '什么是 CoT？为啥效果好？它有什么缺点或局限性？',
    tags: ['CoT', '推理'],
    answer: `**CoT**（Chain-of-Thought，思维链）：让模型 "一步步思考" 再给出最终答案。

**为什么有效：**
- 将复杂问题分解为简单步骤
- 每步推理可验证，减少跳跃性错误
- 中间步骤提供更多 "计算" 机会

**局限性：**
1. **推理成本高**：生成大量中间 token，增加延迟和费用
2. **可能产生错误链**：一步错步步错（错误传播）
3. **简单问题无效**：简单问题加 CoT 反而多余
4. **不可验证**：中间推理过程可能是 "编造的合理理由"
5. **不是真正的推理**：模型可能只是生成了看起来合理的推理文本，而非真正理解`
  },
  {
    id: 70, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '大模型为什么会出现幻觉？怎么缓解？',
    tags: ['幻觉', '问题'],
    answer: `**幻觉根因：**
1. **训练方式**：语言模型目标是生成 "似真文本"，而非 "事实正确"
2. **知识边界**：训练数据有截止日期，模型不知道 "自己不知道什么"
3. **统计本质**：概率采样可能选中低概率但错误 token
4. **上下文混淆**：长上下文中信息错误关联

**缓解策略：**
- **RAG**：检索外部知识作为事实基础
- **约束生成**：限制输出格式/范围
- **CoT + 自我验证**：让模型检查和修正自己
- **事实性微调**：用高事实性数据训练
- **不确定性表达**：训练模型表达置信度
- **外部验证**：关键信息用工具/API 验证`
  },
  {
    id: 71, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: 'MoE 混合专家模型是什么？DeepSeek V3、Qwen 为什么用 MoE？',
    tags: ['MoE', '架构'],
    answer: `**MoE**（Mixture of Experts）：将 FFN 层替换为多个 "专家" 子网络，每个 token 由路由器（Router）选择激活部分专家（如 8/256）。

**核心优势：**
- **参数多但计算省**：总参数量大但每次只激活少部分
- **专家分工**：不同专家自发专精不同领域
- **扩展性好**：增加专家数几乎不增加推理成本

**DeepSeek V3 的 MoE 创新：**
- 细粒度专家（更多、更小的专家）
- 共享专家 + 路由专家混合
- 负载均衡辅助 Loss
- 总参数 671B，每 token 激活 37B

**为什么用 MoE**：在给定算力预算下，比 Dense 模型性能更强。`
  },
  {
    id: 72, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '大模型部署有哪些主流方案？vLLM、TGI、llama.cpp、SGLang 实际项目里怎么选？',
    tags: ['部署', '推理框架'],
    answer: `| 框架 | 特点 | 适用场景 |
|------|------|----------|
| **vLLM** | PagedAttention、高吞吐 | GPU 在线服务（推荐首选） |
| **SGLang** | RadixAttention、结构化生成 | 需要复杂 Prompt 编排 |
| **TGI** (HuggingFace) | HuggingFace 官方、生态好 | HuggingFace 生态用户 |
| **llama.cpp** | CPU/混合推理、GGUF | 端侧/CPU 部署 |
| **TensorRT-LLM** | NVIDIA 官方、极致优化 | 追求极致性能（需更多工程工作） |
| **Ollama** | 一键部署、简单易用 | 本地开发/个人使用 |

**选型建议**：生产 GPU 服务首选 vLLM，本地/CPU 选 llama.cpp/Ollama，NVIDIA 深度优化场景选 TensorRT-LLM。`
  },
  {
    id: 73, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '大模型能力评测指标有哪些？',
    tags: ['评测', 'Benchmark'],
    answer: `**主流评测维度：**

**知识能力**：MMLU（多学科问答）、C-Eval（中文评测）
**推理能力**：GSM8K/MATH（数学）、ARC（科学推理）、BBH（综合推理）
**代码能力**：HumanEval、MBPP、LiveCodeBench
**对话能力**：MT-Bench、Chatbot Arena（人类偏好）
**长文本**：Needle in a Haystack、LongBench
**安全**：TruthfulQA、Toxicity、红队测试
**Agent 能力**：SWE-Bench（代码修复）、WebArena（网页操作）

**评估策略**：Benchmark 只是参考，实际业务场景构建评估集并 A/B 测试才是王道。`
  },
  {
    id: 74, category: 'llm-engineering', categoryLabel: '大模型工程',
    title: '对比使用过哪些主流大模型？你们项目中最终选用了哪个模型？为什么？',
    tags: ['模型选型', '对比'],
    answer: `**主流模型概览：**

| 模型 | 优势 | 劣势 | 适合场景 |
|------|------|------|----------|
| **Claude** | 安全、长上下文、代码 | 相对保守 | 企业应用、代码、长文档 |
| **GPT-4o** | 多模态、生态好、速度快 | 成本较高 | 通用场景、多模态 |
| **DeepSeek V3** | 性价比极高、中文好 | 生态较新 | 中文场景、预算敏感 |
| **Qwen** | 中文优秀、开源 | 英文略弱 | 国内场景、私有化部署 |
| **LLaMA** | 开源生态最丰富 | 中文较弱 | 研究、私有化部署 |

**选型框架**：场景需求 → 精度 vs 成本 vs 延迟 → 候选模型 → 业务数据评测 → 选择`
  },
]
