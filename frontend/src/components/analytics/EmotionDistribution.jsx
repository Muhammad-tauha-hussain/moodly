import React from 'react';

const EmotionDistribution = ({ timeRange }) => {
  const emotions = [
    { emoji: '😊', label: 'Happy', count: 45, percentage: 35, color: 'from-yellow-400 to-orange-400', fillColor: '#fb923c' },
    { emoji: '😌', label: 'Calm', count: 32, percentage: 25, color: 'from-blue-400 to-cyan-400', fillColor: '#22d3ee' },
    { emoji: '😢', label: 'Sad', count: 20, percentage: 16, color: 'from-indigo-400 to-purple-400', fillColor: '#a78bfa' },
    { emoji: '😰', label: 'Anxious', count: 15, percentage: 12, color: 'from-red-400 to-pink-400', fillColor: '#f472b6' },
    { emoji: '😴', label: 'Tired', count: 10, percentage: 8, color: 'from-slate-400 to-slate-500', fillColor: '#94a3b8' },
    { emoji: '😠', label: 'Angry', count: 6, percentage: 4, color: 'from-orange-500 to-red-500', fillColor: '#ef4444' },
  ];

  const totalEntries = emotions.reduce((sum, e) => sum + e.count, 0);

  // Calculate donut chart segments
  let currentAngle = -90; // Start from top
  const segments = emotions.map(emotion => {
    const angle = (emotion.percentage / 100) * 360;
    const segment = {
      ...emotion,
      startAngle: currentAngle,
      endAngle: currentAngle + angle
    };
    currentAngle += angle;
    return segment;
  });

  const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
    const angleInRadians = (angleInDegrees * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians)
    };
  };

  const describeArc = (x, y, radius, startAngle, endAngle) => {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return [
      'M', start.x, start.y,
      'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y
    ].join(' ');
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="mb-6">
        <h3 
          className="text-xl font-semibold text-slate-800"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Emotion Distribution
        </h3>
        <p 
          className="text-sm text-slate-600 mt-1"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Breakdown of your emotional states
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Donut Chart */}
        <div className="relative flex-shrink-0">
          <svg width="240" height="240" viewBox="0 0 240 240" className="transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="120"
              cy="120"
              r="90"
              fill="none"
              stroke="#f1f5f9"
              strokeWidth="40"
            />
            
            {/* Emotion segments */}
            {segments.map((segment, index) => (
              <path
                key={index}
                d={describeArc(120, 120, 90, segment.startAngle, segment.endAngle)}
                fill="none"
                stroke={segment.fillColor}
                strokeWidth="40"
                className="transition-all duration-300 hover:opacity-80 cursor-pointer"
                style={{
                  animation: `drawSegment 1s ease-out ${index * 0.1}s backwards`
                }}
              />
            ))}
          </svg>

          {/* Center text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div 
                className="text-4xl font-bold text-slate-800"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {totalEntries}
              </div>
              <div 
                className="text-sm text-slate-600"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Total Entries
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-3 w-full">
          {emotions.map((emotion, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group"
              style={{
                animation: `slideIn 0.5s ease-out ${index * 0.1}s backwards`
              }}
            >
              <div className="flex items-center gap-3 flex-1">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${emotion.color} flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  {emotion.emoji}
                </div>
                <div className="flex-1">
                  <div 
                    className="font-semibold text-slate-800 text-sm"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {emotion.label}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden max-w-[100px]">
                      <div
                        className={`h-full bg-gradient-to-r ${emotion.color} rounded-full transition-all duration-1000`}
                        style={{
                          width: `${emotion.percentage}%`,
                          animation: `growWidth 1s ease-out ${index * 0.1}s backwards`
                        }}
                      ></div>
                    </div>
                    <span 
                      className="text-xs text-slate-500 font-medium min-w-[45px]"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {emotion.percentage}%
                    </span>
                  </div>
                </div>
              </div>
              <div 
                className="text-right"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                <div className="text-sm font-bold text-slate-700">{emotion.count}</div>
                <div className="text-xs text-slate-500">entries</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insight */}
      <div className="mt-6 p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
        <div className="flex items-start gap-3">
          <span className="text-2xl">💡</span>
          <div>
            <p 
              className="text-sm font-medium text-slate-800 mb-1"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Emotional Balance
            </p>
            <p 
              className="text-xs text-slate-600"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Your emotional range is healthy! Positive emotions make up 60% of your entries this month.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes growWidth {
          from {
            width: 0%;
          }
          to {
            width: var(--target-width);
          }
        }

        @keyframes drawSegment {
          from {
            stroke-dasharray: 1000;
            stroke-dashoffset: 1000;
          }
          to {
            stroke-dasharray: 1000;
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default EmotionDistribution;