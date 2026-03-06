import React, { useState } from 'react';

const EmotionHeatmap = ({ timeRange }) => {
  const [hoveredDay, setHoveredDay] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Mock heatmap data (intensity from 0-10)
  const heatmapData = {
    '2024-02-01': { intensity: 8, emoji: '😊', mood: 'Happy' },
    '2024-02-02': { intensity: 7, emoji: '😌', mood: 'Calm' },
    '2024-02-03': { intensity: 9, emoji: '😄', mood: 'Excited' },
    '2024-02-04': { intensity: 5, emoji: '😐', mood: 'Neutral' },
    '2024-02-05': { intensity: 4, emoji: '😢', mood: 'Sad' },
    '2024-02-06': { intensity: 7, emoji: '😌', mood: 'Calm' },
    '2024-02-07': { intensity: 8, emoji: '😊', mood: 'Happy' },
    '2024-02-08': { intensity: 6, emoji: '😊', mood: 'Happy' },
    '2024-02-09': { intensity: 8, emoji: '😊', mood: 'Happy' },
    '2024-02-10': { intensity: 7, emoji: '😌', mood: 'Calm' },
    '2024-02-11': { intensity: 9, emoji: '😄', mood: 'Excited' },
    '2024-02-12': { intensity: 6, emoji: '😊', mood: 'Happy' },
    '2024-02-13': { intensity: 8, emoji: '😊', mood: 'Happy' },
    '2024-02-14': { intensity: 10, emoji: '😍', mood: 'Loved' },
    '2024-02-15': { intensity: 7, emoji: '😌', mood: 'Calm' },
    '2024-02-16': { intensity: 5, emoji: '😐', mood: 'Neutral' },
    '2024-02-17': { intensity: 6, emoji: '😊', mood: 'Happy' },
    '2024-02-18': { intensity: 8, emoji: '😊', mood: 'Happy' },
    '2024-02-19': { intensity: 7, emoji: '😌', mood: 'Calm' },
    '2024-02-20': { intensity: 9, emoji: '😄', mood: 'Excited' },
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);

  const formatDateKey = (day) => {
    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    return `${year}-${month}-${dayStr}`;
  };

  const getIntensityColor = (intensity) => {
    if (!intensity) return 'bg-slate-100';
    if (intensity <= 3) return 'bg-red-200';
    if (intensity <= 5) return 'bg-orange-200';
    if (intensity <= 7) return 'bg-yellow-200';
    if (intensity <= 9) return 'bg-green-200';
    return 'bg-emerald-300';
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 
            className="text-xl font-semibold text-slate-800"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Emotion Heatmap
          </h3>
          <p 
            className="text-sm text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>

        {/* Month Navigation */}
        <div className="flex gap-2">
          <button
            onClick={previousMonth}
            className="p-2 hover:bg-violet-50 rounded-xl transition-all duration-300"
          >
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setCurrentMonth(new Date())}
            className="px-4 py-2 bg-gradient-to-r from-violet-100 to-pink-100 text-violet-700 rounded-xl hover:shadow-md transition-all duration-300 text-sm font-medium"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Today
          </button>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-violet-50 rounded-xl transition-all duration-300"
          >
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mb-6 p-4 bg-gradient-to-r from-violet-50/50 to-pink-50/50 rounded-2xl">
        <span 
          className="text-xs text-slate-600 font-medium"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Intensity:
        </span>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-slate-100 border border-slate-200"></div>
          <span className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>None</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-red-200"></div>
          <span className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>Low</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-yellow-200"></div>
          <span className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-emerald-300"></div>
          <span className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>High</span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {/* Week day headers */}
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center py-2 text-xs font-semibold text-slate-600"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {day}
          </div>
        ))}

        {/* Empty cells for days before month starts */}
        {Array.from({ length: startingDayOfWeek }).map((_, index) => (
          <div key={`empty-${index}`} className="aspect-square"></div>
        ))}

        {/* Calendar days */}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const dateKey = formatDateKey(day);
          const dayData = heatmapData[dateKey];
          const intensity = dayData?.intensity || 0;

          return (
            <div
              key={day}
              onMouseEnter={() => setHoveredDay(dateKey)}
              onMouseLeave={() => setHoveredDay(null)}
              className={`aspect-square rounded-lg ${getIntensityColor(intensity)} border border-slate-200/50 hover:border-violet-400 transition-all duration-300 hover:scale-110 cursor-pointer relative group flex items-center justify-center`}
              style={{
                animation: `fadeIn 0.3s ease-out ${index * 0.01}s backwards`
              }}
            >
              {/* Day number */}
              <span 
                className="text-xs font-medium text-slate-700"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {day}
              </span>

              {/* Hover tooltip */}
              {hoveredDay === dateKey && dayData && (
                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-3 py-2 rounded-xl text-xs whitespace-nowrap z-10 shadow-lg animate-scale-in">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{dayData.emoji}</span>
                    <div>
                      <div className="font-semibold" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {dayData.mood}
                      </div>
                      <div className="text-slate-300" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {dayData.intensity}/10
                      </div>
                    </div>
                  </div>
                  {/* Arrow */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/50">
        <div className="text-center">
          <div 
            className="text-2xl font-bold text-slate-800"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            20
          </div>
          <div 
            className="text-xs text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Days Tracked
          </div>
        </div>
        <div className="text-center">
          <div 
            className="text-2xl font-bold text-green-600"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            7.4
          </div>
          <div 
            className="text-xs text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Avg Intensity
          </div>
        </div>
        <div className="text-center">
          <div 
            className="text-2xl"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            😊
          </div>
          <div 
            className="text-xs text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Most Common
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9) translateX(-50%);
          }
          to {
            opacity: 1;
            transform: scale(1) translateX(-50%);
          }
        }

        .animate-scale-in {
          animation: scaleIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
};

export default EmotionHeatmap;