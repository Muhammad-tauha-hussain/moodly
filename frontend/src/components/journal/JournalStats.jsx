import React from 'react';

const JournalStats = () => {
  const stats = [
    {
      icon: '📝',
      label: 'Total Entries',
      value: '42',
      subtext: 'This month',
      color: 'from-violet-400 to-purple-400',
      bgColor: 'from-violet-50 to-purple-50',
      borderColor: 'border-violet-200'
    },
    {
      icon: '🔥',
      label: 'Current Streak',
      value: '12',
      subtext: 'Days in a row',
      color: 'from-orange-400 to-red-400',
      bgColor: 'from-orange-50 to-red-50',
      borderColor: 'border-orange-200'
    },
    {
      icon: '✍️',
      label: 'Words Written',
      value: '8.4k',
      subtext: 'Total words',
      color: 'from-blue-400 to-cyan-400',
      bgColor: 'from-blue-50 to-cyan-50',
      borderColor: 'border-blue-200'
    },
    {
      icon: '⏱️',
      label: 'Avg Time',
      value: '8 min',
      subtext: 'Per entry',
      color: 'from-emerald-400 to-teal-400',
      bgColor: 'from-emerald-50 to-teal-50',
      borderColor: 'border-emerald-200'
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
          Your Writing Journey
        </h3>
        <p 
          className="text-sm text-slate-600 mt-1"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Track your reflection habits
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`p-4 bg-gradient-to-br ${stat.bgColor} rounded-2xl border ${stat.borderColor} hover:shadow-md transition-all duration-300 group cursor-pointer`}
            style={{
              animation: `slideIn 0.5s ease-out ${index * 0.1}s backwards`
            }}
          >
            <div className="flex flex-col items-center text-center">
              <div className={`text-4xl mb-2 group-hover:scale-110 transition-transform duration-300`}>
                {stat.icon}
              </div>
              <div 
                className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {stat.value}
              </div>
              <div 
                className="text-xs font-semibold text-slate-700 mt-1"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {stat.label}
              </div>
              <div 
                className="text-xs text-slate-500 mt-0.5"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {stat.subtext}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Section */}
      <div className="mt-6 pt-6 border-t border-slate-200/50">
        <div className="flex items-center justify-between mb-3">
          <span 
            className="text-sm font-semibold text-slate-700"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Monthly Goal: 30 entries
          </span>
          <span 
            className="text-sm font-bold text-violet-600"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            42/30 🎉
          </span>
        </div>
        <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full transition-all duration-1000"
            style={{ width: '100%' }}
          ></div>
        </div>
        <p 
          className="text-xs text-slate-600 mt-2 text-center"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Amazing! You've exceeded your goal! 🌟
        </p>
      </div>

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

export default JournalStats;