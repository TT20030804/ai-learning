import { supabase } from "./supabase";

// 默认用户ID（个人使用，固定这个ID）
const DEFAULT_USER_ID = "default-user";

export interface UserData {
  learned_cards: string[];      // 已学的卡片ID列表
  liked_articles: string[];     // 喜欢的文章ID列表
  collected_articles: string[]; // 收藏的文章ID列表
  checkins: string[];           // 打卡日期列表 ["2024-01-15", "2024-01-16"]
}

// 获取用户数据
export async function getUserData(): Promise<UserData> {
  const { data, error } = await supabase
    .from("user_data")
    .select("*")
    .eq("user_id", DEFAULT_USER_ID)
    .single();

  if (error || !data) {
    // 如果没有数据，创建默认数据
    const newData: UserData = {
      learned_cards: [],
      liked_articles: [],
      collected_articles: [],
      checkins: []
    };

    await supabase
      .from("user_data")
      .insert({ user_id: DEFAULT_USER_ID, ...newData });

    return newData;
  }

  return {
    learned_cards: data.learned_cards || [],
    liked_articles: data.liked_articles || [],
    collected_articles: data.collected_articles || [],
    checkins: data.checkins || []
  };
}

// 更新学习卡片进度
export async function updateLearnedCards(cardIds: string[]): Promise<void> {
  await supabase
    .from("user_data")
    .update({ learned_cards: cardIds })
    .eq("user_id", DEFAULT_USER_ID);
}

// 更新喜欢的文章
export async function updateLikedArticles(articleIds: string[]): Promise<void> {
  await supabase
    .from("user_data")
    .update({ liked_articles: articleIds })
    .eq("user_id", DEFAULT_USER_ID);
}

// 更新收藏的文章
export async function updateCollectedArticles(articleIds: string[]): Promise<void> {
  await supabase
    .from("user_data")
    .update({ collected_articles: articleIds })
    .eq("user_id", DEFAULT_USER_ID);
}

// 更新打卡记录
export async function updateCheckins(dates: string[]): Promise<void> {
  await supabase
    .from("user_data")
    .update({ checkins: dates })
    .eq("user_id", DEFAULT_USER_ID);
}

// 保存所有用户数据
export async function saveUserData(data: UserData): Promise<void> {
  await supabase
    .from("user_data")
    .upsert({ user_id: DEFAULT_USER_ID, ...data });
}
