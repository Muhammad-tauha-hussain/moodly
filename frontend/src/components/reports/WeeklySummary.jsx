// src/components/reports/WeeklySummary.jsx
import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';

const MOOD_CONFIG = {
  happy:    { emoji: '😊', color: 'from-yellow-400 to-orange-400' },
  calm:     { emoji: '😌', color: 'from-blue-400 to-cyan-400' },
  sad:      { emoji: '😢', color: 'from-indigo-400 to-purple-400' },
  anxious:  { emoji: '😰', color: 'from-red-400 to-pink-400' },
  neutral:  { emoji: '😐', color: 'from-slate-400 to-slate-500' },
  angry:    { emoji: '😠', color: 'from-orange-500 to-red-500' },
  excited:  { emoji: '🤩', color: 'from-pink-400 to-rose-400' },
  depressed:{ emoji: '😞', color: 'from-gray-400 to-gray-600' },
};

const MOOD_SCORE = {
  happy: 8, excited: 9, calm: 7, neutral: 5,
  sad: 3, anxious: 4, angry: 2, depressed: 2,
};

const WeeklySummary = ({ onGenerateReport }) => {
  const { moods } = useApp();

  const stats = useMemo(() => {
    const now = new Date();
    const weekAgo = new Date(now); weekAgo.setDate(weekAgo.getDate() - 7);
    const twoWeeksAgo = new Date(now); twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);

    const thisWeek = (moods || []).filter(m => new Date(m.createdAt) >= weekAgo);
    const lastWeek = (moods || []).filter(m => {
      const d = new Date(m.createdAt);
      return d >= twoWeeksAgo && d < weekAgo;
    });

    if (thisWeek.length === 0) return null;

    // Average mood score
    const avgScore = thisWeek.reduce((s, m) => s + (MOOD_SCORE[m.mood] || 5), 0) / thisWeek.length;
    const lastAvg = lastWeek.length
      ? lastWeek.reduce((s, m) => s + (MOOD_SCORE[m.mood] || 5), 0) / lastWeek.length
      : avgScore;
    const improvement = lastAvg > 0 ? Math.round(((avgScore - lastAvg) / lastAvg) * 100) : 0;

    // Streak
    const loggedDays = new Set(thisWeek.map(m => new Date(m.createdAt).toDateString()));
    let streak = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      if (loggedDays.has(d.toDateString())) streak++;
      else break;
    }

    // Dominant mood
    const counts = {};
    thisWeek.forEach(m => { counts[m.mood] = (counts[m.mood] || 0) + 1; });
    const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];

    // Mood breakdown (top 4)
    const breakdown = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([mood, count]) => ({
        mood,
        count,
        ...(MOOD_CONFIG[mood] || { emoji: '😐', color: 'from-slate-400 to-slate-500' }),
        label: mood.charAt(0).toUpperCase() + mood.slice(1),
      }));

    // Date range label
    const startDate = new Date(now); startDate.setDate(startDate.getDate() - 6);
    const dateLabel = `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;

    // Dynamic highlights
    const highlights = [];
    if (streak >= 3) highlights.push({ icon: '🔥', text: `${streak}-day logging streak this week!`, color: 'from-orange-400 to-red-400' });
    if (improvement > 5) highlights.push({ icon: '📈', text: `Mood improved by ${improvement}% from last week`, color: 'from-green-400 to-emerald-400' });
    if (improvement < -5) highlights.push({ icon: '💙', text: `Mood dipped ${Math.abs(improvement)}% — remember to practice self-care`, color: 'from-blue-400 to-cyan-400' });
    if (dominant) highlights.push({ icon: MOOD_CONFIG[dominant[0]]?.emoji || '😊', text: `${dominant[0].charAt(0).toUpperCase() + dominant[0].slice(1)} was your most frequent mood`, color: 'from-violet-400 to-purple-400' });
    if (highlights.length === 0) highlights.push({ icon: '🌱', text: 'Keep logging daily to unlock more insights!', color: 'from-green-400 to-teal-400' });

    return {
      avgMood: avgScore.toFixed(1),
      improvement,
      totalEntries: thisWeek.length,
      streak,
      dominant: dominant ? MOOD_CONFIG[dominant[0]] || { emoji: '😐' } : { emoji: '🌱' },
      breakdown,
      highlights: highlights.slice(0, 3),
      dateLabel,
    };
  }, [moods]);

  if (!stats) {
    return (
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl text-center py-12">
        <div className="text-5xl mb-3">📊</div>
        <p className="text-slate-600 font-medium" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          No mood data this week yet.
        </p>
        <p className="text-sm text-slate-500 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Log your moods to see your weekly summary here!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            This Week's Summary
          </h3>
          <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {stats.dateLabel}
          </p>
        </div>
        <div className="text-5xl animate-float">{stats.dominant.emoji}</div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { value: stats.avgMood, label: 'Avg Mood',    bg: 'from-violet-50 to-purple-50', border: 'border-violet-200', text: 'text-violet-600' },
          { value: stats.improvement >= 0 ? `+${stats.improvement}%` : `${stats.improvement}%`, label: 'vs Last Week', bg: stats.improvement >= 0 ? 'from-green-50 to-emerald-50' : 'from-orange-50 to-red-50', border: stats.improvement >= 0 ? 'border-green-200' : 'border-orange-200', text: stats.improvement >= 0 ? 'text-green-600' : 'text-orange-600' },
          { value: stats.totalEntries, label: 'Entries',   bg: 'from-blue-50 to-cyan-50',   border: 'border-blue-200',   text: 'text-blue-600' },
          { value: stats.streak,       label: 'Day Streak', bg: 'from-orange-50 to-red-50',  border: 'border-orange-200', text: 'text-orange-600' },
        ].map(({ value, label, bg, border, text }) => (
          <div key={label} className={`p-4 bg-gradient-to-br ${bg} rounded-2xl border ${border}`}>
            <div className={`text-3xl font-bold ${text}`} style={{ fontFamily: "'Quicksand', sans-serif" }}>{value}</div>
            <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Highlights */}
        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Weekly Highlights ✨
          </h4>
          <div className="space-y-3">
            {stats.highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gradient-to-r from-slate-50 to-white rounded-xl border border-slate-200/50 hover:shadow-md transition-all">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${h.color} flex items-center justify-center text-xl shadow-sm flex-shrink-0`}>
                  {h.icon}
                </div>
                <p className="text-sm text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>{h.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mood Breakdown */}
        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Mood Breakdown
          </h4>
          <div className="space-y-3">
            {stats.breakdown.map((mood, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${mood.color} flex items-center justify-center text-xl shadow-sm`}>
                  {mood.emoji}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>{mood.label}</span>
                    <span className="text-sm font-bold text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>{mood.count}</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${mood.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${(mood.count / stats.totalEntries) * 100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-slate-200/50">
        <button
          onClick={onGenerateReport}
          className="w-full py-3 bg-gradient-to-r from-violet-100 to-pink-100 text-violet-700 rounded-2xl font-medium hover:shadow-md transition-all duration-300 hover:scale-105"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          📊 Generate Full Weekly Report
        </button>
      </div>

      <style jsx>{`
        @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default WeeklySummary;