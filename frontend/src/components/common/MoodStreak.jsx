import React from 'react';

const MoodStreak = () => {
  const streakDays = 7;
  const bestStreak = 12;
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const completed = [true, true, true, true, true, true, true];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 
          className="text-xl font-semibold text-slate-800"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Your Streak
        </h3>
        <span className="text-2xl">🔥</span>
      </div>

      {/* Current Streak */}
      <div className="text-center mb-6">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-200 to-red-200 rounded-full blur-xl opacity-60"></div>
          <div className="relative bg-gradient-to-r from-orange-400 to-red-400 text-white rounded-full w-24 h-24 flex items-center justify-center mx-auto shadow-lg">
            <div>
              <div 
                className="text-4xl font-bold"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {streakDays}
              </div>
              <div 
                className="text-xs uppercase tracking-wide"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Days
              </div>
            </div>
          </div>
        </div>
        <p 
          className="text-sm text-slate-600 mt-3"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Amazing! Keep it up! 🎉
        </p>
      </div>

      {/* Week Progress */}
      <div className="space-y-2 mb-4">
        <p 
          className="text-xs font-medium text-slate-600 uppercase tracking-wide"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          This Week
        </p>
        <div className="flex justify-between gap-1">
          {weekDays.map((day, index) => (
            <div key={index} className="flex flex-col items-center gap-1">
              <span 
                className="text-xs text-slate-500"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {day}
              </span>
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                  completed[index]
                    ? 'bg-gradient-to-br from-green-400 to-emerald-500 text-white shadow-md scale-105'
                    : 'bg-slate-100 text-slate-300'
                }`}
              >
                {completed[index] ? '✓' : '○'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Best Streak */}
      <div className="pt-4 border-t border-slate-200/50 flex items-center justify-between">
        <span 
          className="text-sm text-slate-600"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          🏆 Best Streak
        </span>
        <span 
          className="text-lg font-bold bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          {bestStreak} days
        </span>
      </div>

      {/* Motivation */}
      <div className="mt-4 p-3 bg-gradient-to-r from-violet-50 to-pink-50 rounded-xl">
        <p 
          className="text-xs text-center text-slate-700"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          💪 Just 5 more days to beat your record!
        </p>
      </div>
    </div>
  );
};

export default MoodStreak;