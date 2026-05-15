// src/components/reports/ReportGenerator.jsx
import React, { useState } from 'react';
import { moodAPI, journalAPI } from '../../services/api';

const reportTypes = [
  { id: 'weekly',  name: 'Weekly Report',  icon: '📅', description: '7-day emotional summary', color: 'from-blue-400 to-cyan-400',   duration: '7 days'   },
  { id: 'monthly', name: 'Monthly Report', icon: '📊', description: '30-day comprehensive view', color: 'from-purple-400 to-pink-400', duration: '30 days'  },
  { id: 'custom',  name: 'Custom Range',   icon: '🎯', description: 'Choose your own dates',    color: 'from-amber-400 to-orange-400', duration: 'Flexible' },
];

const ReportGenerator = ({ onClose }) => {
  const [reportType, setReportType]   = useState('weekly');
  const [dateRange, setDateRange]     = useState({ start: '', end: '' });
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError]             = useState('');
  const [includeOptions, setIncludeOptions] = useState({
    moodTrends: true,
    emotionBreakdown: true,
    activityCorrelation: true,
    journalHighlights: true,
    insights: true,
    recommendations: true,
  });

  const toggleOption = (key) => setIncludeOptions(prev => ({ ...prev, [key]: !prev[key] }));

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError('');

    try {
      // Calculate date range
      const now = new Date();
      let from, to = now.toISOString();

      if (reportType === 'weekly') {
        const f = new Date(now); f.setDate(f.getDate() - 7);
        from = f.toISOString();
      } else if (reportType === 'monthly') {
        const f = new Date(now); f.setMonth(f.getMonth() - 1);
        from = f.toISOString();
      } else {
        if (!dateRange.start || !dateRange.end) {
          setError('Please select both start and end dates.');
          setIsGenerating(false);
          return;
        }
        from = new Date(dateRange.start).toISOString();
        to   = new Date(dateRange.end).toISOString();
      }

      // Fetch data
      const [moodsRes, journalsRes] = await Promise.all([
        moodAPI.getAll({ from, to, limit: 1000 }),
        includeOptions.journalHighlights ? journalAPI.getAll({ from, to, limit: 1000 }) : Promise.resolve({ data: { journals: [] } }),
      ]);

      const moods    = moodsRes.data.moods    || [];
      const journals = journalsRes.data.journals || [];

      // Build report object
      const report = {
        generatedAt: new Date().toISOString(),
        type: reportType,
        dateRange: { from, to },
        included: includeOptions,
        summary: {
          totalMoodEntries: moods.length,
          totalJournalEntries: journals.length,
          avgMoodScore: moods.length
            ? (moods.reduce((s, m) => s + ({ happy:8,excited:9,calm:7,neutral:5,sad:3,anxious:4,angry:2,depressed:2 }[m.mood] || 5), 0) / moods.length).toFixed(2)
            : 0,
        },
        moods: includeOptions.moodTrends ? moods : [],
        journals: includeOptions.journalHighlights ? journals.map(j => ({ title: j.title, createdAt: j.createdAt, wordCount: j.content?.split(' ').length || 0 })) : [],
      };

      // Download as JSON
      const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
      const url  = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `moodly-${reportType}-report-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      onClose();
    } catch (err) {
      setError('Failed to generate report. Please try again.');
      console.error('[REPORT GENERATE ERROR]', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/50 custom-scrollbar">
        <div className="bg-gradient-to-r from-violet-500 to-pink-500 text-white p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>Generate Report</h2>
              <p className="text-white/90 text-sm mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Create a detailed analysis of your emotional journey</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-xl transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>{error}</div>
          )}

          {/* Type */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>Report Type</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {reportTypes.map(type => (
                <button key={type.id} onClick={() => setReportType(type.id)}
                  className={`p-4 rounded-2xl border-2 transition-all duration-300 text-left ${reportType === type.id ? 'border-violet-400 bg-gradient-to-r from-violet-50 to-pink-50 shadow-md scale-105' : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'}`}>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center text-2xl shadow-sm mb-2`}>{type.icon}</div>
                  <div className="font-semibold text-slate-800 text-sm mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>{type.name}</div>
                  <div className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>{type.description}</div>
                  <div className="text-xs text-violet-600 mt-2 font-medium" style={{ fontFamily: "'Quicksand', sans-serif" }}>{type.duration}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom date range */}
          {reportType === 'custom' && (
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <label className="block text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>Custom Date Range</label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-600 mb-1 block" style={{ fontFamily: "'Quicksand', sans-serif" }}>Start Date</label>
                  <input type="date" value={dateRange.start} onChange={e => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" />
                </div>
                <div>
                  <label className="text-xs text-slate-600 mb-1 block" style={{ fontFamily: "'Quicksand', sans-serif" }}>End Date</label>
                  <input type="date" value={dateRange.end} onChange={e => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" />
                </div>
              </div>
            </div>
          )}

          {/* Include options */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>Include in Report</label>
            <div className="space-y-2">
              {Object.entries(includeOptions).map(([key, value]) => (
                <label key={key} className="flex items-center gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors">
                  <input type="checkbox" checked={value} onChange={() => toggleOption(key)}
                    className="w-5 h-5 rounded border-slate-300 text-violet-600 focus:ring-2 focus:ring-violet-400" />
                  <span className="text-sm font-medium text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white/90 p-6 border-t border-slate-200/50 rounded-b-3xl flex gap-3">
          <button onClick={onClose} className="px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-2xl hover:bg-slate-50 transition-all font-medium" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Cancel
          </button>
          <button onClick={handleGenerate} disabled={isGenerating}
            className={`flex-1 py-3 rounded-2xl font-medium transition-all duration-300 ${isGenerating ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-lg hover:scale-105'}`}
            style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {isGenerating ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Generating...</span>
              </div>
            ) : 'Generate & Download Report'}
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        .animate-fade-in { animation: fadeIn 0.3s ease-out; }
        .custom-scrollbar::-webkit-scrollbar { width:8px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background:linear-gradient(to bottom,#8b5cf6,#ec4899); border-radius:10px; }
      `}</style>
    </div>
  );
};

export default ReportGenerator;