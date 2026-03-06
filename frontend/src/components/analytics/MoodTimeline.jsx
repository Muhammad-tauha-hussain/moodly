import React from 'react';

const MoodTimeline = ({ timeRange }) => {
  // Mock data - different data based on time range
  const timelineData = {
    week: [
      { label: 'Mon', value: 7, emoji: '😊' },
      { label: 'Tue', value: 6, emoji: '😌' },
      { label: 'Wed', value: 8, emoji: '😊' },
      { label: 'Thu', value: 5, emoji: '😐' },
      { label: 'Fri', value: 7, emoji: '😊' },
      { label: 'Sat', value: 9, emoji: '😄' },
      { label: 'Sun', value: 8, emoji: '😊' }
    ],
    month: [
      { label: 'Week 1', value: 7.2 },
      { label: 'Week 2', value: 6.5 },
      { label: 'Week 3', value: 7.8 },
      { label: 'Week 4', value: 8.1 }
    ],
    year: [
      { label: 'Jan', value: 6.5 },
      { label: 'Feb', value: 7.2 },
      { label: 'Mar', value: 7.8 },
      { label: 'Apr', value: 7.5 },
      { label: 'May', value: 8.1 },
      { label: 'Jun', value: 7.9 },
      { label: 'Jul', value: 8.3 },
      { label: 'Aug', value: 7.7 },
      { label: 'Sep', value: 8.0 },
      { label: 'Oct', value: 8.2 },
      { label: 'Nov', value: 7.9 },
      { label: 'Dec', value: 8.4 }
    ]
  };

  const data = timelineData[timeRange] || timelineData.month;
  const maxValue = 10;
  const minValue = 0;
  
  const average = (data.reduce((sum, d) => sum + d.value, 0) / data.length).toFixed(1);
  const highest = Math.max(...data.map(d => d.value)).toFixed(1);
  const lowest = Math.min(...data.map(d => d.value)).toFixed(1);

  // Calculate trend
  const firstHalf = data.slice(0, Math.floor(data.length / 2));
  const secondHalf = data.slice(Math.floor(data.length / 2));
  const firstAvg = firstHalf.reduce((sum, d) => sum + d.value, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((sum, d) => sum + d.value, 0) / secondHalf.length;
  const trend = secondAvg > firstAvg ? 'improving' : secondAvg < firstAvg ? 'declining' : 'stable';
  const trendPercentage = Math.abs(((secondAvg - firstAvg) / firstAvg) * 100).toFixed(1);

  // Generate SVG path for line chart
  const chartWidth = 600;
  const chartHeight = 200;
  const padding = 20;
  const effectiveWidth = chartWidth - padding * 2;
  const effectiveHeight = chartHeight - padding * 2;

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * effectiveWidth;
    const y = padding + effectiveHeight - ((d.value - minValue) / (maxValue - minValue)) * effectiveHeight;
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`).join(' ');
  
  // Area fill path
  const areaPath = `
    M ${points[0].x},${chartHeight - padding}
    L ${points[0].x},${points[0].y}
    ${points.slice(1).map(p => `L ${p.x},${p.y}`).join(' ')}
    L ${points[points.length - 1].x},${chartHeight - padding}
    Z
  `;

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="mb-6">
        <h3 
          className="text-xl font-semibold text-slate-800"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Mood Timeline
        </h3>
        <p 
          className="text-sm text-slate-600 mt-1"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Track your emotional journey over time
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
          <div 
            className="text-2xl font-bold text-blue-600"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {average}
          </div>
          <div 
            className="text-xs text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Average
          </div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
          <div 
            className="text-2xl font-bold text-green-600"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {highest}
          </div>
          <div 
            className="text-xs text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Peak
          </div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-100">
          <div 
            className="text-2xl font-bold text-amber-600"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {lowest}
          </div>
          <div 
            className="text-xs text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Lowest
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="relative bg-gradient-to-b from-violet-50/30 to-transparent rounded-2xl p-4 overflow-hidden">
        <svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none">
          {/* Grid lines */}
          {[0, 2, 4, 6, 8, 10].map((val) => {
            const y = padding + effectiveHeight - ((val - minValue) / (maxValue - minValue)) * effectiveHeight;
            return (
              <g key={val}>
                <line
                  x1={padding}
                  y1={y}
                  x2={chartWidth - padding}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x={padding - 10}
                  y={y + 4}
                  fontSize="10"
                  fill="#94a3b8"
                  textAnchor="end"
                  fontFamily="'Quicksand', sans-serif"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Area fill */}
          <path
            d={areaPath}
            fill="url(#gradient)"
            opacity="0.2"
            style={{
              animation: 'fillArea 1.5s ease-out backwards'
            }}
          />

          {/* Line */}
          <path
            d={linePath}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: 1000,
              strokeDashoffset: 1000,
              animation: 'drawLine 2s ease-out forwards'
            }}
          />

          {/* Data points */}
          {points.map((point, index) => (
            <g key={index}>
              <circle
                cx={point.x}
                cy={point.y}
                r="6"
                fill="white"
                stroke="url(#lineGradient)"
                strokeWidth="3"
                className="cursor-pointer hover:r-8 transition-all"
                style={{
                  animation: `popIn 0.5s ease-out ${index * 0.1 + 0.5}s backwards`
                }}
              />
              
              {/* Tooltip on hover */}
              <g className="opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                <rect
                  x={point.x - 30}
                  y={point.y - 50}
                  width="60"
                  height="35"
                  rx="8"
                  fill="white"
                  stroke="#e2e8f0"
                  strokeWidth="2"
                />
                <text
                  x={point.x}
                  y={point.y - 30}
                  fontSize="14"
                  fontWeight="bold"
                  fill="#1e293b"
                  textAnchor="middle"
                  fontFamily="'Quicksand', sans-serif"
                >
                  {point.value}
                </text>
                <text
                  x={point.x}
                  y={point.y - 18}
                  fontSize="10"
                  fill="#64748b"
                  textAnchor="middle"
                  fontFamily="'Quicksand', sans-serif"
                >
                  {point.emoji || point.label}
                </text>
              </g>
            </g>
          ))}

          {/* Gradients */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>

        {/* X-axis labels */}
        <div className="flex justify-between mt-2 px-4">
          {data.map((d, i) => (
            <div
              key={i}
              className="text-xs text-slate-500"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {d.label}
            </div>
          ))}
        </div>
      </div>

      {/* Trend Indicator */}
      <div className={`mt-6 p-4 rounded-2xl border ${
        trend === 'improving' 
          ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
          : trend === 'declining'
          ? 'bg-gradient-to-r from-orange-50 to-red-50 border-orange-200'
          : 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200'
      }`}>
        <div className="flex items-center gap-3">
          <span className="text-2xl">
            {trend === 'improving' ? '📈' : trend === 'declining' ? '📉' : '➡️'}
          </span>
          <div>
            <p 
              className="text-sm font-medium text-slate-800"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {trend === 'improving' ? 'Trending Up' : trend === 'declining' ? 'Needs Attention' : 'Stable Mood'}
            </p>
            <p 
              className="text-xs text-slate-600"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {trend === 'improving' 
                ? `Your mood has improved by ${trendPercentage}% compared to earlier this period.`
                : trend === 'declining'
                ? `Your mood has decreased by ${trendPercentage}%. Consider reaching out for support.`
                : 'Your mood has remained consistent throughout this period.'}
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes drawLine {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes fillArea {
          from {
            opacity: 0;
          }
          to {
            opacity: 0.2;
          }
        }

        @keyframes popIn {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default MoodTimeline;