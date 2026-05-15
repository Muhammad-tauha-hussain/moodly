// src/components/mood-tracker/MoodInsights.jsx
import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const MOOD_SCORE = {
  happy: 8, excited: 9, calm: 7, neutral: 5,
  sad: 3, anxious: 4, angry: 2, depressed: 2,
};

const MoodInsights = () => {
  const { moods } = useApp();
  const navigate = useNavigate();

  const insights = useMemo(() => {
    if (!moods || moods.length < 3) return null;

    // ── Peak hour: which hour of day has highest avg mood score ──
    const hourScores = {};
    const hourCounts = {};
    moods.forEach(m => {
      const hour = new Date(m.createdAt).getHours();
      hourScores[hour] = (hourScores[hour] || 0) + (MOOD_SCORE[m.mood] || 5);
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    });
    const hourAvgs = Object.entries(hourScores).map(([h, s]) => ({
      hour: parseInt(h),
      avg: s / hourCounts[h],
    }));
    const peakHour = hourAvgs.sort((a, b) => b.avg - a.avg)[0];
    const formatHour = (h) => {
      if (h === 0) return 'midnight';
      if (h < 12) return `${h} AM`;
      if (h === 12) return '12 PM';
      return `${h - 12} PM`;
    };
    const peakLabel = peakHour
      ? `You feel best around ${formatHour(peakHour.hour)}`
      : null;

    // ── Best day of week ──
    const dayScores = Array(7).fill(0);
    const dayCounts = Array(7).fill(0);
    moods.forEach(m => {
      const dow = new Date(m.createdAt).getDay();
      dayScores[dow] += MOOD_SCORE[m.mood] || 5;
      dayCounts[dow]++;
    });
    const DAYS = ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'];
    const dayAvgs = dayScores.map((s, i) => ({ day: i, avg: dayCounts[i] > 0 ? s / dayCounts[i] : 0 }));
    const bestDay = dayAvgs.filter(d => d.avg > 0).sort((a, b) => b.avg - a.avg)[0];

    // ── Most recent mood trend ──
    const last5 = [...moods]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
    const recentAvg = last5.reduce((s, m) => s + (MOOD_SCORE[m.mood] || 5), 0) / last5.length;
    const olderMoods = moods.slice(5, 10);
    const olderAvg = olderMoods.length
      ? olderMoods.reduce((s, m) => s + (MOOD_SCORE[m.mood] || 5), 0) / olderMoods.length
      : recentAvg;
    const trending = recentAvg >= olderAvg ? 'positive' : 'declining';

    return [
      peakLabel && {
        icon: '💡',
        title: 'Peak Energy Time',
        description: peakLabel,
        color: 'from-yellow-50 to-amber-50',
        borderColor: 'border-yellow-200',
      },
      bestDay && {
        icon: '🌟',
        title: 'Your Best Day',
        description: `You tend to feel happiest on ${DAYS[bestDay.day]}`,
        color: 'from-blue-50 to-cyan-50',
        borderColor: 'border-blue-200',
      },
      {
        icon: trending === 'positive' ? '📈' : '📉',
        title: 'Recent Trend',
        description: trending === 'positive'
          ? 'Your recent moods are improving — keep it up!'
          : 'Your mood has dipped recently. Consider some self-care today.',
        color: trending === 'positive' ? 'from-green-50 to-emerald-50' : 'from-orange-50 to-red-50',
        borderColor: trending === 'positive' ? 'border-green-200' : 'border-orange-200',
      },
      {
        icon: '🎯',
        title: 'Suggestion',
        description: moods.length < 7
          ? 'Log your mood daily for 7 days to unlock deeper patterns!'
          : 'Check your Analytics page to discover your personal patterns.',
        color: 'from-violet-50 to-purple-50',
        borderColor: 'border-violet-200',
      },
    ].filter(Boolean);
  }, [moods]);

  // Placeholder insights when not enough data yet
  const placeholderInsights = [
    { icon: '🌱', title: 'Getting Started',   description: 'Log at least 3 moods to see personalized insights here.', color: 'from-green-50 to-emerald-50',  borderColor: 'border-green-200'  },
    { icon: '📅', title: 'Daily Check-ins',   description: 'Try logging your mood at different times of day.',        color: 'from-blue-50 to-cyan-50',     borderColor: 'border-blue-200'   },
    { icon: '🎯', title: 'Tip',               description: 'Adding activities when logging helps track correlations.', color: 'from-violet-50 to-purple-50', borderColor: 'border-violet-200' },
  ];

  const displayInsights = insights || placeholderInsights;

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Quick Insights
        </h3>
        <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          {insights ? 'Patterns from your data' : 'Log more moods to see patterns'}
        </p>
      </div>

      <div className="space-y-3">
        {displayInsights.map((insight, index) => (
          <div
            key={index}
            className={`p-4 bg-gradient-to-br ${insight.color} rounded-2xl border ${insight.borderColor} hover:shadow-md transition-all duration-300`}
            style={{ animation: `slideIn 0.5s ease-out ${index * 0.1}s backwards` }}
          >
            <div className="flex items-start gap-3">
              <div className="text-2xl flex-shrink-0">{insight.icon}</div>
              <div className="flex-1">
                <h4 className="font-semibold text-slate-800 text-sm mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  {insight.title}
                </h4>
                <p className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  {insight.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-slate-200/50">
        <button
          onClick={() => navigate('/analytics')}
          className="w-full py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl font-medium hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          View Detailed Analytics
        </button>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from { opacity:0; transform:translateX(20px); }
          to { opacity:1; transform:translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default MoodInsights;