import React, { useState } from 'react';

const MoodCalendar = ({ selectedDate, setSelectedDate, onDateClick }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Mock mood data for the calendar
  const moodData = {
    '2024-02-01': { emoji: '😊', intensity: 8, color: 'from-yellow-400 to-orange-400' },
    '2024-02-02': { emoji: '😌', intensity: 7, color: 'from-blue-400 to-cyan-400' },
    '2024-02-03': { emoji: '😊', intensity: 9, color: 'from-yellow-400 to-orange-400' },
    '2024-02-04': { emoji: '😐', intensity: 5, color: 'from-slate-400 to-slate-500' },
    '2024-02-05': { emoji: '😢', intensity: 4, color: 'from-indigo-400 to-purple-400' },
    '2024-02-06': { emoji: '😌', intensity: 7, color: 'from-blue-400 to-cyan-400' },
    '2024-02-07': { emoji: '😊', intensity: 8, color: 'from-yellow-400 to-orange-400' },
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

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const formatDateKey = (day) => {
    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    return `${year}-${month}-${dayStr}`;
  };

  const isToday = (day) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentMonth.getMonth() === today.getMonth() &&
      currentMonth.getFullYear() === today.getFullYear()
    );
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 
            className="text-2xl font-semibold text-slate-800"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h3>
          <p 
            className="text-sm text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Click any day to view or log mood
          </p>
        </div>

        {/* Month Navigation */}
        <div className="flex gap-2">
          <button
            onClick={previousMonth}
            className="p-3 hover:bg-violet-50 rounded-xl transition-all duration-300 hover:scale-105"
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
            className="p-3 hover:bg-violet-50 rounded-xl transition-all duration-300 hover:scale-105"
          >
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gradient-to-r from-violet-50/50 to-pink-50/50 rounded-2xl">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400"></div>
          <span className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Happy</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400"></div>
          <span className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Calm</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400"></div>
          <span className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Sad</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-slate-300 to-slate-400"></div>
          <span className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>No entry</span>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Week day headers */}
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center py-3 text-sm font-semibold text-slate-600"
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
          const mood = moodData[dateKey];
          const today = isToday(day);

          return (
            <button
              key={day}
              onClick={() => {
                setSelectedDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day));
                onDateClick();
              }}
              className={`aspect-square rounded-2xl transition-all duration-300 hover:scale-105 relative group ${
                today
                  ? 'ring-2 ring-violet-500 ring-offset-2'
                  : ''
              } ${
                mood
                  ? `bg-gradient-to-br ${mood.color} shadow-md hover:shadow-xl`
                  : 'bg-slate-100/50 hover:bg-slate-100 border border-slate-200/50'
              }`}
              style={{
                animation: `fadeIn 0.3s ease-out ${index * 0.01}s backwards`
              }}
            >
              {/* Day number */}
              <div className="absolute top-2 left-2 text-xs font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {day}
              </div>

              {/* Mood emoji */}
              {mood && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl group-hover:scale-125 transition-transform duration-300">
                    {mood.emoji}
                  </span>
                </div>
              )}

              {/* Hover tooltip */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-3 py-2 rounded-xl text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10 pointer-events-none">
                {mood ? `${mood.emoji} ${mood.intensity}/10` : 'No entry'}
              </div>

              {/* Intensity indicator dots */}
              {mood && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-0.5">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-1 h-1 rounded-full ${
                        i < Math.ceil(mood.intensity / 4) ? 'bg-white' : 'bg-white/30'
                      }`}
                    ></div>
                  ))}
                </div>
              )}

              {/* Today indicator */}
              {today && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-violet-500 rounded-full"></div>
              )}
            </button>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-6 border-t border-slate-200/50 grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {Object.keys(moodData).filter(k => k.startsWith(currentMonth.getFullYear() + '-' + String(currentMonth.getMonth() + 1).padStart(2, '0'))).length}
          </div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Days Logged
          </div>
        </div>
        <div>
          <div className="text-2xl font-bold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            7.2
          </div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Avg Mood
          </div>
        </div>
        <div>
          <div className="text-2xl" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            😊
          </div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Most Common
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default MoodCalendar;