// src/components/analytics/EmotionDistribution.jsx
import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';

const MOOD_CONFIG = {
  happy:    { emoji: '😊', label: 'Happy',    color: 'from-yellow-400 to-orange-400', fillColor: '#fb923c' },
  calm:     { emoji: '😌', label: 'Calm',     color: 'from-blue-400 to-cyan-400',     fillColor: '#22d3ee' },
  sad:      { emoji: '😢', label: 'Sad',      color: 'from-indigo-400 to-purple-400', fillColor: '#a78bfa' },
  anxious:  { emoji: '😰', label: 'Anxious',  color: 'from-red-400 to-pink-400',      fillColor: '#f472b6' },
  neutral:  { emoji: '😐', label: 'Neutral',  color: 'from-slate-400 to-slate-500',   fillColor: '#94a3b8' },
  angry:    { emoji: '😠', label: 'Angry',    color: 'from-orange-500 to-red-500',    fillColor: '#ef4444' },
  excited:  { emoji: '🤩', label: 'Excited',  color: 'from-pink-400 to-rose-400',     fillColor: '#fb7185' },
  depressed:{ emoji: '😞', label: 'Depressed',color: 'from-gray-400 to-gray-600',     fillColor: '#9ca3af' },
};

const EmotionDistribution = ({ timeRange }) => {
  const { moods, moodsLoading } = useApp();

  const { emotions, totalEntries, positivePercent } = useMemo(() => {
    if (!moods || moods.length === 0) return { emotions: [], totalEntries: 0, positivePercent: 0 };

    const counts = {};
    moods.forEach(m => { counts[m.mood] = (counts[m.mood] || 0) + 1; });
    const total = moods.length;

    const emotions = Object.entries(counts)
      .map(([mood, count]) => ({
        ...(MOOD_CONFIG[mood] || { emoji: '😐', label: mood, color: 'from-slate-400 to-slate-500', fillColor: '#94a3b8' }),
        count,
        percentage: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count);

    const positiveCount = moods.filter(m => ['happy', 'excited', 'calm'].includes(m.mood)).length;
    const positivePercent = Math.round((positiveCount / total) * 100);

    return { emotions, totalEntries: total, positivePercent };
  }, [moods]);

  // Donut chart helpers
  const polarToCartesian = (cx, cy, r, deg) => {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const describeArc = (x, y, r, start, end) => {
    const s = polarToCartesian(x, y, r, end);
    const e = polarToCartesian(x, y, r, start);
    const large = end - start <= 180 ? '0' : '1';
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 0 ${e.x} ${e.y}`;
  };

  let currentAngle = -90;
  const segments = emotions.map(emotion => {
    const angle = (emotion.percentage / 100) * 360;
    const seg = { ...emotion, startAngle: currentAngle, endAngle: currentAngle + angle };
    currentAngle += angle;
    return seg;
  });

  if (moodsLoading) {
    return (
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-violet-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Emotion Distribution
        </h3>
        <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Breakdown of your emotional states
        </p>
      </div>

      {totalEntries === 0 ? (
        <div className="text-center py-12">
          <div className="text-5xl mb-3">🌱</div>
          <p className="text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            No mood data yet. Start logging to see your distribution!
          </p>
        </div>
      ) : (
        <>
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Donut Chart */}
            <div className="relative flex-shrink-0">
              <svg width="240" height="240" viewBox="0 0 240 240" className="transform -rotate-90">
                <circle cx="120" cy="120" r="90" fill="none" stroke="#f1f5f9" strokeWidth="40" />
                {segments.map((seg, i) => (
                  <path
                    key={i}
                    d={describeArc(120, 120, 90, seg.startAngle, seg.endAngle)}
                    fill="none"
                    stroke={seg.fillColor}
                    strokeWidth="40"
                    className="transition-all duration-300 hover:opacity-80 cursor-pointer"
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-bold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {totalEntries}
                  </div>
                  <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    Total Entries
                  </div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex-1 space-y-3 w-full">
              {emotions.map((emotion, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors group">
                  <div className="flex items-center gap-3 flex-1">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${emotion.color} flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform`}>
                      {emotion.emoji}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-slate-800 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {emotion.label}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden max-w-[100px]">
                          <div className={`h-full bg-gradient-to-r ${emotion.color} rounded-full`} style={{ width: `${emotion.percentage}%` }} />
                        </div>
                        <span className="text-xs text-slate-500 font-medium min-w-[45px]" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                          {emotion.percentage}%
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    <div className="text-sm font-bold text-slate-700">{emotion.count}</div>
                    <div className="text-xs text-slate-500">entries</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Insight */}
          <div className="mt-6 p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <p className="text-sm font-medium text-slate-800 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Emotional Balance
                </p>
                <p className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  {positivePercent >= 60
                    ? `Positive emotions make up ${positivePercent}% of your entries. Great balance! 🌟`
                    : `Positive emotions make up ${positivePercent}% of your entries. Consider activities that lift your mood.`}
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default EmotionDistribution;