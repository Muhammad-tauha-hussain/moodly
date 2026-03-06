import React, { useState } from 'react';

const ReportGenerator = ({ onClose }) => {
  const [reportType, setReportType] = useState('weekly');
  const [dateRange, setDateRange] = useState({
    start: '',
    end: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [includeOptions, setIncludeOptions] = useState({
    moodTrends: true,
    emotionBreakdown: true,
    activityCorrelation: true,
    journalHighlights: true,
    insights: true,
    recommendations: true
  });

  const reportTypes = [
    {
      id: 'weekly',
      name: 'Weekly Report',
      icon: '📅',
      description: '7-day emotional summary with trends',
      color: 'from-blue-400 to-cyan-400',
      duration: '7 days'
    },
    {
      id: 'monthly',
      name: 'Monthly Report',
      icon: '📊',
      description: 'Comprehensive 30-day analysis',
      color: 'from-purple-400 to-pink-400',
      duration: '30 days'
    },
    {
      id: 'custom',
      name: 'Custom Range',
      icon: '🎯',
      description: 'Choose your own date range',
      color: 'from-amber-400 to-orange-400',
      duration: 'Flexible'
    }
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      console.log('Generating report:', { reportType, dateRange, includeOptions });
      setIsGenerating(false);
      onClose();
    }, 3000);
  };

  const toggleOption = (option) => {
    setIncludeOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/50 animate-scale-in custom-scrollbar">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-500 to-pink-500 text-white p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 
                className="text-2xl font-semibold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Generate Report
              </h2>
              <p 
                className="text-white/90 text-sm mt-1"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Create a detailed analysis of your emotional journey
              </p>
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
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Report Type Selection */}
          <div>
            <label 
              className="block text-sm font-semibold text-slate-700 mb-3"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Report Type
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {reportTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setReportType(type.id)}
                  className={`p-4 rounded-2xl border-2 transition-all duration-300 text-left ${
                    reportType === type.id
                      ? 'border-violet-400 bg-gradient-to-r from-violet-50 to-pink-50 shadow-md scale-105'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center text-2xl shadow-sm mb-2`}>
                    {type.icon}
                  </div>
                  <div 
                    className="font-semibold text-slate-800 text-sm mb-1"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {type.name}
                  </div>
                  <div 
                    className="text-xs text-slate-600"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {type.description}
                  </div>
                  <div 
                    className="text-xs text-violet-600 mt-2 font-medium"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {type.duration}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Date Range (for custom) */}
          {reportType === 'custom' && (
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <label 
                className="block text-sm font-semibold text-slate-700 mb-3"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Custom Date Range
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label 
                    className="text-xs text-slate-600 mb-1 block"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={dateRange.start}
                    onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  />
                </div>
                <div>
                  <label 
                    className="text-xs text-slate-600 mb-1 block"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    End Date
                  </label>
                  <input
                    type="date"
                    value={dateRange.end}
                    onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Include Options */}
          <div>
            <label 
              className="block text-sm font-semibold text-slate-700 mb-3"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Include in Report
            </label>
            <div className="space-y-2">
              {Object.entries(includeOptions).map(([key, value]) => (
                <label
                  key={key}
                  className="flex items-center gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={() => toggleOption(key)}
                    className="w-5 h-5 rounded border-slate-300 text-violet-600 focus:ring-2 focus:ring-violet-400"
                  />
                  <div className="flex-1">
                    <span 
                      className="text-sm font-medium text-slate-800"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </span>
                  </div>
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-400 to-pink-400 flex items-center justify-center text-white text-xs">
                    {value ? '✓' : ''}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Preview Info */}
          <div className="p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-200">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📋</span>
              <div>
                <p 
                  className="text-sm font-medium text-slate-800 mb-1"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Your Report Will Include
                </p>
                <ul 
                  className="text-xs text-slate-600 space-y-1"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  <li>• Visual charts and graphs</li>
                  <li>• AI-powered emotional insights</li>
                  <li>• Personalized recommendations</li>
                  <li>• Downloadable PDF format</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white/90 backdrop-blur-xl p-6 border-t border-slate-200/50 rounded-b-3xl flex gap-3">
          <button
            onClick={onClose}
            className="px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-2xl hover:bg-slate-50 transition-all duration-300 font-medium"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Cancel
          </button>
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`flex-1 py-3 rounded-2xl font-medium transition-all duration-300 ${
              isGenerating
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-lg hover:shadow-violet-300/50 hover:scale-105'
            }`}
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {isGenerating ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Generating Report...</span>
              </div>
            ) : (
              'Generate Report'
            )}
          </button>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600&family=Quicksand:wght@300;400;500;600;700&display=swap');

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }

        .animate-scale-in {
          animation: scaleIn 0.3s ease-out;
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

export default ReportGenerator;