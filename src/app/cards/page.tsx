"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

// 知识卡片类型
interface KnowledgeCard {
  id: string;
  title: string;
  content: string[];
  category: string;
}

// 完整的AI知识卡片内容
const allCards: KnowledgeCard[] = [
  {
    id: "1",
    title: "AI Agent（人工智能代理）",
    category: "技术前沿",
    content: [
      "AI Agent，中文叫人工智能代理或智能体，是一种能像人一样自主思考和行动的人工智能系统。与传统的AI助手（如Siri、小爱同学）不同，AI Agent不只是回答你的问题，而是能够理解你的目标，然后自己想办法完成。",
      "举个例子，你告诉AI Agent'帮我订一张下周北京到上海的机票，要上午的，价格不超过800块'。传统AI只会给你搜索结果，而AI Agent会自己打开订票网站、比较价格、完成支付，把机票发给你。这就是'自主完成任务'的能力。",
      "为什么AI Agent这么重要？因为它把AI从'工具'变成了'助手'。以前你需要一步步告诉AI要做什么，现在你只需要告诉它目标，它自己会规划路径、调用工具、检查结果。这是人机交互方式的一次重大变革。",
      "现在有哪些AI Agent？OpenAI的Operator已经可以帮你操作浏览器；Anthropic的Computer Use能让AI像人一样使用电脑；中国的Manus也能完成复杂任务。2025年被认为是AI Agent爆发元年，各大公司都在抢占这个赛道。"
    ]
  },
  {
    id: "2",
    title: "LLM（大语言模型）",
    category: "基础概念",
    content: [
      "LLM是Large Language Model的缩写，中文叫大语言模型。你可以把它理解为一个'阅读了海量文字的超级大脑'。它读过几乎所有公开的书籍、文章、网站内容，所以它懂得非常多，能够理解和生成人类语言。",
      "LLM是如何工作的？简单来说，它的核心能力是'预测下一个词'。当你对它说'今天天气很好，我准备去...'时，它会预测最可能的下一个词是'公园'、'散步'、'郊游'等。通过这种方式，一个词接一个词地生成完整的回答。",
      "为什么LLM能表现出'智能'？因为语言是思维的载体，当一个模型学习了足够多的语言规律，它就涌现出了理解、推理、创作的能力。就像小孩读了很多书后会变聪明一样，LLM读得越多，能力越强。",
      "现在最著名的LLM包括：ChatGPT（OpenAI）、Claude（Anthropic）、Gemini（Google）、DeepSeek（中国开源）等。LLM正在改变我们获取信息、写作、学习的方式。"
    ]
  },
  {
    id: "3",
    title: "多模态AI",
    category: "技术前沿",
    content: [
      "多模态AI是指能同时处理和理解多种形式信息的人工智能，包括文字、图片、音频、视频等。简单说，就是让AI具有'眼睛'、'耳朵'、'嘴巴'，像人一样全面感知世界。",
      "以前的人工智能只能处理文字，你给它一张图片，它什么都不知道。现在的多模态AI，你给它一张照片，它能描述照片里有什么；你给它一段录音，它能转写成文字并总结内容；你给它一段视频，它能理解视频在讲什么。",
      "多模态AI的实际应用很广泛：视觉助手帮助盲人'看'世界；AI生成视频让每个人都能当导演；语音助手能看懂你的表情和情绪；医生可以用AI辅助看X光片、CT扫描。",
      "为什么多模态是重大突破？因为真实世界本身就是多模态的。我们人类学习知识是通过眼睛看、耳朵听、动手做，而不是只看文字。多模态AI让AI更接近人类的学习方式，能力也随之大幅提升。"
    ]
  },
  {
    id: "4",
    title: "RAG（检索增强生成）",
    category: "技术应用",
    content: [
      "RAG是Retrieval-Augmented Generation的缩写，中文叫检索增强生成。这是一种让AI回答更准确的技术，核心思想是'先查资料，再回答'。",
      "为什么需要RAG？传统的AI有一个大问题：它学的知识是固定的、有截止日期的。比如ChatGPT的知识截止到2024年6月，那之后的事情它不知道。更严重的是，AI有时候会'编造'不存在的信息（叫'幻觉'）。",
      "RAG怎么解决这些问题？当你问AI一个问题时，它会先从你的资料库（如企业文档、产品手册）里搜索相关信息，然后把这些信息和问题一起交给AI处理。这样AI就能基于真实资料回答，而不是凭空编造。",
      "RAG的实际应用：企业用RAG让AI回答关于自己产品的问题；律师事务所用RAG快速检索相关法条；医生用RAG结合最新医学文献给出建议。可以说，RAG是企业真正落地AI应用的核心技术。"
    ]
  },
  {
    id: "5",
    title: "Prompt Engineering（提示词工程）",
    category: "实用技能",
    content: [
      "Prompt就是你对AI说的话，而Prompt Engineering（提示词工程）是研究如何说话能让AI更好理解、更准确回答的学问。这是AI时代每个人都需要掌握的新技能。",
      "为什么同样问AI问题，有人能得到优质答案，有人得到的却很差？这就是因为'说话方式'不同。好的Prompt要明确：角色（你扮演什么专家）、背景（什么场景）、要求（什么格式）、约束（什么限制）。",
      "举几个实用技巧：1）让AI'一步步思考'，它会展示推理过程，结果更准确；2）给AI举例子，它能更好理解你想要什么格式；3）明确告诉AI不要做什么，比如'不要使用专业术语'。",
      "Prompt工程为什么重要？因为它是使用AI的门槛。好的提示词能让AI能力翻倍，差的提示词则让AI显得很笨。随着AI越来越强大，会写Prompt就像会打字一样，成为基本技能。"
    ]
  },
  {
    id: "6",
    title: "AI幻觉",
    category: "基础概念",
    content: [
      "AI幻觉是指AI生成的内容看起来头头是道、有根有据，但实际上是完全错误的信息。就像一个人在大声朗读一篇自己编造的论文，听起来很专业，其实全是假的。",
      "AI为什么会产生幻觉？因为LLM的本质是'预测下一个词'，它追求的是'听起来合理'，而不是'事实正确'。它可能把两件真实的事情拼在一起，编成一个不存在的事件；也可能引用一个不存在的论文、书籍。",
      "幻觉有什么危害？在医疗、法律、金融等需要准确信息的领域，AI幻觉可能造成严重后果。想象一下，AI给医生推荐了错误的治疗方案，或者给投资者推荐了不存在的产品。",
      "如何减少幻觉？1）用RAG技术，让AI基于真实资料回答；2）要求AI给出信息来源，自己核实；3）使用专门的AI事实核查工具。随着技术发展，幻觉问题正在逐步改善，但仍需保持警惕。"
    ]
  },
  {
    id: "7",
    title: "Transformer架构",
    category: "技术原理",
    content: [
      "Transformer是现在所有大语言模型的核心技术架构，可以理解AI的'大脑结构'。2017年由Google提出，从此改变了AI的发展方向。",
      "Transformer之前，AI处理文字是一前一后顺序进行的，就像人读文章是一个词一个词地读。Transformer做到了'并行处理'，它能同时看完整段文字，像人一样理解上下文关系，效率大幅提升。",
      "Transformer的核心是'注意力机制'。这个概念很直观：我们在读一段文字时，会自动关注重要的词语，忽略次要的。注意力机制就是让AI学会'抓住重点'，判断每个词与其他词的关系密切程度。",
      "现在几乎所有重要的AI模型都用Transformer：ChatGPT、Claude、BERT都是。可以说是Transformer开启了这一波AI革命。未来可能还会出现新的架构，但Transformer的地位举足轻重。"
    ]
  },
  {
    id: "8",
    title: "AI编码助手",
    category: "技术应用",
    content: [
      "AI编码助手是指能帮助程序员写代码的AI工具，从简单的代码补全到独立完成整个项目，能力越来越强。它们正在改变软件开发的方式。",
      "现在的AI编码助手能做什么？1）代码补全：你正在打字，它预测你接下来要写什么；2）bug修复：帮你找到代码错误并修复；3）代码解释：用通俗语言解释这段代码在做什么；4）项目生成：描述你想要的功能，它生成完整代码。",
      "最著名的AI编码工具：GitHub Copilot、Cursor、Devin等。其中Devin被称为'第一个AI软件工程师'，能独立完成整个项目开发，包括写代码、调试、测试。",
      "AI编码助手会让程序员失业吗？短期内不会，但它会大幅提升效率。以往需要一周完成的工作，现在可能一天就搞定。程序员的工作方式从'自己写代码'变成'指挥AI写代码'，效率导向而非数量导向。"
    ]
  },
  {
    id: "9",
    title: "AI视频生成",
    category: "技术前沿",
    content: [
      "AI视频生成是指通过文字描述自动创建视频的技术。你告诉AI'一只猫在草地上奔跑，阳光明媚'，它就能生成这样一段视频。这是内容创作领域的重大突破。",
      "为什么AI视频生成重要？因为视频是当今最流行的内容形式，但制作视频需要脚本、拍摄、剪辑等专业技能，门槛很高。AI视频生成让每个人都能轻松制作视频。",
      "现在的AI视频工具：OpenAI的Sora能生成1分钟高清视频；Runway支持文字转视频、图生视频；中国的可灵、快手也是领先者。视频质量正在快速逼近实拍。",
      "AI视频的未来：每个人都能成为导演，用嘴就能拍电影；直播行业可能迎来AI主播；虚拟世界一键生成。内容创作将迎来前所未有的民主化。"
    ]
  },
  {
    id: "10",
    title: "AI搜索",
    category: "技术应用",
    content: [
      "AI搜索是结合大模型的智能搜索引擎。与传统搜索引擎（如百度、Google）不同，它不只给你一堆链接，而是直接整理、总结答案给你。",
      "传统搜索的工作方式是：你搜关键词，搜索引擎匹配包含这些词的网页，你点进链接自己找答案。AI搜索则是：你问问题，AI理解你的问题，搜索多篇相关资料，然后整理成答案直接给你。",
      "AI搜索的优势：1）省时间，不用自己一个个点链接；2）能整合多个来源的信息；3）用自然语言提问，不用想关键词；4）可以追问，AI记住之前的对话。",
      "主流AI搜索产品：Perplexicity（美国）、Arc Search（浏览器）、百度AI搜索（中国）。传统搜索引擎正在被AI搜索颠覆，未来我们获取信息的方式将彻底改变。"
    ]
  }
];

