import React from 'react';

const InsightCards = ({ timeRange }) => {
  const insights = [
    {
      icon: '📈',
      title: 'Mood Improvement',
      value: '+23%',
      description: 'Your overall mood has improved compared to last month',
      color: 'from-green-50 to-emerald-50',
      valueColor: 'text-green-600',
      borderColor: 'border-green-200'
    },
    {
      icon: '⭐',
      title: 'Best Day',
      value: 'Saturday',
      description: 'You tend to feel happiest on weekends',
      color: 'from-amber-50 to-yellow-50',
      valueColor: 'text-amber-600',
      borderColor: 'border-amber-200'
    },
    {
      icon: '💪',
      title: 'Resilience Score',
      value: '8.4/10',
      description: 'Your emotional resilience is strong',
      color: 'from-violet-50 to-purple-50',
      valueColor: 'text-violet-600',
      borderColor: 'border-violet-200'
    },
    {
      icon: '🎯',
      title: 'Consistency',
      value: '87%',
      description: 'You logged your mood 26 out of 30 days',
      color: 'from-blue-50 to-cyan-50',
      valueColor: 'text-blue-600',
      borderColor: 'border-blue-200'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {insights.map((insight, index) => (
        <div
          key={index}
          className={`bg-gradient-to-br ${insight.color} rounded-2xl p-5 border ${insight.borderColor} hover:shadow-lg transition-all duration-300`}
          style={{
            animation: `slideIn 0.5s ease-out ${index * 0.1}s backwards`
          }}
        >
          <div className="flex items-start justify-between mb-3">
            <span className="text-3xl">{insight.icon}</span>
          </div>
          <div className={`text-3xl font-bold ${insight.valueColor} mb-1`} style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {insight.value}
          </div>
          <div className="text-sm font-semibold text-slate-800 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {insight.title}
          </div>
          <div className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {insight.description}
          </div>
        </div>
      ))}
      
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default InsightCards;