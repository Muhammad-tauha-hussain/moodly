// src/components/mood-tracker/MoodCalendar.jsx
import React, { useState, useMemo } from 'react';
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

const MoodCalendar = ({ selectedDate, setSelectedDate, onDateClick }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const { moods } = useApp();

  // Build date → dominant mood map from real data
  const moodData = useMemo(() => {
    const map = {};
    (moods || []).forEach(m => {
      const dateKey = new Date(m.createdAt).toISOString().split('T')[0];
      if (!map[dateKey]) map[dateKey] = { moods: [], scores: [] };
      map[dateKey].moods.push(m.mood);
      map[dateKey].scores.push(MOOD_SCORE[m.mood] || 5);
    });

    const result = {};
    Object.entries(map).forEach(([date, { moods: moodList, scores }]) => {
      const counts = {};
      moodList.forEach(m => { counts[m] = (counts[m] || 0) + 1; });
      const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
      const avgScore = Math.round(scores.reduce((s, v) => s + v, 0) / scores.length);
      const config = MOOD_CONFIG[dominant] || { emoji: '😐', color: 'from-slate-400 to-slate-500' };
      result[date] = { ...config, intensity: avgScore, count: moodList.length };
    });
    return result;
  }, [moods]);

  // Summary for current month
  const monthSummary = useMemo(() => {
    const y = currentMonth.getFullYear();
    const m = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const prefix = `${y}-${m}`;
    const monthEntries = Object.entries(moodData).filter(([k]) => k.startsWith(prefix));
    const daysLogged = monthEntries.length;
    const avgScore = daysLogged
      ? (monthEntries.reduce((s, [, v]) => s + v.intensity, 0) / daysLogged).toFixed(1)
      : '—';
    const topEmoji = daysLogged
      ? monthEntries.sort((a, b) => b[1].count - a[1].count)[0][1].emoji
      : '—';
    return { daysLogged, avgScore, topEmoji };
  }, [moodData, currentMonth]);

  const getDaysInMonth = (date) => ({
    daysInMonth: new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(),
    startingDayOfWeek: new Date(date.getFullYear(), date.getMonth(), 1).getDay(),
  });

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);

  const formatDateKey = (day) => {
    const y = currentMonth.getFullYear();
    const m = String(currentMonth.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}-${String(day).padStart(2, '0')}`;
  };

  const isToday = (day) => {
    const today = new Date();
    return day === today.getDate()
      && currentMonth.getMonth() === today.getMonth()
      && currentMonth.getFullYear() === today.getFullYear();
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h3>
          <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Click any day to view or log mood
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
            className="p-3 hover:bg-violet-50 rounded-xl transition-all hover:scale-105">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button onClick={() => setCurrentMonth(new Date())}
            className="px-4 py-2 bg-gradient-to-r from-violet-100 to-pink-100 text-violet-700 rounded-xl hover:shadow-md text-sm font-medium"
            style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Today
          </button>
          <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
            className="p-3 hover:bg-violet-50 rounded-xl transition-all hover:scale-105">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gradient-to-r from-violet-50/50 to-pink-50/50 rounded-2xl">
        {Object.entries(MOOD_CONFIG).slice(0, 5).map(([mood, { emoji, color }]) => (
          <div key={mood} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${color}`} />
            <span className="text-xs text-slate-600 capitalize" style={{ fontFamily: "'Quicksand', sans-serif" }}>{mood}</span>
          </div>
        ))}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-slate-200" />
          <span className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>No entry</span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-2">
        {weekDays.map(d => (
          <div key={d} className="text-center py-3 text-sm font-semibold text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {d}
          </div>
        ))}

        {Array.from({ length: startingDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square" />
        ))}

        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const dateKey = formatDateKey(day);
          const mood = moodData[dateKey];
          const today = isToday(day);

          return (
            <button
              key={day}
              onClick={() => {
                setSelectedDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day));
                onDateClick();
              }}
              className={`aspect-square rounded-2xl transition-all duration-300 hover:scale-105 relative group
                ${today ? 'ring-2 ring-violet-500 ring-offset-2' : ''}
                ${mood
                  ? `bg-gradient-to-br ${mood.color} shadow-md hover:shadow-xl`
                  : 'bg-slate-100/50 hover:bg-slate-100 border border-slate-200/50'
                }`}
              style={{ animation: `fadeIn 0.3s ease-out ${index * 0.01}s backwards` }}
            >
              <div className="absolute top-2 left-2 text-xs font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {day}
              </div>

              {mood && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl group-hover:scale-125 transition-transform duration-300">{mood.emoji}</span>
                </div>
              )}

              {/* Hover tooltip */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-3 py-2 rounded-xl text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                {mood ? `${mood.emoji} ${mood.intensity}/10 (${mood.count} ${mood.count === 1 ? 'entry' : 'entries'})` : 'No entry — click to add'}
              </div>

              {/* Intensity dots */}
              {mood && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-0.5">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className={`w-1 h-1 rounded-full ${i < Math.ceil(mood.intensity / 4) ? 'bg-white' : 'bg-white/30'}`} />
                  ))}
                </div>
              )}

              {today && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-violet-500 rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Real Month Summary */}
      <div className="mt-6 pt-6 border-t border-slate-200/50 grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {monthSummary.daysLogged}
          </div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Days Logged</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {monthSummary.avgScore}
          </div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Avg Score</div>
        </div>
        <div>
          <div className="text-2xl">{monthSummary.topEmoji}</div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Most Common</div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity:0; transform:scale(0.9); }
          to { opacity:1; transform:scale(1); }
        }
      `}</style>
    </div>
  );
};

export default MoodCalendar;