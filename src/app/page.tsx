import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-6">
      {/* 欢迎区域 - 苹果风格 */}
      <section className="glass-card rounded-3xl p-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">欢迎来到每日AI学习</h2>
        <p className="text-gray-500">专为文科生设计的AI学习平台，每天进步一点点</p>
      </section>

      {/* 今日学习比例 */}
      <section className="glass-card rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">今日学习内容</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-24 text-sm text-gray-600">基础知识 60%</div>
            <div className="flex-1 bg-gray-200/50 rounded-full h-3">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-24 text-sm text-gray-600">新闻动态 20%</div>
            <div className="flex-1 bg-gray-200/50 rounded-full h-3">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full" style={{ width: '20%' }}></div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-24 text-sm text-gray-600">综合学习 20%</div>
            <div className="flex-1 bg-gray-200/50 rounded-full h-3">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full" style={{ width: '20%' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* 功能入口 - 苹果风格卡片 */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/cards" className="glass-card rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300">
          <div className="text-4xl mb-3">📚</div>
          <h3 className="font-semibold text-lg mb-1 text-gray-800">知识卡片</h3>
          <p className="text-sm text-gray-500">每日AI基础知识，深度解析</p>
        </Link>

        <Link href="/articles" className="glass-card rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300">
          <div className="text-4xl mb-3">📰</div>
          <h3 className="font-semibold text-lg mb-1 text-gray-800">每日文章</h3>
          <p className="text-sm text-gray-500">AI新闻和行业动态</p>
        </Link>

        <Link href="/checkin" className="glass-card rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300">
          <div className="text-4xl mb-3">✅</div>
          <h3 className="font-semibold text-lg mb-1 text-gray-800">学习打卡</h3>
          <p className="text-sm text-gray-500">记录每日学习成长</p>
        </Link>
      </section>

      {/* 快速入口 */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link href="/learned" className="glass rounded-xl p-4 hover:bg-white/80 transition text-center">
          <span className="text-blue-600 font-medium">查看已学知识 →</span>
        </Link>
      </section>
    </div>
  );
}
