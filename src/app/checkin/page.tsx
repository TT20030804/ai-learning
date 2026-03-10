"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

const DEFAULT_USER_ID = "default-user";

export default function CheckinPage() {
  const [checkins, setCheckins] = useState<string[]>([]);
  const [todayChecked, setTodayChecked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  const getToday = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  // 从云端加载打卡记录
  useEffect(() => {
    async function loadData() {
      try {
        const { data, error } = await supabase
          .from("user_data")
          .select("checkins")
          .eq("user_id", DEFAULT_USER_ID)
          .single();

        if (error || !data) {
          // 从本地加载
          const local = localStorage.getItem("checkins");
          if (local) {
            setCheckins(JSON.parse(local));
          }
        } else {
          setCheckins(data.checkins || []);
          localStorage.setItem("checkins", JSON.stringify(data.checkins || []));
        }
      } catch (err) {
        const local = localStorage.getItem("checkins");
        if (local) {
          setCheckins(JSON.parse(local));
        }
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // 同步到云端
  const syncToCloud = async (dates: string[]) => {
    setSyncing(true);
    try {
      await supabase
        .from("user_data")
        .update({ checkins: dates, updated_at: new Date().toISOString() })
        .eq("user_id", DEFAULT_USER_ID);
    } catch (err) {
      console.error("同步失败", err);
    } finally {
      setSyncing(false);
    }
  };

  const doCheckin = () => {
    const today = getToday();
    if (!checkins.includes(today)) {
      const newCheckins = [...checkins, today];
      setCheckins(newCheckins);
      setTodayChecked(true);
      // 保存到本地
      localStorage.setItem("checkins", JSON.stringify(newCheckins));
      // 同步到云端
      syncToCloud(newCheckins);
    }
  };

  const getMonthDays = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return Array.from({ length: daysInMonth }, (_, i) => i + 1);
  };

  const getMonthCheckins = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    return checkins.filter(date => {
      const d = new Date(date);
      return d.getFullYear() === year && d.getMonth() === month;
    });
  };

  const monthDays = getMonthDays();
  const monthCheckins = getMonthCheckins();
  const isCheckedToday = todayChecked || checkins.includes(getToday());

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
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">✅ 学习打卡</h1>
        {syncing && <span className="text-xs text-gray-400">同步中...</span>}
      </div>

      {/* 今日打卡 */}
      <div className="glass-card rounded-3xl p-8 text-center">
        <div className="text-5xl mb-4">
          {isCheckedToday ? "🎉" : "📅"}
        </div>
        <p className="text-gray-600 mb-6">
          {isCheckedToday ? "今日已完成学习！" : "今天还没有打卡哦"}
        </p>
        <button
          onClick={doCheckin}
          disabled={isCheckedToday}
          className={`px-10 py-3 rounded-full font-medium transition-all ${
            isCheckedToday
              ? "bg-green-100 text-green-600 cursor-default"
              : "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30 hover:scale-105"
          }`}
        >
          {isCheckedToday ? "✓ 今日已打卡" : "今日打卡"}
        </button>
      </div>

      {/* 本月统计 */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">本月学习</h2>
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-500">学习天数</span>
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
            {monthCheckins.length} / {monthDays.length}
          </span>
        </div>
        <div className="bg-gray-200/50 rounded-full h-3 mb-6">
          <div
            className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all"
            style={{ width: `${(monthCheckins.length / monthDays.length) * 100}%` }}
          ></div>
        </div>

        {/* 日历 */}
        <div className="grid grid-cols-7 gap-2">
          {["日", "一", "二", "三", "四", "五", "六"].map((day, i) => (
            <div key={i} className="text-center text-xs text-gray-500 py-2 font-medium">
              {day}
            </div>
          ))}
          {Array.from({ length: new Date().getDay() }, (_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {monthDays.map((day) => {
            const date = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const isChecked = checkins.includes(date);
            const isToday = date === getToday();
            const isFuture = new Date(date) > new Date();

            return (
              <div
                key={day}
                className={`text-center py-3 rounded-xl text-sm font-medium transition-all ${
                  isFuture
                    ? "text-gray-300"
                    : isChecked
                    ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md"
                    : "bg-gray-100/50 text-gray-500"
                } ${isToday && !isChecked ? "ring-2 ring-blue-400" : ""}`}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>

      {/* 总统计 */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">学习记录</h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-4 rounded-2xl bg-blue-50/50">
            <div className="text-2xl font-bold text-blue-600">{checkins.length}</div>
            <div className="text-sm text-gray-500">总打卡天数</div>
          </div>
          <div className="p-4 rounded-2xl bg-green-50/50">
            <div className="text-2xl font-bold text-green-600">
              {checkins.length > 0 ? Math.ceil((new Date().getTime() - new Date(checkins[0]).getTime()) / (1000 * 60 * 60 * 24)) : 0}
            </div>
            <div className="text-sm text-gray-500">连续天数</div>
          </div>
          <div className="p-4 rounded-2xl bg-purple-50/50">
            <div className="text-2xl font-bold text-purple-600">
              {Math.round((checkins.length / 30) * 100)}%
            </div>
            <div className="text-sm text-gray-500">本月完成率</div>
          </div>
        </div>
      </div>
    </div>
  );
}
