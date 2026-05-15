// src/components/analytics/EmotionHeatmap.jsx
import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';

const MOOD_EMOJI = {
  happy: '😊', excited: '🤩', calm: '😌',
  neutral: '😐', sad: '😢', anxious: '😰',
  angry: '😠', depressed: '😞',
};

const MOOD_SCORE = {
  happy: 8, excited: 9, calm: 7,
  neutral: 5, sad: 3, anxious: 4,
  angry: 2, depressed: 2,
};

const EmotionHeatmap = () => {
  const { moods } = useApp();
  const [hoveredDay, setHoveredDay] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Build a map of date → { intensity, emoji, mood } from real mood data
  const heatmapData = useMemo(() => {
    const map = {};
    (moods || []).forEach(m => {
      const dateKey = new Date(m.createdAt).toISOString().split('T')[0];
      if (!map[dateKey]) {
        map[dateKey] = { scores: [], moods: [] };
      }
      map[dateKey].scores.push(MOOD_SCORE[m.mood] || 5);
      map[dateKey].moods.push(m.mood);
    });

    // Average per day
    const result = {};
    Object.entries(map).forEach(([date, { scores, moods: moodList }]) => {
      const avgScore = Math.round(scores.reduce((s, v) => s + v, 0) / scores.length);
      const topMood = moodList.reduce((acc, m) => { acc[m] = (acc[m] || 0) + 1; return acc; }, {});
      const dominant = Object.entries(topMood).sort((a, b) => b[1] - a[1])[0][0];
      result[date] = {
        intensity: avgScore,
        emoji: MOOD_EMOJI[dominant] || '😐',
        mood: dominant.charAt(0).toUpperCase() + dominant.slice(1),
      };
    });
    return result;
  }, [moods]);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return {
      daysInMonth: new Date(year, month + 1, 0).getDate(),
      startingDayOfWeek: new Date(year, month, 1).getDay(),
    };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);

  const formatDateKey = (day) => {
    const y = currentMonth.getFullYear();
    const m = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const getIntensityColor = (intensity) => {
    if (!intensity) return 'bg-slate-100';
    if (intensity <= 3) return 'bg-red-200';
    if (intensity <= 5) return 'bg-orange-200';
    if (intensity <= 7) return 'bg-yellow-200';
    if (intensity <= 9) return 'bg-green-200';
    return 'bg-emerald-300';
  };

  // Real summary stats for this month
  const monthStats = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const monthEntries = Object.entries(heatmapData).filter(([date]) => {
      const d = new Date(date);
      return d.getFullYear() === year && d.getMonth() === month;
    });

    const daysTracked = monthEntries.length;
    const avgIntensity = daysTracked
      ? (monthEntries.reduce((s, [, v]) => s + v.intensity, 0) / daysTracked).toFixed(1)
      : '—';

    const moodCounts = {};
    monthEntries.forEach(([, v]) => { moodCounts[v.mood] = (moodCounts[v.mood] || 0) + 1; });
    const topMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0];
    const commonEmoji = topMood ? MOOD_EMOJI[topMood[0].toLowerCase()] || '😐' : '—';

    return { daysTracked, avgIntensity, commonEmoji };
  }, [heatmapData, currentMonth]);

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Emotion Heatmap
          </h3>
          <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
            className="p-2 hover:bg-violet-50 rounded-xl transition-all">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button onClick={() => setCurrentMonth(new Date())}
            className="px-4 py-2 bg-gradient-to-r from-violet-100 to-pink-100 text-violet-700 rounded-xl text-sm font-medium"
            style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Today
          </button>
          <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
            className="p-2 hover:bg-violet-50 rounded-xl transition-all">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mb-6 p-4 bg-gradient-to-r from-violet-50/50 to-pink-50/50 rounded-2xl flex-wrap">
        <span className="text-xs text-slate-600 font-medium" style={{ fontFamily: "'Quicksand', sans-serif" }}>Mood Score:</span>
        {[
          { color: 'bg-slate-100', label: 'None' },
          { color: 'bg-red-200',   label: '1-3' },
          { color: 'bg-orange-200',label: '4-5' },
          { color: 'bg-yellow-200',label: '6-7' },
          { color: 'bg-emerald-300',label: '8-10' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1">
            <div className={`w-5 h-5 rounded ${color} border border-slate-200`} />
            <span className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {weekDays.map(d => (
          <div key={d} className="text-center py-2 text-xs font-semibold text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {d}
          </div>
        ))}

        {Array.from({ length: startingDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square" />
        ))}

        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const dateKey = formatDateKey(day);
          const dayData = heatmapData[dateKey];
          const isToday = new Date().toISOString().split('T')[0] === dateKey;

          return (
            <div
              key={day}
              onMouseEnter={() => setHoveredDay(dateKey)}
              onMouseLeave={() => setHoveredDay(null)}
              className={`aspect-square rounded-lg ${getIntensityColor(dayData?.intensity)} border transition-all duration-300 hover:scale-110 cursor-pointer relative flex items-center justify-center
                ${isToday ? 'border-violet-400 border-2' : 'border-slate-200/50 hover:border-violet-400'}`}
            >
              <span className="text-xs font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {day}
              </span>

              {hoveredDay === dateKey && dayData && (
                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-3 py-2 rounded-xl text-xs whitespace-nowrap z-10 shadow-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{dayData.emoji}</span>
                    <div>
                      <div className="font-semibold" style={{ fontFamily: "'Quicksand', sans-serif" }}>{dayData.mood}</div>
                      <div className="text-slate-300" style={{ fontFamily: "'Quicksand', sans-serif" }}>{dayData.intensity}/10</div>
                    </div>
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Real Summary Stats */}
      <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/50">
        <div className="text-center">
          <div className="text-2xl font-bold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {monthStats.daysTracked}
          </div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Days Tracked</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {monthStats.avgIntensity}
          </div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Avg Score</div>
        </div>
        <div className="text-center">
          <div className="text-2xl">{monthStats.commonEmoji}</div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Most Common</div>
        </div>
      </div>
    </div>
  );
};

export default EmotionHeatmap;