-- 用户数据表（存储学习进度）
CREATE TABLE IF NOT EXISTS user_data (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT UNIQUE NOT NULL,
  learned_cards TEXT[] DEFAULT '{}',
  liked_articles TEXT[] DEFAULT '{}',
  collected_articles TEXT[] DEFAULT '{}',
  checkins TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 插入默认用户
INSERT INTO user_data (user_id, learned_cards, liked_articles, collected_articles, checkins)
VALUES ('default-user', '{}', '{}', '{}', '{}')
ON CONFLICT (user_id) DO NOTHING;

-- 启用实时订阅（可选）
ALTER PUBLICATION supabase_realtime ADD TABLE user_data;
