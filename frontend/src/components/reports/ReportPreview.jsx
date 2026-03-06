import React, { useState } from 'react';

const ReportPreview = ({ report, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = ['overview', 'trends', 'insights', 'recommendations'];

  const mockChartData = {
    weeklyMoods: [
      { day: 'Mon', value: 7 },
      { day: 'Tue', value: 6 },
      { day: 'Wed', value: 8 },
      { day: 'Thu', value: 5 },
      { day: 'Fri', value: 7 },
      { day: 'Sat', value: 9 },
      { day: 'Sun', value: 8 }
    ],
    insights: [
      {
        icon: '🌟',
        title: 'Peak Performance Days',
        description: 'Your mood is consistently higher on weekends, averaging 8.5/10 compared to 6.8/10 on weekdays.',
        color: 'from-amber-50 to-yellow-50',
        borderColor: 'border-amber-200'
      },
      {
        icon: '💪',
        title: 'Mood Boosters',
        description: 'Exercise and meditation sessions showed the strongest positive correlation with improved mood (8.5/10 impact).',
        color: 'from-green-50 to-emerald-50',
        borderColor: 'border-green-200'
      },
      {
        icon: '📱',
        title: 'Energy Drains',
        description: 'Extended social media usage (2+ hours) correlated with 15% lower mood scores throughout the week.',
        color: 'from-orange-50 to-red-50',
        borderColor: 'border-orange-200'
      }
    ],
    recommendations: [
      {
        icon: '🎯',
        title: 'Morning Routine',
        suggestion: 'Start your day with 10 minutes of meditation. Data shows this improves your mood by an average of 1.5 points.',
        priority: 'high'
      },
      {
        icon: '🏃',
        title: 'Exercise Consistency',
        suggestion: 'Maintain your exercise routine. You felt 40% happier on days with physical activity.',
        priority: 'high'
      },
      {
        icon: '😴',
        title: 'Sleep Schedule',
        suggestion: 'Consider going to bed 30 minutes earlier. Better sleep correlated with improved morning mood.',
        priority: 'medium'
      },
      {
        icon: '🤝',
        title: 'Social Connection',
        suggestion: 'Schedule regular time with friends. Social activities showed a 25% boost in overall well-being.',
        priority: 'medium'
      }
    ]
  };

  const handleDownload = () => {
    console.log('Downloading report:', report.id);
    // Implement PDF download
  };

  const handleShare = () => {
    console.log('Sharing report:', report.id);
    // Implement share functionality
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-white/50 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-500 to-pink-500 text-white p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{report.dominantEmotion}</span>
              <div>
                <h2 
                  className="text-2xl font-semibold"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {report.title}
                </h2>
                <p 
                  className="text-white/90 text-sm mt-1"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {report.entries} entries • Generated on {report.date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-white text-violet-600 shadow-md'
                    : 'text-white/80 hover:bg-white/20'
                }`}
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Summary Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl border border-violet-200">
                  <div className="text-3xl font-bold text-violet-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {report.avgMood}
                  </div>
                  <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    Average Mood
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200">
                  <div className="text-3xl font-bold text-green-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {report.improvement > 0 ? '+' : ''}{report.improvement}%
                  </div>
                  <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    Improvement
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-200">
                  <div className="text-3xl font-bold text-blue-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {report.entries}
                  </div>
                  <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    Total Entries
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className="p-6 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-200">
                <h3 
                  className="text-lg font-semibold text-slate-800 mb-3"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Summary
                </h3>
                <p 
                  className="text-slate-700 leading-relaxed"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {report.preview}
                </p>
              </div>

              {/* Mini Chart */}
              <div className="p-6 bg-white border border-slate-200 rounded-2xl">
                <h3 
                  className="text-lg font-semibold text-slate-800 mb-4"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Mood Trend
                </h3>
                <div className="flex items-end justify-between gap-2 h-32">
                  {mockChartData.weeklyMoods.map((day, i) => {
                    const height = (day.value / 10) * 100;
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full bg-gradient-to-t from-violet-500 to-pink-500 rounded-t-lg hover:opacity-80 transition-all cursor-pointer" style={{ height: `${height}%` }}></div>
                        <span className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>{day.day}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Trends Tab */}
          {activeTab === 'trends' && (
            <div className="space-y-4">
              <h3 
                className="text-lg font-semibold text-slate-800 mb-4"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Emotional Trends
              </h3>
              <p className="text-slate-600 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Detailed analysis would appear here with interactive charts and graphs showing patterns over time.
              </p>
            </div>
          )}

          {/* Insights Tab */}
          {activeTab === 'insights' && (
            <div className="space-y-4">
              {mockChartData.insights.map((insight, index) => (
                <div
                  key={index}
                  className={`p-5 bg-gradient-to-br ${insight.color} rounded-2xl border ${insight.borderColor}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{insight.icon}</span>
                    <div>
                      <h4 
                        className="text-lg font-semibold text-slate-800 mb-2"
                        style={{ fontFamily: "'Quicksand', sans-serif" }}
                      >
                        {insight.title}
                      </h4>
                      <p 
                        className="text-slate-700"
                        style={{ fontFamily: "'Quicksand', sans-serif" }}
                      >
                        {insight.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Recommendations Tab */}
          {activeTab === 'recommendations' && (
            <div className="space-y-4">
              {mockChartData.recommendations.map((rec, index) => (
                <div
                  key={index}
                  className="p-5 bg-white border border-slate-200 rounded-2xl hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{rec.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 
                          className="text-lg font-semibold text-slate-800"
                          style={{ fontFamily: "'Quicksand', sans-serif" }}
                        >
                          {rec.title}
                        </h4>
                        <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                          rec.priority === 'high'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-blue-100 text-blue-700'
                        }`} style={{ fontFamily: "'Quicksand', sans-serif" }}>
                          {rec.priority} priority
                        </span>
                      </div>
                      <p 
                        className="text-slate-700"
                        style={{ fontFamily: "'Quicksand', sans-serif" }}
                      >
                        {rec.suggestion}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-white/90 backdrop-blur-xl p-6 border-t border-slate-200/50 flex gap-3">
          <button
            onClick={handleDownload}
            className="flex-1 py-3 border-2 border-slate-200 text-slate-700 rounded-2xl hover:bg-slate-50 transition-all duration-300 font-medium flex items-center justify-center gap-2"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download PDF
          </button>
          <button
            onClick={handleShare}
            className="flex-1 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl font-medium hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Share Report
          </button>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600&family=Quicksand:wght@300;400;500;600;700&display=swap');

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(241, 245, 249, 0.5);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #8b5cf6, #ec4899);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default ReportPreview;