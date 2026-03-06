import React from 'react';

const ActivityCorrelation = ({ timeRange }) => {
  const activities = [
    { name: 'Exercise', impact: 8.5, count: 24, trend: 'positive', icon: '🏃', color: 'from-green-400 to-emerald-400' },
    { name: 'Meditation', impact: 8.2, count: 18, trend: 'positive', icon: '🧘', color: 'from-blue-400 to-cyan-400' },
    { name: 'Social Time', impact: 7.8, count: 32, trend: 'positive', icon: '👥', color: 'from-purple-400 to-pink-400' },
    { name: 'Creative Work', impact: 7.5, count: 15, trend: 'positive', icon: '🎨', color: 'from-violet-400 to-purple-400' },
    { name: 'Sleep (8+ hrs)', impact: 7.2, count: 20, trend: 'positive', icon: '😴', color: 'from-indigo-400 to-blue-400' },
    { name: 'Work Tasks', impact: 5.5, count: 45, trend: 'neutral', icon: '💼', color: 'from-slate-400 to-gray-400' },
    { name: 'Social Media', impact: 4.2, count: 38, trend: 'negative', icon: '📱', color: 'from-orange-400 to-red-400' },
    { name: 'Poor Sleep', impact: 3.8, count: 12, trend: 'negative', icon: '😪', color: 'from-red-500 to-pink-500' },
  ];

  const maxImpact = 10;
  const positiveActivities = activities.filter(a => a.impact >= 7);
  const negativeActivities = activities.filter(a => a.impact < 5);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="mb-6">
        <h3 
          className="text-xl font-semibold text-slate-800"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Activity Correlation
        </h3>
        <p 
          className="text-sm text-slate-600 mt-1"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          How different activities affect your mood
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">✨</span>
            <span 
              className="text-xs font-semibold text-green-700 uppercase tracking-wide"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Mood Boosters
            </span>
          </div>
          <div 
            className="text-2xl font-bold text-green-600"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {positiveActivities.length}
          </div>
          <div 
            className="text-xs text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Activities that lift your spirits
          </div>
        </div>

        <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border border-orange-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">⚠️</span>
            <span 
              className="text-xs font-semibold text-orange-700 uppercase tracking-wide"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Watch Out For
            </span>
          </div>
          <div 
            className="text-2xl font-bold text-orange-600"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {negativeActivities.length}
          </div>
          <div 
            className="text-xs text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Activities that drain energy
          </div>
        </div>
      </div>

      {/* Activity List with Bars */}
      <div className="space-y-3">
        {activities.map((activity, index) => {
          const barWidth = (activity.impact / maxImpact) * 100;
          const isPositive = activity.trend === 'positive';
          const isNegative = activity.trend === 'negative';

          return (
            <div
              key={index}
              className="group"
              style={{
                animation: `slideIn 0.5s ease-out ${index * 0.05}s backwards`
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activity.color} flex items-center justify-center text-xl shadow-sm flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  {activity.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span 
                      className="font-semibold text-slate-800 text-sm"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {activity.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span 
                        className="text-xs text-slate-500"
                        style={{ fontFamily: "'Quicksand', sans-serif" }}
                      >
                        {activity.count}x
                      </span>
                      <span 
                        className={`text-sm font-bold ${
                          isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-slate-600'
                        }`}
                        style={{ fontFamily: "'Quicksand', sans-serif" }}
                      >
                        {activity.impact}/10
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${activity.color} rounded-full transition-all duration-1000 relative overflow-hidden`}
                      style={{
                        width: `${barWidth}%`,
                        animation: `growBar 1.2s ease-out ${index * 0.05}s backwards`
                      }}
                    >
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Insights */}
      <div className="mt-6 space-y-3">
        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200">
          <div className="flex items-start gap-3">
            <span className="text-xl">💡</span>
            <div>
              <p 
                className="text-sm font-medium text-slate-800 mb-1"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Top Mood Booster
              </p>
              <p 
                className="text-xs text-slate-600"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                <strong>Exercise</strong> consistently improves your mood by 8.5/10. Try to maintain your routine!
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl border border-orange-200">
          <div className="flex items-start gap-3">
            <span className="text-xl">⚡</span>
            <div>
              <p 
                className="text-sm font-medium text-slate-800 mb-1"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Recommendation
              </p>
              <p 
                className="text-xs text-slate-600"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Consider reducing <strong>Social Media</strong> time. It correlates with lower mood scores (4.2/10).
              </p>
            </div>
          </div>
        </div>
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

        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        .animate-shine {
          animation: shine 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default ActivityCorrelation;