const DEFAULT_USER_ID = "default-user";

export default function CardsPage() {
  const [learnedCards, setLearnedCards] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  // 从云端加载学习进度
  useEffect(() => {
    async function loadData() {
      try {
        const { data, error } = await supabase
          .from("user_data")
          .select("learned_cards")
          .eq("user_id", DEFAULT_USER_ID)
          .single();

        if (error) {
          console.log("首次加载，使用空数据");
          setLearnedCards([]);
        } else {
          // 从云端加载
          setLearnedCards(data.learned_cards || []);
          // 同时保存到本地作为备份
          localStorage.setItem("learned_cards", JSON.stringify(data.learned_cards || []));
        }
      } catch (err) {
        console.error("加载失败", err);
        // 尝试从本地加载
        const local = localStorage.getItem("learned_cards");
        if (local) {
          setLearnedCards(JSON.parse(local));
        }
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // 同步到云端
  const syncToCloud = async (cards: string[]) => {
    setSyncing(true);
    try {
      await supabase
        .from("user_data")
        .update({ learned_cards: cards, updated_at: new Date().toISOString() })
        .eq("user_id", DEFAULT_USER_ID);
    } catch (err) {
      console.error("同步失败", err);
    } finally {
      setSyncing(false);
    }
  };

  // 标记为已学
  const markAsLearned = (cardId: string) => {
    const newLearned = [...learnedCards, cardId];
    setLearnedCards(newLearned);
    // 保存到本地
    localStorage.setItem("learned_cards", JSON.stringify(newLearned));
    // 同步到云端
    syncToCloud(newLearned);
  };

  // 获取今日待学卡片
  const todayCards = allCards.filter(card => !learnedCards.includes(card.id));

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

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">📚 知识卡片</h1>
        <div className="flex items-center gap-2">
          {syncing && <span className="text-xs text-gray-400">同步中...</span>}
          <span className="text-gray-500">
            已学 {learnedCards.length} / {allCards.length}
          </span>
        </div>
      </div>

      {/* 学习进度 */}
      <div className="glass-card rounded-2xl p-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-600">学习进度</span>
          <span className="text-blue-600 font-medium">
            {Math.round((learnedCards.length / allCards.length) * 100)}%
          </span>
        </div>
        <div className="bg-gray-200/50 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all"
            style={{ width: `${(learnedCards.length / allCards.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* 今日待学卡片 */}
      {todayCards.length > 0 ? (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-700">今日学习 ({todayCards.length}张)</h2>
          {todayCards.map((card) => (
            <div key={card.id} className="glass-card rounded-3xl p-6 transition-all hover:shadow-xl">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                  {card.category}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-4 text-gray-800">{card.title}</h3>

              <div className="space-y-4">
                {card.content.map((paragraph, idx) => (
                  <p key={idx} className="text-gray-600 leading-relaxed text-base">
                    {paragraph}
                  </p>
                ))}
              </div>

              <button
                onClick={() => markAsLearned(card.id)}
                className="mt-6 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-blue-500/25 hover:scale-105"
              >
                ✓ 我学会了
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 text-center shadow-lg">
          <div className="text-5xl mb-3">🎉</div>
          <p className="text-green-700 font-semibold text-lg">今日学习已完成！</p>
          <p className="text-green-600 text-sm mt-1">共学习了 {learnedCards.length} 个知识点</p>
        </div>
      )}
    </div>
  );
}
