/* ===== 博客文章元数据 ===== */
const BLOG_POSTS = [
  {
    title: "我的第一篇博客",
    date: "2026-05-20",
    category: "intro",
    excerpt: "研究生阶段的学习记录由此开始，关于为什么要写博客以及会写些什么。",
    tags: ["思考"],
    slug: "first-post",
    file: "第一篇博客.md"
  },
  {
    title: "李宏毅机器学习课程总结（一、二）",
    date: "2026-05-30",
    category: "technical",
    excerpt: "结合 LeeDL Tutorial 学习，梳理机器学习基础概念与实践方法论。",
    tags: ["教程", "思考"],
    slug: "ml-course-1-2",
    file: "机器学习一.md"
  },
  {
    title: "李宏毅机器学习课程总结（三、四）",
    date: "2026-05-30",
    category: "technical",
    excerpt: "深度学习基础与卷积神经网络，从局部极小值、鞍点、批量归一化到 CNN 核心思想。",
    tags: ["教程", "思考"],
    slug: "ml-course-3-4",
    file: "机器学习二.md"
  },
  {
    title: "李宏毅机器学习课程总结（五、六）",
    date: "2026-06-07",
    category: "technical",
    excerpt: "循环神经网络 RNN 与序列数据处理，包含独热编码与词嵌入的入门理解。",
    tags: ["教程", "思考"],
    slug: "ml-course-5-6",
    file: "机器学习三.md"
  },
  {
    title: "李宏毅机器学习课程总结（七、八）",
    date: "2026-06-13",
    category: "technical",
    excerpt: "Transformer 架构与自注意力机制，序列到序列模型的核心思路。",
    tags: ["教程", "思考"],
    slug: "ml-course-7-8",
    file: "机器学习四.md"
  },
  {
    title: ".NET程序逆向与dnSpy初试",
    date: "2026-07-12",
    category: "technical",
    excerpt: "从逆向 ELF/PE 到 .NET 文件，使用 dnSpy 分析 .NET 程序的实战记录。",
    tags: ["教程", "思考"],
    slug: "dotnet-reversing",
    file: "一个简单的.net程序逆向.md"
  },
  {
    title: "跨主体智能体协作审计与溯源——学习笔记（1）：MATE",
    date: "2026-12-10",
    category: "paper",
    excerpt: "学习 MATE 的轨迹级安全审计方法，梳理数据构建、模型训练与评测设计。",
    tags: ["安全", "论文笔记"],
    slug: "mate",
    file: "跨主体智能体协作审计与溯源——学习笔记（1）.md"
  },
  {
    title: "跨主体智能体协作审计与溯源——学习笔记（2）：ALchemist",
    date: "2026-12-10",
    category: "paper",
    excerpt: "学习 ALchemist 如何融合应用日志与系统审计日志，并通过 Datalog 构建攻击溯源图。",
    tags: ["安全", "论文笔记"],
    slug: "alchemist",
    file: "跨主体智能体协作审计与溯源——学习笔记（2）.md"
  },
  {
    title: "跨主体智能体协作审计与溯源——学习笔记（3）：DRIFT",
    date: "2026-12-15",
    category: "paper",
    excerpt: "学习 DRIFT 的动态规则隔离框架，梳理安全规划器、动态验证器与注入隔离器。",
    tags: ["安全", "论文笔记"],
    slug: "drift",
    file: "跨主体智能体协作审计与溯源——学习笔记（3）.md"
  },
  {
    title: "跨主体智能体协作审计与溯源——学习笔记（4）：SC-A2A",
    date: "2026-12-17",
    category: "paper",
    excerpt: "学习 SC-A2A 的区块链驱动网关，梳理智能体能力注册、会话授权、委托撤销与协作审计。",
    tags: ["安全", "论文笔记"],
    slug: "sc-a2a",
    file: "跨主体智能体协作审计与溯源——学习笔记（4）.md"
  },
  {
    title: "跨主体智能体协作审计与溯源——学习笔记（5）：ProvenanceGuard",
    date: "2026-12-19",
    category: "paper",
    excerpt: "学习 ProvenanceGuard 如何追踪智能体工具调用参数的来源，识别与用户目标偏离的行为。",
    tags: ["安全", "论文笔记"],
    slug: "provenanceguard",
    file: "跨主体智能体协作审计与溯源——学习笔记（5）.md"
  },
  {
    title: "跨主体智能体协作审计与溯源——学习笔记（6）：PeerReview",
    date: "2026-12-19",
    category: "paper",
    excerpt: "学习 PeerReview 如何用执行日志与见证节点为分布式系统建立可追责的审计证据。",
    tags: ["安全", "论文笔记"],
    slug: "peerreview",
    file: "跨主体智能体协作审计与溯源——学习笔记（6）.md"
  },
  {
    title: "跨主体智能体协作审计与溯源——学习笔记（7）：GlassDB",
    date: "2026-12-19",
    category: "paper",
    excerpt: "学习 GlassDB 的可验证账本数据库，理解历史版本、透明性与提交后验证。",
    tags: ["安全", "论文笔记"],
    slug: "glassdb",
    file: "跨主体智能体协作审计与溯源——学习笔记（7）.md"
  },
  {
    title: "跨主体智能体协作审计与溯源——学习笔记（8）：ORTHRUS",
    date: "2026-12-19",
    category: "paper",
    excerpt: "学习 ORTHRUS 如何定位异常节点并重建攻击路径，提高溯源入侵检测的归因质量。",
    tags: ["安全", "论文笔记"],
    slug: "orthrus",
    file: "跨主体智能体协作审计与溯源——学习笔记（8）.md"
  },
  {
    title: "跨主体智能体协作审计与溯源——学习笔记（9）：LPM",
    date: "2026-12-19",
    category: "paper",
    excerpt: "学习 LPM 如何在 Linux 内核采集可信系统溯源事件，并用溯源图追踪数据传播。",
    tags: ["安全", "论文笔记"],
    slug: "lpm",
    file: "跨主体智能体协作审计与溯源——学习笔记（9）.md"
  },
  {
    title: "跨主体智能体协作审计与溯源——学习笔记（10）：CamQuery",
    date: "2026-12-20",
    category: "paper",
    excerpt: "学习 CamQuery 如何在运行时分析全系统溯源，将历史路径查询转化为实时标签传播。",
    tags: ["安全", "论文笔记"],
    slug: "camquery",
    file: "跨主体智能体协作审计与溯源——学习笔记（10）.md"
  },
  {
    title: "跨主体智能体协作审计与溯源——学习笔记（11）：KAIROS",
    date: "2026-12-19",
    category: "paper",
    excerpt: "学习 KAIROS 如何结合全系统溯源图检测入侵，并串联跨时间窗口的异常行为。",
    tags: ["安全", "论文笔记"],
    slug: "kairos",
    file: "跨主体智能体协作审计与溯源——学习笔记（11）.md"
  },
  {
    title: "关于研究方向的个人理解",
    date: "2026-12-21",
    category: "paper",
    excerpt: "整理对跨主体智能体协作审计与溯源的理解，以及区块链与整体方案设计的思考。",
    tags: ["研究随想"],
    slug: "research-direction-thoughts",
    file: "关于研究方向的个人理解.md"
  },
  {
    title: "思衬一：不要上他们的当",
    date: "2026-12-30",
    category: "misc",
    excerpt: "摘录胡适《不要上他们的当》，关于物质与精神文明、学习与创造的思考。",
    tags: ["摘录", "思考"],
    slug: "musings-1",
    file: "杂谈集/思衬一.md"
  },
  // 以后每写一篇文章，在下面追加一条即可：
  // {
  //   title: "文章标题",
  //   date: "YYYY-MM-DD",
  //   category: "technical", // 可选：intro、technical、paper 或 misc
  //   excerpt: "一句话摘要，会显示在首页卡片上。",
  //   tags: ["标签1", "标签2"],
  //   slug: "short-english-name", // 分享链接使用的英文标识
  //   file: "文章文件名.md"
  // },
];
