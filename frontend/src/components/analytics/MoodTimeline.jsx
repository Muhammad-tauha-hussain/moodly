// src/components/analytics/MoodTimeline.jsx
import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';

const MOOD_SCORE = {
  happy: 8, excited: 9, calm: 7,
  neutral: 5, sad: 3, anxious: 4,
  angry: 2, depressed: 2,
};

const MOOD_EMOJI = {
  happy: '😊', excited: '🤩', calm: '😌',
  neutral: '😐', sad: '😢', anxious: '😰',
  angry: '😠', depressed: '😞',
};

const MoodTimeline = ({ timeRange }) => {
  const { moods, moodsLoading } = useApp();

  const { data, average, highest, lowest, trend, trendPercent } = useMemo(() => {
    if (!moods || moods.length === 0) return { data: [], average: 0, highest: 0, lowest: 0, trend: 'stable', trendPercent: '0' };

    const sorted = [...moods].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

    // Group by time bucket depending on timeRange
    const buckets = {};
    sorted.forEach(m => {
      const date = new Date(m.createdAt);
      let key;
      if (timeRange === 'week') {
        key = date.toLocaleDateString('en-US', { weekday: 'short' });
      } else if (timeRange === 'month') {
        const weekNum = Math.ceil(date.getDate() / 7);
        key = `Week ${weekNum}`;
      } else if (timeRange === 'year') {
        key = date.toLocaleDateString('en-US', { month: 'short' });
      } else {
        key = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      }

      if (!buckets[key]) buckets[key] = { scores: [], moods: [] };
      buckets[key].scores.push(MOOD_SCORE[m.mood] || 5);
      buckets[key].moods.push(m.mood);
    });

    const data = Object.entries(buckets).map(([label, { scores, moods }]) => {
      const avg = scores.reduce((s, v) => s + v, 0) / scores.length;
      const topMood = moods.reduce((acc, m) => {
        acc[m] = (acc[m] || 0) + 1;
        return acc;
      }, {});
      const dominantMood = Object.entries(topMood).sort((a, b) => b[1] - a[1])[0][0];
      return { label, value: Math.round(avg * 10) / 10, emoji: MOOD_EMOJI[dominantMood] || '😐' };
    });

    if (data.length === 0) return { data: [], average: 0, highest: 0, lowest: 0, trend: 'stable', trendPercent: '0' };

    const values = data.map(d => d.value);
    const average = (values.reduce((s, v) => s + v, 0) / values.length).toFixed(1);
    const highest = Math.max(...values).toFixed(1);
    const lowest  = Math.min(...values).toFixed(1);

    const half = Math.floor(data.length / 2);
    const firstAvg = data.slice(0, half).reduce((s, d) => s + d.value, 0) / (half || 1);
    const secondAvg = data.slice(half).reduce((s, d) => s + d.value, 0) / (data.slice(half).length || 1);
    const diff = secondAvg - firstAvg;
    const trend = diff > 0.2 ? 'improving' : diff < -0.2 ? 'declining' : 'stable';
    const trendPercent = firstAvg > 0 ? Math.abs(((diff) / firstAvg) * 100).toFixed(1) : '0';

    return { data, average, highest, lowest, trend, trendPercent };
  }, [moods, timeRange]);

  // SVG line chart
  const chartWidth = 600;
  const chartHeight = 200;
  const padding = 20;
  const effectiveW = chartWidth - padding * 2;
  const effectiveH = chartHeight - padding * 2;
  const maxVal = 10, minVal = 0;

  const points = data.map((d, i) => ({
    x: padding + (data.length > 1 ? (i / (data.length - 1)) * effectiveW : effectiveW / 2),
    y: padding + effectiveH - ((d.value - minVal) / (maxVal - minVal)) * effectiveH,
    ...d,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`).join(' ');
  const areaPath = points.length > 0 ? `
    M ${points[0].x},${chartHeight - padding}
    L ${points[0].x},${points[0].y}
    ${points.slice(1).map(p => `L ${p.x},${p.y}`).join(' ')}
    L ${points[points.length - 1].x},${chartHeight - padding} Z
  ` : '';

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
          Mood Timeline
        </h3>
        <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Track your emotional journey over time
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Average', value: average, color: 'from-blue-50 to-cyan-50 border-blue-100 text-blue-600' },
          { label: 'Peak',    value: highest, color: 'from-green-50 to-emerald-50 border-green-100 text-green-600' },
          { label: 'Lowest',  value: lowest,  color: 'from-amber-50 to-orange-50 border-amber-100 text-amber-600' },
        ].map(({ label, value, color }) => (
          <div key={label} className={`text-center p-3 bg-gradient-to-br ${color} rounded-xl border`}>
            <div className="text-2xl font-bold" style={{ fontFamily: "'Quicksand', sans-serif" }}>{value || '—'}</div>
            <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>{label}</div>
          </div>
        ))}
      </div>

      {data.length === 0 ? (
        <div className="text-center py-10">
          <div className="text-5xl mb-3">📈</div>
          <p className="text-slate-500 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            No data yet. Log your moods to see your timeline!
          </p>
        </div>
      ) : (
        <>
          {/* Chart */}
          <div className="relative bg-gradient-to-b from-violet-50/30 to-transparent rounded-2xl p-4 overflow-hidden">
            <svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none">
              <defs>
                <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#ec4899" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>

              {/* Grid lines */}
              {[0, 2, 4, 6, 8, 10].map(val => {
                const y = padding + effectiveH - ((val - minVal) / (maxVal - minVal)) * effectiveH;
                return (
                  <g key={val}>
                    <line x1={padding} y1={y} x2={chartWidth - padding} y2={y} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
                    <text x={padding - 5} y={y + 4} fontSize="10" fill="#94a3b8" textAnchor="end">{val}</text>
                  </g>
                );
              })}

              <path d={areaPath} fill="url(#areaGrad)" />
              <path d={linePath} fill="none" stroke="url(#lineGrad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

              {points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="6" fill="white" stroke="url(#lineGrad)" strokeWidth="3" />
              ))}
            </svg>

            {/* X labels */}
            <div className="flex justify-between mt-2 px-4">
              {data.map((d, i) => (
                <div key={i} className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  {d.label}
                </div>
              ))}
            </div>
          </div>

          {/* Trend */}
          <div className={`mt-6 p-4 rounded-2xl border ${
            trend === 'improving' ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
            : trend === 'declining' ? 'bg-gradient-to-r from-orange-50 to-red-50 border-orange-200'
            : 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200'
          }`}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{trend === 'improving' ? '📈' : trend === 'declining' ? '📉' : '➡️'}</span>
              <div>
                <p className="text-sm font-medium text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  {trend === 'improving' ? 'Trending Up' : trend === 'declining' ? 'Needs Attention' : 'Stable Mood'}
                </p>
                <p className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  {trend === 'improving'
                    ? `Your mood improved by ${trendPercent}% compared to earlier this period.`
                    : trend === 'declining'
                    ? `Your mood dipped by ${trendPercent}%. Consider reaching out for support.`
                    : 'Your mood has remained consistent throughout this period.'}
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MoodTimeline;