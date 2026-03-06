import React, { useState } from 'react';

const TodaysSummary = ({ onLogMood }) => {
  const [todaysMoods] = useState([
    { time: '9:00 AM', emoji: '😊', mood: 'Happy', intensity: 7 },
    { time: '2:00 PM', emoji: '😌', mood: 'Calm', intensity: 8 },
    { time: '6:00 PM', emoji: '😴', mood: 'Tired', intensity: 6 },
  ]);

  const avgIntensity = todaysMoods.length > 0 
    ? (todaysMoods.reduce((sum, m) => sum + m.intensity, 0) / todaysMoods.length).toFixed(1)
    : 0;

  const dominantMood = todaysMoods.length > 0 ? todaysMoods[0] : null;

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 
            className="text-2xl font-semibold text-slate-800"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Today's Journey
          </h3>
          <p 
            className="text-sm text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <button
          onClick={onLogMood}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          <span className="text-xl">+</span>
          <span className="font-medium">Log Mood</span>
        </button>
      </div>

      {todaysMoods.length > 0 ? (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-4 border border-violet-100">
              <div className="text-xs text-violet-600 mb-2 uppercase tracking-wide" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Entries Today
              </div>
              <div className="text-3xl font-bold text-violet-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {todaysMoods.length}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 border border-blue-100">
              <div className="text-xs text-blue-600 mb-2 uppercase tracking-wide" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Avg Intensity
              </div>
              <div className="text-3xl font-bold text-blue-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {avgIntensity}
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-100">
              <div className="text-xs text-amber-600 mb-2 uppercase tracking-wide" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Dominant
              </div>
              <div className="text-3xl" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {dominantMood.emoji}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-3">
            <h4 
              className="text-sm font-semibold text-slate-700 mb-3"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Today's Timeline
            </h4>
            {todaysMoods.map((mood, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-gradient-to-r from-slate-50/50 to-white/50 rounded-2xl border border-slate-200/50 hover:border-violet-200 hover:shadow-md transition-all duration-300 group"
              >
                {/* Time */}
                <div className="text-center min-w-[70px]">
                  <div 
                    className="text-sm font-medium text-slate-700"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {mood.time}
                  </div>
                </div>

                {/* Mood Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-100 to-pink-100 flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-transform duration-300">
                  {mood.emoji}
                </div>

                {/* Mood Info */}
                <div className="flex-1">
                  <div 
                    className="font-semibold text-slate-800"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {mood.mood}
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"
                        style={{ width: `${(mood.intensity / 10) * 100}%` }}
                      ></div>
                    </div>
                    <span 
                      className="text-xs text-slate-500 font-medium min-w-[35px]"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {mood.intensity}/10
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <button className="p-2 hover:bg-violet-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100">
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        // Empty state
        <div className="text-center py-12">
          <div className="text-6xl mb-4 animate-float">🌅</div>
          <h4 
            className="text-xl font-medium text-slate-700 mb-2"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Start Your Day
          </h4>
          <p 
            className="text-slate-600 mb-6"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Take a moment to check in with yourself
          </p>
          <button
            onClick={onLogMood}
            className="px-8 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Log Your First Mood
          </button>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default TodaysSummary;