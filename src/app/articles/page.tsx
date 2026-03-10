"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

const DEFAULT_USER_ID = "default-user";

// 文章类型
interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  source_url: string;
  source: string;
  tags: string[];
}

// 预设的文章
const defaultArticles: Article[] = [
  {
    id: "1",
    title: "Sam Altman: 2025年AI发展的五大预测",
    summary: "OpenAI CEO Sam Altman近期分享了他对AI未来的五大预测，包括AI代理的普及、更强大的模型、AI在教育医疗领域的应用等核心观点。",
    content: `OpenAI CEO Sam Altman近日在其个人博客上发表了关于2025年AI发展的预测文章，引起了业界的广泛关注。

**预测一：AI代理将成为主流**

Altman表示，2025年AI代理（Agent）将从概念走向大规模应用。他预测，未来每个人都将拥有自己的AI助手，能够自主完成订机票、订酒店、购物等日常任务。他强调："AI代理将彻底改变人机交互的方式，从问答式转向任务委托式。"

**预测二：模型能力将持续突破**

"我们将在2025年看到模型能力的又一次飞跃，"Altman写道。这包括更长的上下文理解、更强的推理能力，以及更低的延迟。他特别提到，AI将在复杂数学问题和科学推理方面取得突破。

**预测三：AI将深度改变教育**

Altman认为AI将在教育领域发挥巨大作用。"每个学生都将拥有AI导师，它了解学生的学习习惯和薄弱环节，能够提供个性化的辅导。"他预计，AI辅助学习将显著提高学习效率。

**预测四：医疗AI将获得突破**

"AI在医疗领域的应用将在2025年迎来转折点，"Altman预测。他指出，AI辅助诊断、药物研发、健康监测等应用将更加成熟，并获得监管机构的认可。

**预测五：开源AI将蓬勃发展**

Altman强调开源的重要性："开源AI将推动整个行业的创新。"他预计更多高质量的开源模型将涌现，这将进一步降低AI的应用门槛。

**结语**

Altman最后总结道："AI的发展速度超出了所有人的预期。作为从业者，我们有责任确保AI技术的发展造福全人类。"`,
    source_url: "https://openai.com/blog/sam-altman-2025-predictions",
    source: "X",
    tags: ["AI趋势", "行业预测", "OpenAI"]
  },
  {
    id: "2",
    title: "一文读懂大语言模型的工作原理",
    summary: "本文深入浅出地介绍了Transformer架构、注意力机制、tokenization等核心技术概念，帮助AI初学者建立完整的知识框架。",
    content: `对于很多非技术背景的读者来说，大语言模型（LLM）的工作原理可能显得很神秘。本文将用通俗易懂的语言为你解密。

**什么是Transformer？**

Transformer是现在所有大语言模型的核心架构。可以把它想象成一个超级强大的"阅读理解机器"。

传统的方法是一次处理一个词，而Transformer可以同时看完整段文字，就像我们人类阅读一样。这让它能够理解上下文关系。

**注意力机制是什么？**

注意力机制是Transformer的核心技术。简单来说，它让AI学会"抓住重点"。

当你读一段文字时，你会自动关注最重要的词语，忽略次要信息。注意力机制就是让AI做同样的事情——它会计算每个词与其他词的关系密切程度，然后重点关注那些"重要"的词。

**Token是什么？**

Token是AI处理文字的基本单位。有趣的是，Token不一定是完整的单词。一个Token可能是一个单词、一个词根、甚至是几个字符。

例如，"人工智能"可能被分成"人工"和"智能"两个Token。AI处理和生成文字时，都是以Token为单位的。

为什么了解这个很重要？因为大多数AI模型有Token数量限制。比如有些模型最多只能处理8000个Token，大约相当于几千个英文单词或几千个中文字。

**模型是如何训练的？**

训练大语言模型就像"填鸭式教育"。AI会在海量的文本数据中学习，目标是"预测下一个词"。

比如，给定"太阳从东边___"，AI会学习预测"升起"。通过这种训练方式，AI学会了语言的规律、语法知识，甚至一些常识。

**模型是如何生成回答的？**

当你问AI一个问题时，它的回答是一个词一个词生成的。

首先，AI会根据你的问题预测第一个词，然后根据前两个词预测第三个词，以此类推，直到生成完整的回答。

这个过程看似简单，但背后有复杂的概率计算——AI会计算每个可能的词出现的概率，然后选择最"合理"的词。

**总结**

大语言模型的本质是一个超级强大的"词语预测器"。通过在海量文本上的训练，它学会了语言的规律，能够生成看似"智能"的回答。

理解这些基本原理，有助于我们更好地使用AI工具，也能帮助我们识别AI的局限性。`,
    source_url: "https://zhihu.com/article/llm-explained",
    source: "知乎",
    tags: ["科普", "技术原理", "LLM"]
  },
  {
    id: "3",
    title: "2025年AI Agent爆发：技术原理、应用场景与未来展望",
    summary: "AI Agent成为2025年AI领域最大热点，本文详细解析AI Agent的技术原理、主要应用场景及未来发展趋势。",
    content: `2025年初，AI Agent（人工智能代理）成为科技行业最热门的话题。从OpenAI到Google，从微软到各大创业公司，都在密集布局Agent产品。

**什么是AI Agent？**

AI Agent是一种能够自主完成多步骤任务的AI系统。与传统的问答式AI不同，Agent能够像人一样规划、执行、反思任务。

简单理解：
- 传统AI：你问一句，它答一句
- AI Agent：你告诉它目标，它自己想办法完成

**Agent的工作原理**

Agent的核心能力包括：

1. **任务规划**：将复杂目标分解为多个步骤
2. **工具使用**：调用外部工具（搜索、计算、编程等）
3. **自我反思**：检查结果是否正确，必要时重试
4. **持续学习**：从经验中改进

**主要应用场景**

1. **个人助理**
   - 自动订机票、酒店
   - 管理日程、发送邮件
   - 帮你处理繁琐的日常任务

2. **编程助手**
   - 独立完成整个项目开发
   - 自动调试和修复bug
   - 编写测试用例

3. **数据分析**
   - 自动收集数据
   - 分析并生成报告
   - 提供商业洞察

**主要玩家动态**

1. **OpenAI Operator**
   - 能像人一样操作浏览器
   - 已向付费用户开放

2. **Anthropic Computer Use**
   - 让AI能够使用电脑
   - 能够完成复杂的多步骤任务

3. **Manus**
   - 中国团队开发的通用Agent
   - 能够独立完成复杂项目

**挑战与局限**

1. **可靠性问题**：Agent可能犯错误，需要人类监督
2. **安全性问题**：自动执行任务可能带来风险
3. **成本问题**：Agent运行成本仍然较高

**未来展望**

业界普遍认为，2025年将是Agent元年。Sam Altman预测："未来每个人都会有自己的AI助手，它能帮你完成大部分日常任务。"

吴恩达也指出："Agent工作流将大幅提升AI应用效率，这是AI落地的关键一步。"

未来已来，让我们拭目以待。`,
    source_url: "https://weixin.qq.com/article/ai-agent-2025",
    source: "微信公众号",
    tags: ["AI Agent", "技术前沿", "2025"]
  },
  {
    id: "4",
    title: "Prompt工程实战：如何让AI更好地帮你工作",
    summary: "本文总结了10个实用的Prompt技巧，包括角色扮演、思维链、few-shot等方法，帮助你更高效地使用AI工具。",
    content: `Prompt（提示词）是与AI沟通的桥梁。掌握好的Prompt技巧，能让AI的输出质量提升数倍。以下是10个实用的Prompt技巧：

**技巧一：明确角色**

告诉AI扮演什么角色，能获得更专业的回答。

❌ "帮我写一篇关于健康的文章"
✅ "你是一位资深健康类记者，请帮我写一篇关于健康饮食的科普文章"

**技巧二：提供背景**

给出足够的背景信息，AI才能给出更准确的回答。

❌ "推荐一本书"
✅ "我喜欢科幻小说，尤其是太空探索主题，有什么好书推荐吗？"

**技巧三：分步思考**

让AI展示推理过程，不仅能获得更准确的结果，还能看到AI的思考方式。

❌ "计算这道数学题：125×87"
✅ "请一步步思考，计算125×87"

**技巧四：给出例子**

Few-shot Learning（少样本学习）是通过例子来教AI你想要的输出格式。

请判断以下评论的情感是正面、负面还是中性：
评论：东西质量很好，物流也快 → 正面
评论：客服态度太差了 → 负面
评论：还行，一般般 → [请AI判断]

**技巧五：指定格式**

明确告诉AI你想要的输出格式，可以省去后期整理的时间。

❌ "给我一些学习Python的建议"
✅ "用表格形式列出5条学习Python的建议，包含：学习内容、难度、推荐资源、预计时间"

**技巧六：设置约束**

限定回答的范围和条件，避免AI跑题。

❌ "介绍一下人工智能"
✅ "用200字以内，向5岁小孩解释什么是人工智能"

**技巧七：迭代优化**

如果第一次回答不满意，可以基于回答继续追问。

- 第一轮：解释一下机器学习
- 第二轮：能不能用一个生活中的例子来解释？
- 第三轮：这个例子对于理解机器学习有什么帮助？

**技巧八：反向提示**

告诉AI不要做什么，有时候同样重要。

✅ "写一篇产品分析，但不要使用任何专业术语"

**技巧九：情感引导**

适当的情感提示可以让AI更有"人味"。

✅ "用鼓励的语气，给正在学习编程的新手一些建议"

**技巧十：组合使用**

以上技巧可以组合使用，效果更好。

---

**总结**

好的Prompt = 明确目标 + 充分背景 + 适当约束 + 指定格式

多用多练，你也能成为Prompt高手！`,
    source_url: "https://x.com/ai_prompt_tips",
    source: "X",
    tags: ["Prompt工程", "实用技巧"]
  },
  {
    id: "5",
    title: "AI时代普通人如何保持竞争力",
    summary: "从产品经理视角分析AI对职场的影响，探讨普通人应该如何学习和使用AI工具，在AI时代保持自身竞争力。",
    content: `AI正在改变职场，作为普通人，我们应该如何应对？本文从产品经理视角，为你提供实用建议。

**AI对职场的影响**

1. **重复性工作被替代**
   - 数据录入、基础客服、简单文案等岗位受影响
   - 但创意类、决策类、沟通类工作难以被替代

2. **新岗位的出现**
   - AI提示词工程师
   - AI训练师
   - 人机协作设计师

3. **技能要求的变化**
   - 从专业技能转向综合能力
   - 学会与AI协作成为必备技能

**普通人如何应对？**

**1. 拥抱AI，而不是抗拒**

❌ "AI会取代人类"
✅ "AI是工具，擅长使用工具的人不会被淘汰"

建议：每天花30分钟学习AI工具的使用

**2. 培养AI无法替代的能力**

- **创造力**：提出新想法、新方案
- **同理心**：理解他人情感和需求
- **复杂决策**：在不确定性中做决定
- **人际沟通**：建立信任和关系

**3. 学会与AI协作**

基础操作：学会使用AI工具完成日常任务
进阶技能：能够设计工作流程，把AI融入工作
高级境界：利用AI放大自己的能力边界

**4. 持续学习，保持好奇**

- 关注AI行业动态
- 尝试新工具，勇于实践
- 与同行交流经验

**实际建议**

1. **从今天开始**
   - 选择一个AI工具，深入学习
   - 把AI应用到日常工作中

2. **每周一个小目标**
   - Week 1: 学会用AI写邮件
   - Week 2: 学会用AI做会议纪要
   - Week 3: 学会用AI做数据分析
   - Week 4: 学会用AI生成方案

3. **建立自己的AI工作流**
   - 识别重复性工作
   - 寻找AI替代方案
   - 持续优化流程

**结语**

AI时代，危机与机遇并存。关键在于我们如何选择。

正如一位资深产品经理所说："不要把AI当作竞争对手，而把它当作你的超级助手。学会指挥AI工作的人，将成为新时代的赢家。"

让我们一起拥抱AI，成为更好的自己！`,
    source_url: "https://zhihu.com/ai-competence",
    source: "知乎",
    tags: ["职业发展", "AI应用"]
  }
];

