import React, { useState } from 'react';

const EmotionTrends = () => {
  const [timeRange, setTimeRange] = useState('week');

  // Mock data for the chart
  const weekData = [
    { day: 'Mon', mood: 7, label: '😊' },
    { day: 'Tue', mood: 6, label: '😌' },
    { day: 'Wed', mood: 8, label: '😊' },
    { day: 'Thu', mood: 5, label: '😐' },
    { day: 'Fri', mood: 7, label: '😊' },
    { day: 'Sat', mood: 9, label: '😄' },
    { day: 'Sun', mood: 8, label: '😊' },
  ];

  const maxMood = 10;
  const avgMood = (weekData.reduce((sum, d) => sum + d.mood, 0) / weekData.length).toFixed(1);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 
            className="text-xl font-semibold text-slate-800"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Emotion Trends
          </h3>
          <p 
            className="text-sm text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Your mood over time
          </p>
        </div>

        {/* Time range selector */}
        <div className="flex gap-2 bg-slate-100/50 p-1 rounded-xl">
          {['week', 'month', 'year'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                timeRange === range
                  ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 border border-blue-100">
          <div className="text-xs text-blue-600 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Average
          </div>
          <div className="text-2xl font-bold text-blue-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {avgMood}
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 border border-green-100">
          <div className="text-xs text-green-600 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Best Day
          </div>
          <div className="text-2xl font-bold text-green-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Sat
          </div>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-100">
          <div className="text-xs text-amber-600 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Entries
          </div>
          <div className="text-2xl font-bold text-amber-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            7
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-64 bg-gradient-to-b from-violet-50/30 to-transparent rounded-2xl p-4">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-slate-400 pr-2">
          {[10, 8, 6, 4, 2, 0].map((val) => (
            <span key={val} style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {val}
            </span>
          ))}
        </div>

        {/* Chart area */}
        <div className="ml-8 h-full flex items-end justify-between gap-2">
          {weekData.map((data, index) => {
            const height = (data.mood / maxMood) * 100;
            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                {/* Bar */}
                <div className="w-full flex flex-col items-center justify-end h-full relative group">
                  {/* Emoji tooltip */}
                  <div className="absolute -top-12 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-slate-200">
                    <div className="text-2xl mb-1">{data.label}</div>
                    <div className="text-xs font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      {data.mood}/10
                    </div>
                  </div>

                  {/* Animated bar */}
                  <div
                    className="w-full bg-gradient-to-t from-violet-500 to-pink-500 rounded-t-xl transition-all duration-500 hover:from-violet-600 hover:to-pink-600 cursor-pointer shadow-lg"
                    style={{
                      height: `${height}%`,
                      animation: `growBar 0.8s ease-out ${index * 0.1}s backwards`
                    }}
                  ></div>
                </div>

                {/* Day label */}
                <span 
                  className="text-xs text-slate-600 font-medium"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {data.day}
                </span>
              </div>
            );
          })}
        </div>

        {/* Grid lines */}
        <div className="absolute left-8 right-0 top-0 bottom-0 pointer-events-none">
          {[0, 20, 40, 60, 80, 100].map((percent) => (
            <div
              key={percent}
              className="absolute left-0 right-0 border-t border-slate-200/50"
              style={{ bottom: `${percent}%` }}
            ></div>
          ))}
        </div>
      </div>

      {/* Insight */}
      <div className="mt-4 p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
        <div className="flex items-start gap-3">
          <span className="text-2xl">💡</span>
          <div>
            <p 
              className="text-sm font-medium text-slate-800 mb-1"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Weekly Insight
            </p>
            <p 
              className="text-sm text-slate-600"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Your mood improved by 28% this week! Weekends seem to be your happiest times. 🌟
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes growBar {
          from {
            height: 0%;
            opacity: 0;
          }
          to {
            height: var(--bar-height);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default EmotionTrends;