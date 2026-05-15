// src/components/analytics/InsightCards.jsx
import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';

const MOOD_SCORE = {
  happy: 8, excited: 9, calm: 7,
  neutral: 5, sad: 3, anxious: 4,
  angry: 2, depressed: 2,
};

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const InsightCards = ({ timeRange }) => {
  const { moods, moodStats } = useApp();

  const insights = useMemo(() => {
    if (!moods || moods.length === 0) return null;

    // ── Consistency: how many unique days logged vs total days in range ──
    const rangeDays = timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : timeRange === 'year' ? 365 : null;
    const loggedDays = new Set(moods.map(m => new Date(m.createdAt).toDateString())).size;
    const consistency = rangeDays ? Math.round((loggedDays / rangeDays) * 100) : 100;

    // ── Best day of week ──
    const dayScores = Array(7).fill(0);
    const dayCounts = Array(7).fill(0);
    moods.forEach(m => {
      const dow = new Date(m.createdAt).getDay();
      dayScores[dow] += MOOD_SCORE[m.mood] || 5;
      dayCounts[dow]++;
    });
    const dayAvgs = dayScores.map((s, i) => dayCounts[i] > 0 ? s / dayCounts[i] : 0);
    const bestDayIndex = dayAvgs.indexOf(Math.max(...dayAvgs));
    const bestDay = dayCounts[bestDayIndex] > 0 ? DAY_NAMES[bestDayIndex] : '—';

    // ── Mood improvement: compare first half vs second half of period ──
    const sorted = [...moods].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    const half = Math.floor(sorted.length / 2);
    const firstHalf = sorted.slice(0, half);
    const secondHalf = sorted.slice(half);
    const avgScore = (arr) => arr.reduce((s, m) => s + (MOOD_SCORE[m.mood] || 5), 0) / (arr.length || 1);
    const firstAvg = avgScore(firstHalf);
    const secondAvg = avgScore(secondHalf);
    const improvement = firstAvg > 0 ? (((secondAvg - firstAvg) / firstAvg) * 100).toFixed(0) : 0;
    const improvementStr = improvement >= 0 ? `+${improvement}%` : `${improvement}%`;

    // ── Resilience: % of moods that are positive ──
    const positiveCount = moods.filter(m => ['happy', 'excited', 'calm'].includes(m.mood)).length;
    const resilience = ((positiveCount / moods.length) * 10).toFixed(1);

    return { consistency, bestDay, improvementStr, improvement: Number(improvement), resilience, loggedDays };
  }, [moods, timeRange]);

  const cards = insights ? [
    {
      icon: Number(insights.improvement) >= 0 ? '📈' : '📉',
      title: 'Mood Trend',
      value: insights.improvementStr,
      description: Number(insights.improvement) >= 0
        ? 'Your mood has improved compared to earlier this period'
        : 'Your mood has dipped — consider some self-care',
      color: Number(insights.improvement) >= 0 ? 'from-green-50 to-emerald-50' : 'from-orange-50 to-red-50',
      valueColor: Number(insights.improvement) >= 0 ? 'text-green-600' : 'text-orange-600',
      borderColor: Number(insights.improvement) >= 0 ? 'border-green-200' : 'border-orange-200',
    },
    {
      icon: '⭐',
      title: 'Best Day',
      value: insights.bestDay,
      description: `You tend to feel best on ${insights.bestDay}s`,
      color: 'from-amber-50 to-yellow-50',
      valueColor: 'text-amber-600',
      borderColor: 'border-amber-200',
    },
    {
      icon: '💪',
      title: 'Positive Ratio',
      value: `${insights.resilience}/10`,
      description: `${Math.round((Number(insights.resilience) / 10) * 100)}% of your moods are positive`,
      color: 'from-violet-50 to-purple-50',
      valueColor: 'text-violet-600',
      borderColor: 'border-violet-200',
    },
    {
      icon: '🎯',
      title: 'Consistency',
      value: `${Math.min(insights.consistency, 100)}%`,
      description: `You logged mood on ${insights.loggedDays} unique days this period`,
      color: 'from-blue-50 to-cyan-50',
      valueColor: 'text-blue-600',
      borderColor: 'border-blue-200',
    },
  ] : [
    { icon: '📈', title: 'Mood Trend',    value: '—', description: 'Log moods to see your trend',         color: 'from-green-50 to-emerald-50',  valueColor: 'text-green-600',  borderColor: 'border-green-200'  },
    { icon: '⭐', title: 'Best Day',      value: '—', description: 'Log moods to find your best day',     color: 'from-amber-50 to-yellow-50',   valueColor: 'text-amber-600',  borderColor: 'border-amber-200'  },
    { icon: '💪', title: 'Positive Ratio',value: '—', description: 'Log moods to see your ratio',         color: 'from-violet-50 to-purple-50',  valueColor: 'text-violet-600', borderColor: 'border-violet-200' },
    { icon: '🎯', title: 'Consistency',   value: '—', description: 'Start logging daily to track this',   color: 'from-blue-50 to-cyan-50',      valueColor: 'text-blue-600',   borderColor: 'border-blue-200'   },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`bg-gradient-to-br ${card.color} rounded-2xl p-5 border ${card.borderColor} hover:shadow-lg transition-all duration-300`}
          style={{ animation: `slideIn 0.5s ease-out ${index * 0.1}s backwards` }}
        >
          <div className="flex items-start justify-between mb-3">
            <span className="text-3xl">{card.icon}</span>
          </div>
          <div className={`text-3xl font-bold ${card.valueColor} mb-1`} style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {card.value}
          </div>
          <div className="text-sm font-semibold text-slate-800 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {card.title}
          </div>
          <div className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {card.description}
          </div>
        </div>
      ))}

      <style jsx>{`
        @keyframes slideIn {
          from { opacity:0; transform:translateY(20px); }
          to { opacity:1; transform:translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default InsightCards;