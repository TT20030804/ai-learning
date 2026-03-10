"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

// 完整的卡片数据
const allCards = [
  {
    id: "1",
    title: "AI Agent（人工智能代理）",
    category: "技术前沿",
    content: [
      "AI Agent，中文叫人工智能代理或智能体，是一种能像人一样自主思考和行动的人工智能系统。与传统的AI助手不同，AI Agent能够理解你的目标，然后自己想办法完成。",
      "举个例子，你告诉AI Agent'帮我订一张下周北京到上海的机票'，它会自己打开订票网站、比较价格、完成支付，把机票发给你。",
      "2025年被认为是AI Agent爆发元年，各大公司都在抢占这个赛道。OpenAI的Operator、Anthropic的Computer Use都是代表产品。"
    ]
  },
  {
    id: "2",
    title: "LLM（大语言模型）",
    category: "基础概念",
    content: [
      "LLM是Large Language Model的缩写，大语言模型。它是一个'阅读了海量文字的超级大脑'，能理解和生成人类语言。",
      "它的核心能力是'预测下一个词'。当你对它说话时，它会预测最可能的下一个词是什么，通过这种方式生成完整的回答。",
      "现在最著名的LLM包括ChatGPT、Claude、Gemini、DeepSeek等。"
    ]
  },
  {
    id: "3",
    title: "多模态AI",
    category: "技术前沿",
    content: [
      "多模态AI能同时处理和理解文字、图片、音频、视频等多种形式的信息，像人一样全面感知世界。",
      "以前AI只能处理文字，现在的多模态AI，你给它一张照片，它能描述内容；你给它一段录音，它能转写并总结。",
      "多模态是重大突破，因为真实世界本身就是多模态的，让AI更接近人类的学习方式。"
    ]
  },
  {
    id: "4",
    title: "RAG（检索增强生成）",
    category: "技术应用",
    content: [
      "RAG是Retrieval-Augmented Generation的缩写，检索增强生成。这是一种让AI回答更准确的技术，核心是'先查资料，再回答'。",
      "当你问AI问题时，它会先从你的资料库里搜索相关信息，然后基于真实资料回答，而不是凭空编造。",
      "RAG是企业真正落地AI应用的核心技术，被广泛应用于客服、知识库等场景。"
    ]
  },
  {
    id: "5",
    title: "Prompt Engineering（提示词工程）",
    category: "实用技能",
    content: [
      "Prompt是对AI说的话，Prompt Engineering是研究如何说话能让AI更好理解的学问。这是AI时代每个人都需要掌握的新技能。",
      "好的Prompt要明确：角色、背景、要求、约束。比如让AI'一步步思考'，结果会更准确。",
      "随着AI越来越强大，会写Prompt就像会打字一样，成为基本技能。"
    ]
  },
  {
    id: "6",
    title: "AI幻觉",
    category: "基础概念",
    content: [
      "AI幻觉是指AI生成的内容看起来头头是道，但实际上是完全错误的信息，就像一个人在朗读自己编造的论文。",
      "AI产生幻觉是因为它追求'听起来合理'，而不是'事实正确'。",
      "使用RAG技术、要求AI给出信息来源，可以减少幻觉带来的危害。"
    ]
  },
  {
    id: "7",
    title: "Transformer架构",
    category: "技术原理",
    content: [
      "Transformer是现在所有大语言模型的核心技术架构，是AI的'大脑结构'。2017年由Google提出，改变了AI的发展方向。",
      "Transformer能做到'并行处理'，同时看完整段文字，理解上下文关系，效率大幅提升。",
      "几乎所有重要的AI模型都用Transformer，可以说它开启了这一波AI革命。"
    ]
  },
  {
    id: "8",
    title: "AI编码助手",
    category: "技术应用",
    content: [
      "AI编码助手能帮助程序员写代码，从简单的代码补全到独立完成整个项目，能力越来越强。",
      "它能做代码补全、bug修复、代码解释、项目生成。Devin被称为'第一个AI软件工程师'。",
      "程序员的工作方式从'自己写代码'变成'指挥AI写代码'，效率大幅提升。"
    ]
  },
  {
    id: "9",
    title: "AI视频生成",
    category: "技术前沿",
    content: [
      "AI视频生成是通过文字描述自动创建视频的技术。你告诉AI想要什么，它就能生成相应的视频。",
      "这是内容创作领域的重大突破。Sora、Runway、可灵等工具让视频制作门槛大幅降低。",
      "未来每个人都能成为导演，用嘴就能拍电影。"
    ]
  },
  {
    id: "10",
    title: "AI搜索",
    category: "技术应用",
    content: [
      "AI搜索是结合大模型的智能搜索引擎，不只给链接，而是直接整理、总结答案。",
      "你问问题，AI理解你的问题，搜索多篇资料，整理成答案直接给你，省去自己点击链接的时间。",
      "Perplexicity、Arc Search、百度AI搜索是代表产品，传统搜索正在被AI搜索颠覆。"
    ]
  }
];

const DEFAULT_USER_ID = "default-user";

export default function LearnedPage() {
  const [learnedCards, setLearnedCards] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // 从云端加载学习进度
  useEffect(() => {
    async function loadData() {
      try {
        const { data, error } = await supabase
          .from("user_data")
          .select("learned_cards")
          .eq("user_id", DEFAULT_USER_ID)
          .single();

        if (error || !data) {
          // 尝试从本地加载
          const local = localStorage.getItem("learned_cards");
          if (local) {
            setLearnedCards(JSON.parse(local));
          }
        } else {
          setLearnedCards(data.learned_cards || []);
          localStorage.setItem("learned_cards", JSON.stringify(data.learned_cards || []));
        }
      } catch (err) {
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

  // 获取已学的卡片详情
  const learnedCardDetails = allCards.filter(card => learnedCards.includes(card.id));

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
      <h1 className="text-2xl font-bold text-gray-800">📖 已学知识</h1>

      {learnedCardDetails.length > 0 ? (
        <div className="space-y-4">
          <p className="text-gray-500">共学习了 {learnedCardDetails.length} 个知识点</p>
          {learnedCardDetails.map((card) => (
            <div key={card.id} className="glass-card rounded-2xl p-5">
              <div className="flex justify-between items-start mb-3">
                <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                  {card.category}
                </span>
              </div>
              <h3 className="text-lg font-semibold mb-3 text-gray-800">{card.title}</h3>
              <div className="space-y-2">
                {card.content.map((paragraph, idx) => (
                  <p key={idx} className="text-gray-600 text-sm leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 glass-card rounded-3xl">
          <div className="text-5xl mb-3">📚</div>
          <p className="text-gray-500 mb-4">还没有学习任何知识卡片</p>
          <Link href="/cards" className="text-blue-500 hover:text-blue-700 font-medium">
            去学习 →
          </Link>
        </div>
      )}
    </div>
  );
}
