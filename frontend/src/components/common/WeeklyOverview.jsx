import React from 'react';

const WeeklyOverview = () => {
  const emotionData = [
    { emoji: '😊', label: 'Happy', count: 12, percentage: 40, color: 'from-yellow-400 to-orange-400' },
    { emoji: '😌', label: 'Calm', count: 8, percentage: 27, color: 'from-blue-400 to-cyan-400' },
    { emoji: '😢', label: 'Sad', count: 5, percentage: 17, color: 'from-indigo-400 to-purple-400' },
    { emoji: '😰', label: 'Anxious', count: 3, percentage: 10, color: 'from-red-400 to-pink-400' },
    { emoji: '😴', label: 'Tired', count: 2, percentage: 6, color: 'from-slate-400 to-slate-500' },
  ];

  const dominantEmotion = emotionData[0];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="mb-6">
        <h3 
          className="text-xl font-semibold text-slate-800 mb-1"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Weekly Overview
        </h3>
        <p 
          className="text-sm text-slate-600"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Your emotional landscape
        </p>
      </div>

      {/* Dominant Emotion Circle */}
      <div className="mb-6 text-center">
        <div className="relative inline-block">
          {/* Outer ring animation */}
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full blur-xl opacity-60 animate-pulse-slow"></div>
          
          {/* Main circle */}
          <div className={`relative bg-gradient-to-br ${dominantEmotion.color} rounded-full w-32 h-32 flex items-center justify-center shadow-xl`}>
            <div className="text-center">
              <div className="text-5xl mb-1">{dominantEmotion.emoji}</div>
              <div 
                className="text-white text-sm font-medium"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {dominantEmotion.percentage}%
              </div>
            </div>
          </div>
        </div>
        <p 
          className="mt-3 text-sm font-medium text-slate-700"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Mostly {dominantEmotion.label}
        </p>
      </div>

      {/* Emotion Breakdown */}
      <div className="space-y-3">
        {emotionData.map((emotion, index) => (
          <div key={index} className="group">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">
                  {emotion.emoji}
                </span>
                <span 
                  className="text-sm font-medium text-slate-700"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {emotion.label}
                </span>
              </div>
              <span 
                className="text-xs text-slate-500"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {emotion.count} times
              </span>
            </div>
            
            {/* Progress bar */}
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${emotion.color} rounded-full transition-all duration-1000 ease-out`}
                style={{
                  width: `${emotion.percentage}%`,
                  animation: `growWidth 1s ease-out ${index * 0.1}s backwards`
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Card */}
      <div className="mt-6 p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
        <div className="flex items-start gap-3">
          <span className="text-2xl">📊</span>
          <div className="flex-1">
            <p 
              className="text-sm font-medium text-slate-800 mb-1"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Week Summary
            </p>
            <p 
              className="text-xs text-slate-600"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              You logged 30 mood entries this week. Your emotional balance is improving! 🌱
            </p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <button className="w-full mt-4 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl font-medium hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105">
        <span style={{ fontFamily: "'Quicksand', sans-serif" }}>
          View Detailed Report
        </span>
      </button>

      <style jsx>{`
        @keyframes growWidth {
          from {
            width: 0%;
            opacity: 0;
          }
          to {
            width: var(--target-width);
            opacity: 1;
          }
        }

        @keyframes pulseSlow {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }

        .animate-pulse-slow {
          animation: pulseSlow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default WeeklyOverview;