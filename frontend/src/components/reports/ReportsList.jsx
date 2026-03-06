import React, { useState } from 'react';

const ReportsList = ({ onViewReport }) => {
  const [filter, setFilter] = useState('all'); // 'all', 'weekly', 'monthly'

  const reports = [
    {
      id: 1,
      title: 'Weekly Report - Feb 4-10',
      type: 'weekly',
      date: new Date('2024-02-10'),
      dominantEmotion: '😊',
      avgMood: 7.8,
      improvement: 15,
      entries: 42,
      status: 'ready',
      preview: 'Great week! Your mood improved significantly with consistent exercise and meditation.'
    },
    {
      id: 2,
      title: 'Weekly Report - Jan 28 - Feb 3',
      type: 'weekly',
      date: new Date('2024-02-03'),
      dominantEmotion: '😌',
      avgMood: 6.8,
      improvement: 8,
      entries: 38,
      status: 'ready',
      preview: 'A calm week overall. Noticed improved sleep patterns leading to better mood.'
    },
    {
      id: 3,
      title: 'Monthly Report - January 2024',
      type: 'monthly',
      date: new Date('2024-01-31'),
      dominantEmotion: '😊',
      avgMood: 7.2,
      improvement: 12,
      entries: 156,
      status: 'ready',
      preview: 'January showed steady emotional growth. Work-life balance improvements noted.'
    },
    {
      id: 4,
      title: 'Weekly Report - Jan 21-27',
      type: 'weekly',
      date: new Date('2024-01-27'),
      dominantEmotion: '😐',
      avgMood: 6.3,
      improvement: -5,
      entries: 35,
      status: 'ready',
      preview: 'Challenging week with work stress. Self-care activities helped maintain balance.'
    },
    {
      id: 5,
      title: 'Monthly Report - December 2023',
      type: 'monthly',
      date: new Date('2023-12-31'),
      dominantEmotion: '😊',
      avgMood: 7.5,
      improvement: 18,
      entries: 168,
      status: 'ready',
      preview: 'Wonderful month! Holiday joy and family time boosted overall well-being.'
    },
  ];

  const filteredReports = filter === 'all' 
    ? reports 
    : reports.filter(r => r.type === filter);

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getImprovementColor = (improvement) => {
    if (improvement > 10) return 'text-green-600';
    if (improvement > 0) return 'text-blue-600';
    return 'text-orange-600';
  };

  const getImprovementBg = (improvement) => {
    if (improvement > 10) return 'from-green-50 to-emerald-50 border-green-200';
    if (improvement > 0) return 'from-blue-50 to-cyan-50 border-blue-200';
    return 'from-orange-50 to-red-50 border-orange-200';
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 
            className="text-xl font-semibold text-slate-800"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Your Reports
          </h3>
          <p 
            className="text-sm text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {filteredReports.length} {filter === 'all' ? 'total' : filter} reports
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 bg-slate-100/50 p-1 rounded-2xl">
          {['all', 'weekly', 'monthly'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                filter === f
                  ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Reports Grid */}
      {filteredReports.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredReports.map((report, index) => (
            <div
              key={report.id}
              onClick={() => onViewReport(report)}
              className="group bg-gradient-to-br from-white/50 to-slate-50/50 rounded-2xl p-5 border border-slate-200/50 hover:border-violet-200 hover:shadow-xl transition-all duration-300 cursor-pointer"
              style={{
                animation: `fadeIn 0.5s ease-out ${index * 0.05}s backwards`
              }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl group-hover:scale-125 transition-transform duration-300">
                      {report.dominantEmotion}
                    </span>
                    <h4 
                      className="font-semibold text-slate-800 group-hover:text-violet-600 transition-colors"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {report.title}
                    </h4>
                  </div>
                  <p 
                    className="text-xs text-slate-500"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    Generated {formatDate(report.date)}
                  </p>
                </div>
                <div className={`px-3 py-1 rounded-lg text-xs font-medium ${
                  report.type === 'weekly'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-purple-100 text-purple-700'
                }`} style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  {report.type}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="text-center p-2 bg-slate-100/50 rounded-xl">
                  <div 
                    className="text-lg font-bold text-slate-800"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {report.avgMood}
                  </div>
                  <div 
                    className="text-xs text-slate-600"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    Avg Mood
                  </div>
                </div>
                <div className={`text-center p-2 bg-gradient-to-br ${getImprovementBg(report.improvement)} rounded-xl`}>
                  <div 
                    className={`text-lg font-bold ${getImprovementColor(report.improvement)}`}
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {report.improvement > 0 ? '+' : ''}{report.improvement}%
                  </div>
                  <div 
                    className="text-xs text-slate-600"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    Change
                  </div>
                </div>
                <div className="text-center p-2 bg-slate-100/50 rounded-xl">
                  <div 
                    className="text-lg font-bold text-slate-800"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {report.entries}
                  </div>
                  <div 
                    className="text-xs text-slate-600"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    Entries
                  </div>
                </div>
              </div>

              {/* Preview */}
              <p 
                className="text-sm text-slate-600 mb-4 line-clamp-2"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {report.preview}
              </p>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200/50">
                <button className="text-sm text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span style={{ fontFamily: "'Quicksand', sans-serif" }}>View Full Report</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-violet-50 rounded-xl transition-colors" title="Download PDF">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </button>
                  <button className="p-2 hover:bg-violet-50 rounded-xl transition-colors" title="Share">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Empty state
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📊</div>
          <h3 
            className="text-xl font-semibold text-slate-700 mb-2"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            No Reports Yet
          </h3>
          <p 
            className="text-slate-600 mb-6"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Generate your first report to track your emotional progress
          </p>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default ReportsList;