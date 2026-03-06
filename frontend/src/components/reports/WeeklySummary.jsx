import React from 'react';

const WeeklySummary = () => {
  const currentWeek = {
    startDate: 'Feb 4',
    endDate: 'Feb 10',
    dominantEmotion: { emoji: '😊', label: 'Happy', percentage: 45 },
    averageMood: 7.8,
    improvementScore: 15,
    totalEntries: 42,
    streak: 7,
    highlights: [
      { icon: '🌟', text: 'Maintained daily logging streak', color: 'from-amber-400 to-yellow-400' },
      { icon: '💪', text: 'Mood improved by 15% from last week', color: 'from-green-400 to-emerald-400' },
      { icon: '🎯', text: 'Exercise 5x boosted your happiness', color: 'from-blue-400 to-cyan-400' },
    ],
    moodBreakdown: [
      { emoji: '😊', label: 'Happy', count: 19, color: 'from-yellow-400 to-orange-400' },
      { emoji: '😌', label: 'Calm', count: 12, color: 'from-blue-400 to-cyan-400' },
      { emoji: '😐', label: 'Neutral', count: 7, color: 'from-slate-400 to-slate-500' },
      { emoji: '😢', label: 'Sad', count: 4, color: 'from-indigo-400 to-purple-400' },
    ]
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 
            className="text-2xl font-semibold text-slate-800"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            This Week's Summary
          </h3>
          <p 
            className="text-sm text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {currentWeek.startDate} - {currentWeek.endDate}, 2024
          </p>
        </div>
        <div className="text-5xl animate-float">
          {currentWeek.dominantEmotion.emoji}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl border border-violet-200">
          <div className="text-3xl font-bold text-violet-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {currentWeek.averageMood}
          </div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Avg Mood
          </div>
        </div>

        <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200">
          <div className="text-3xl font-bold text-green-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            +{currentWeek.improvementScore}%
          </div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Improvement
          </div>
        </div>

        <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-200">
          <div className="text-3xl font-bold text-blue-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {currentWeek.totalEntries}
          </div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Total Entries
          </div>
        </div>

        <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border border-orange-200">
          <div className="text-3xl font-bold text-orange-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {currentWeek.streak}
          </div>
          <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Day Streak
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Highlights */}
        <div>
          <h4 
            className="text-sm font-semibold text-slate-700 mb-3"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Weekly Highlights ✨
          </h4>
          <div className="space-y-3">
            {currentWeek.highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-gradient-to-r from-slate-50 to-white rounded-xl border border-slate-200/50 hover:shadow-md transition-all duration-300"
                style={{
                  animation: `slideIn 0.5s ease-out ${index * 0.1}s backwards`
                }}
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${highlight.color} flex items-center justify-center text-xl shadow-sm flex-shrink-0`}>
                  {highlight.icon}
                </div>
                <p 
                  className="text-sm text-slate-700 mt-2"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {highlight.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mood Breakdown */}
        <div>
          <h4 
            className="text-sm font-semibold text-slate-700 mb-3"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Mood Breakdown
          </h4>
          <div className="space-y-3">
            {currentWeek.moodBreakdown.map((mood, index) => (
              <div
                key={index}
                className="flex items-center gap-3"
                style={{
                  animation: `slideIn 0.5s ease-out ${index * 0.1}s backwards`
                }}
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${mood.color} flex items-center justify-center text-xl shadow-sm`}>
                  {mood.emoji}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span 
                      className="text-sm font-medium text-slate-700"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {mood.label}
                    </span>
                    <span 
                      className="text-sm font-bold text-slate-600"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {mood.count}
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${mood.color} rounded-full transition-all duration-1000`}
                      style={{
                        width: `${(mood.count / currentWeek.totalEntries) * 100}%`,
                        animation: `growBar 1s ease-out ${index * 0.1}s backwards`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action */}
      <div className="mt-6 pt-6 border-t border-slate-200/50">
        <button className="w-full py-3 bg-gradient-to-r from-violet-100 to-pink-100 text-violet-700 rounded-2xl font-medium hover:shadow-md transition-all duration-300 hover:scale-105">
          <span style={{ fontFamily: "'Quicksand', sans-serif" }}>
            📊 Generate Full Weekly Report
          </span>
        </button>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes growBar {
          from {
            width: 0%;
          }
          to {
            width: var(--target-width);
          }
        }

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

export default WeeklySummary;