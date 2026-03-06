import React from 'react';

const MoodInsights = () => {
  const insights = [
    {
      icon: '💡',
      title: 'Peak Energy Time',
      description: 'You feel most energized around 2-3 PM',
      color: 'from-yellow-50 to-amber-50',
      borderColor: 'border-yellow-200'
    },
    {
      icon: '🌟',
      title: 'Mood Pattern',
      description: 'Mornings tend to be your calmest moments',
      color: 'from-blue-50 to-cyan-50',
      borderColor: 'border-blue-200'
    },
    {
      icon: '🎯',
      title: 'Suggestion',
      description: 'Consider journaling before bed to process your day',
      color: 'from-violet-50 to-purple-50',
      borderColor: 'border-violet-200'
    }
  ];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="mb-6">
        <h3 
          className="text-xl font-semibold text-slate-800"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Quick Insights
        </h3>
        <p 
          className="text-sm text-slate-600 mt-1"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Patterns we've noticed
        </p>
      </div>

      {/* Insights */}
      <div className="space-y-3">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={`p-4 bg-gradient-to-br ${insight.color} rounded-2xl border ${insight.borderColor} hover:shadow-md transition-all duration-300`}
            style={{
              animation: `slideIn 0.5s ease-out ${index * 0.1}s backwards`
            }}
          >
            <div className="flex items-start gap-3">
              <div className="text-2xl flex-shrink-0">
                {insight.icon}
              </div>
              <div className="flex-1">
                <h4 
                  className="font-semibold text-slate-800 text-sm mb-1"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {insight.title}
                </h4>
                <p 
                  className="text-xs text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {insight.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action */}
      <div className="mt-6 pt-6 border-t border-slate-200/50">
        <button className="w-full py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl font-medium hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105">
          <span style={{ fontFamily: "'Quicksand', sans-serif" }}>
            View Detailed Analytics
          </span>
        </button>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

export default MoodInsights;