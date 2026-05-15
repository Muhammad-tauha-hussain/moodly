// src/components/journal/JournalStats.jsx
import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';

const JournalStats = () => {
  const { journals } = useApp();

  const stats = useMemo(() => {
    if (!journals || journals.length === 0) {
      return { total: 0, streak: 0, totalWords: 0, avgWords: 0, monthlyGoal: 20 };
    }

    // Total entries
    const total = journals.length;

    // Total words across all entries
    const totalWords = journals.reduce((sum, j) => {
      const words = j.content?.trim().split(/\s+/).filter(w => w.length > 0).length || 0;
      return sum + words;
    }, 0);

    const avgWords = total > 0 ? Math.round(totalWords / total) : 0;
    const avgReadTime = Math.max(1, Math.ceil(avgWords / 200));

    // Current writing streak (consecutive days with at least one journal entry)
    const loggedDays = new Set(
      journals.map(j => new Date(j.createdAt).toDateString())
    );

    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      if (loggedDays.has(d.toDateString())) {
        streak++;
      } else {
        break;
      }
    }

    // This month's entries
    const now = new Date();
    const thisMonthEntries = journals.filter(j => {
      const d = new Date(j.createdAt);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;

    const monthlyGoal = 20;

    return { total, streak, totalWords, avgWords, avgReadTime, thisMonthEntries, monthlyGoal };
  }, [journals]);

  const formatWords = (n) => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);

  const statCards = [
    {
      icon: '📝',
      label: 'Total Entries',
      value: String(stats.total),
      subtext: 'All time',
      color: 'from-violet-400 to-purple-400',
      bgColor: 'from-violet-50 to-purple-50',
      borderColor: 'border-violet-200',
    },
    {
      icon: '🔥',
      label: 'Writing Streak',
      value: String(stats.streak),
      subtext: 'Days in a row',
      color: 'from-orange-400 to-red-400',
      bgColor: 'from-orange-50 to-red-50',
      borderColor: 'border-orange-200',
    },
    {
      icon: '✍️',
      label: 'Words Written',
      value: formatWords(stats.totalWords),
      subtext: 'Total words',
      color: 'from-blue-400 to-cyan-400',
      bgColor: 'from-blue-50 to-cyan-50',
      borderColor: 'border-blue-200',
    },
    {
      icon: '⏱️',
      label: 'Avg Read Time',
      value: `${stats.avgReadTime || 1} min`,
      subtext: 'Per entry',
      color: 'from-emerald-400 to-teal-400',
      bgColor: 'from-emerald-50 to-teal-50',
      borderColor: 'border-emerald-200',
    },
  ];

  const monthProgress = stats.monthlyGoal > 0
    ? Math.min(100, Math.round((stats.thisMonthEntries / stats.monthlyGoal) * 100))
    : 0;

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Your Writing Journey
        </h3>
        <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Track your reflection habits
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className={`p-4 bg-gradient-to-br ${stat.bgColor} rounded-2xl border ${stat.borderColor} hover:shadow-md transition-all duration-300 group cursor-default`}
            style={{ animation: `slideIn 0.5s ease-out ${index * 0.1}s backwards` }}
          >
            <div className="flex flex-col items-center text-center">
              <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div
                className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-slate-700 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {stat.label}
              </div>
              <div className="text-xs text-slate-500 mt-0.5" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {stat.subtext}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Monthly progress */}
      <div className="mt-6 pt-6 border-t border-slate-200/50">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Monthly Goal: {stats.monthlyGoal} entries
          </span>
          <span className="text-sm font-bold text-violet-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {stats.thisMonthEntries}/{stats.monthlyGoal}
            {stats.thisMonthEntries >= stats.monthlyGoal && ' 🎉'}
          </span>
        </div>
        <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full transition-all duration-1000"
            style={{ width: `${monthProgress}%` }}
          />
        </div>
        <p className="text-xs text-slate-600 mt-2 text-center" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          {stats.thisMonthEntries >= stats.monthlyGoal
            ? "Amazing! You've exceeded your goal! 🌟"
            : stats.thisMonthEntries > 0
            ? `${stats.monthlyGoal - stats.thisMonthEntries} more entries to reach your goal!`
            : 'Start journaling to track your monthly progress!'}
        </p>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from { opacity:0; transform:translateY(20px); }
          to { opacity:1; transform:translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default JournalStats;