export default function ArticlesPage() {
  const [articles] = useState<Article[]>(defaultArticles);
  const [likedArticles, setLikedArticles] = useState<string[]>([]);
  const [collectedArticles, setCollectedArticles] = useState<string[]>([]);
  const [filter, setFilter] = useState<"all" | "liked" | "collected">("all");
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  // 从云端加载用户数据
  useEffect(() => {
    async function loadData() {
      try {
        const { data, error } = await supabase
          .from("user_data")
          .select("liked_articles, collected_articles")
          .eq("user_id", DEFAULT_USER_ID)
          .single();

        if (error || !data) {
          // 从本地加载
          const localLiked = localStorage.getItem("liked_articles");
          const localCollected = localStorage.getItem("collected_articles");
          if (localLiked) setLikedArticles(JSON.parse(localLiked));
          if (localCollected) setCollectedArticles(JSON.parse(localCollected));
        } else {
          setLikedArticles(data.liked_articles || []);
          setCollectedArticles(data.collected_articles || []);
          localStorage.setItem("liked_articles", JSON.stringify(data.liked_articles || []));
          localStorage.setItem("collected_articles", JSON.stringify(data.collected_articles || []));
        }
      } catch (err) {
        const localLiked = localStorage.getItem("liked_articles");
        const localCollected = localStorage.getItem("collected_articles");
        if (localLiked) setLikedArticles(JSON.parse(localLiked));
        if (localCollected) setCollectedArticles(JSON.parse(localCollected));
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // 同步到云端
  const syncToCloud = async (liked: string[], collected: string[]) => {
    setSyncing(true);
    try {
      await supabase
        .from("user_data")
        .update({
          liked_articles: liked,
          collected_articles: collected,
          updated_at: new Date().toISOString()
        })
        .eq("user_id", DEFAULT_USER_ID);
    } catch (err) {
      console.error("同步失败", err);
    } finally {
      setSyncing(false);
    }
  };

  // 切换喜欢
  const toggleLike = (id: string) => {
    const newLiked = likedArticles.includes(id)
      ? likedArticles.filter(a => a !== id)
      : [...likedArticles, id];
    setLikedArticles(newLiked);
    localStorage.setItem("liked_articles", JSON.stringify(newLiked));
    syncToCloud(newLiked, collectedArticles);
  };

  // 切换收藏
  const toggleCollect = (id: string) => {
    const newCollected = collectedArticles.includes(id)
      ? collectedArticles.filter(a => a !== id)
      : [...collectedArticles, id];
    setCollectedArticles(newCollected);
    localStorage.setItem("collected_articles", JSON.stringify(newCollected));
    syncToCloud(likedArticles, newCollected);
  };

  // 过滤文章
  const filteredArticles = articles.filter(article => {
    if (filter === "liked") return likedArticles.includes(article.id);
    if (filter === "collected") return collectedArticles.includes(article.id);
    return true;
  });

  const getSourceIcon = (source: string) => {
    switch (source) {
      case "X": return "𝕏";
      case "知乎": return "知";
      case "微信公众号": return "微";
      default: return "📄";
    }
  };

  const openArticle = (article: Article) => {
    setReadingArticle(article);
    window.scrollTo(0, 0);
  };

  const closeArticle = () => {
    setReadingArticle(null);
  };

  const isLiked = (id: string) => likedArticles.includes(id);
  const isCollected = (id: string) => collectedArticles.includes(id);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <div className="text-3xl mb-4">⏳</div>
          <p className="text-gray-500">加载中...</p>
        </div>
      </div>
    );
  }

  // 阅读模式
  if (readingArticle) {
    return (
      <div className="space-y-6">
        <button
          onClick={closeArticle}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
        >
          ← 返回列表
        </button>

        <article className="glass-card rounded-3xl p-6 md:p-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full">
              {getSourceIcon(readingArticle.source)} {readingArticle.source}
            </span>
            {readingArticle.tags.map((tag, i) => (
              <span key={i} className="bg-blue-50 text-blue-600 text-sm px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
            {readingArticle.title}
          </h1>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-5 mb-6 border border-blue-100">
            <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
              <span>🤖</span> AI摘要
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {readingArticle.summary}
            </p>
          </div>

          <div className="flex justify-end mb-6">
            <a
              href={readingArticle.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-700 text-sm"
            >
              查看原文 →
            </a>
          </div>

          <div className="prose prose-lg max-w-none">
            {readingArticle.content.split('\n').map((line, i) => {
              if (line.startsWith('**') && line.endsWith('**')) {
                return <h3 key={i} className="text-xl font-bold text-gray-800 mt-6 mb-3">{line.replace(/\*\*/g, '')}</h3>;
              }
              if (line.startsWith('- ') || line.startsWith('1. ')) {
                return <li key={i} className="text-gray-600 ml-4">{line.replace(/^[-\d.]\s*/, '')}</li>;
              }
              if (line.startsWith('❌') || line.startsWith('✅')) {
                return <div key={i} className={`p-3 rounded-lg my-2 ${line.startsWith('❌') ? 'bg-red-50' : 'bg-green-50'}`}>
                  <span className="text-gray-700">{line}</span>
                </div>;
              }
              if (line.trim() === '') {
                return <br key={i} />;
              }
              return <p key={i} className="text-gray-600 leading-relaxed mb-3">{line}</p>;
            })}
          </div>

          <div className="flex justify-center gap-4 mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={() => toggleLike(readingArticle.id)}
              className={`px-6 py-2.5 rounded-full transition flex items-center gap-2 ${
                isLiked(readingArticle.id) ? "bg-red-100 text-red-600" : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {isLiked(readingArticle.id) ? "❤️ 已喜欢" : "🤍 喜欢"}
            </button>
            <button
              onClick={() => toggleCollect(readingArticle.id)}
              className={`px-6 py-2.5 rounded-full transition flex items-center gap-2 ${
                isCollected(readingArticle.id) ? "bg-yellow-100 text-yellow-600" : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {isCollected(readingArticle.id) ? "⭐ 已收藏" : "☆ 收藏"}
            </button>
          </div>
        </article>
      </div>
    );
  }

  // 列表模式
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">📰 每日文章</h1>
        {syncing && <span className="text-xs text-gray-400">同步中...</span>}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-full transition whitespace-nowrap ${filter === "all" ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white" : "bg-white/70 hover:bg-white text-gray-600"}`}
        >
          全部
        </button>
        <button
          onClick={() => setFilter("collected")}
          className={`px-4 py-2 rounded-full transition whitespace-nowrap ${filter === "collected" ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white" : "bg-white/70 hover:bg-white text-gray-600"}`}
        >
          ⭐ 收藏
        </button>
        <button
          onClick={() => setFilter("liked")}
          className={`px-4 py-2 rounded-full transition whitespace-nowrap ${filter === "liked" ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white" : "bg-white/70 hover:bg-white text-gray-600"}`}
        >
          ❤️ 喜欢
        </button>
      </div>

      <div className="space-y-4">
        {filteredArticles.map((article) => (
          <div
            key={article.id}
            onClick={() => openArticle(article)}
            className="glass-card rounded-2xl p-5 cursor-pointer hover:scale-[1.01] transition-all duration-200"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex gap-2 flex-wrap">
                <span className="bg-gray-100/80 text-gray-600 text-xs px-2 py-1 rounded-full">
                  {getSourceIcon(article.source)} {article.source}
                </span>
                {article.tags.slice(0, 2).map((tag, i) => (
                  <span key={i} className="bg-blue-50/80 text-blue-600 text-xs px-2 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-2 text-gray-800">{article.title}</h3>
            <p className="text-gray-500 text-sm mb-3 line-clamp-2">{article.summary}</p>

            <div className="flex items-center justify-between">
              <span className="text-blue-500 text-sm font-medium">阅读全文 →</span>

              <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => toggleLike(article.id)}
                  className={`p-1.5 rounded-full transition ${isLiked(article.id) ? "text-red-500" : "hover:bg-gray-100"}`}
                >
                  {isLiked(article.id) ? "❤️" : "🤍"}
                </button>
                <button
                  onClick={() => toggleCollect(article.id)}
                  className={`p-1.5 rounded-full transition ${isCollected(article.id) ? "text-yellow-500" : "hover:bg-gray-100"}`}
                >
                  {isCollected(article.id) ? "⭐" : "☆"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12 text-gray-500 glass-card rounded-2xl">
          <div className="text-4xl mb-2">📭</div>
          <p>暂无文章</p>
        </div>
      )}
    </div>
  );
}
