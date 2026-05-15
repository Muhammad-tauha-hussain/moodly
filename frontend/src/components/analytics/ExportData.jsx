// src/components/analytics/ExportData.jsx
import React, { useState } from 'react';
import { moodAPI, journalAPI, goalAPI, reminderAPI } from '../../services/api';

const ExportData = () => {
  const [selectedFormat, setSelectedFormat] = useState('json');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate]     = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [success, setSuccess]   = useState('');
  const [error, setError]       = useState('');

  const exportFormats = [
    { id: 'json', name: 'JSON Backup',  icon: '💾', description: 'Complete data backup file',       color: 'from-blue-400 to-cyan-400' },
    { id: 'csv',  name: 'CSV Data',     icon: '📊', description: 'Spreadsheet-ready mood data',     color: 'from-green-400 to-emerald-400' },
  ];

  const handleExport = async () => {
    setIsExporting(true);
    setError('');
    setSuccess('');

    try {
      const params = { limit: 1000 };
      if (fromDate) params.from = new Date(fromDate).toISOString();
      if (toDate)   params.to   = new Date(toDate).toISOString();

      const [moodsRes, journalsRes, goalsRes, remindersRes] = await Promise.all([
        moodAPI.getAll(params),
        journalAPI.getAll(params),
        goalAPI.getAll(),
        reminderAPI.getAll(),
      ]);

      const moods     = moodsRes.data.moods     || [];
      const journals  = journalsRes.data.journals || [];
      const goals     = goalsRes.data.goals      || [];
      const reminders = remindersRes.data.reminders || [];

      let blob, filename;

      if (selectedFormat === 'json') {
        const exportData = {
          exportedAt: new Date().toISOString(),
          dateRange: { from: fromDate || 'all', to: toDate || 'all' },
          moods, journals, goals, reminders,
        };
        blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        filename = `moodly-export-${new Date().toISOString().split('T')[0]}.json`;
      } else {
        // CSV — moods only (most useful for spreadsheet analysis)
        const headers = ['Date', 'Mood', 'Note', 'Triggers', 'Activities'];
        const rows = moods.map(m => [
          new Date(m.createdAt).toLocaleDateString(),
          m.mood,
          `"${(m.note || '').replace(/"/g, '""')}"`,
          `"${(m.triggers || []).join(', ')}"`,
          `"${(m.activities || []).join(', ')}"`,
        ]);
        const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
        blob = new Blob([csv], { type: 'text/csv' });
        filename = `moodly-moods-${new Date().toISOString().split('T')[0]}.csv`;
      }

      // Trigger real download
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setSuccess(`Downloaded ${filename} successfully!`);
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setError('Export failed. Please try again.');
      console.error('[EXPORT ERROR]', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Export Data
        </h3>
        <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Download your emotional journey
        </p>
      </div>

      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-2xl text-green-700 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          ✅ {success}
        </div>
      )}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          {error}
        </div>
      )}

      {/* Format Selection */}
      <div className="space-y-3 mb-6">
        {exportFormats.map((format, index) => (
          <button
            key={format.id}
            onClick={() => setSelectedFormat(format.id)}
            className={`w-full p-4 rounded-2xl border-2 transition-all duration-300 text-left ${
              selectedFormat === format.id
                ? 'border-violet-400 bg-gradient-to-r from-violet-50 to-pink-50 shadow-md scale-105'
                : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${format.color} flex items-center justify-center text-2xl shadow-sm flex-shrink-0`}>
                {format.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>{format.name}</span>
                  {selectedFormat === format.id && (
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
                <p className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>{format.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Date Range */}
      <div className="mb-6 p-4 bg-slate-50 rounded-2xl border border-slate-200">
        <label className="block text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Date Range (Optional)
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-slate-600 mb-1 block" style={{ fontFamily: "'Quicksand', sans-serif" }}>From</label>
            <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" />
          </div>
          <div>
            <label className="text-xs text-slate-600 mb-1 block" style={{ fontFamily: "'Quicksand', sans-serif" }}>To</label>
            <input type="date" value={toDate} onChange={e => setToDate(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" />
          </div>
        </div>
      </div>

      {/* Export Button */}
      <button
        onClick={handleExport}
        disabled={isExporting}
        className={`w-full py-4 rounded-2xl font-medium transition-all duration-300 ${
          isExporting
            ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-lg hover:shadow-violet-300/50 hover:scale-105'
        }`}
        style={{ fontFamily: "'Quicksand', sans-serif" }}
      >
        {isExporting ? (
          <div className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span>Exporting...</span>
          </div>
        ) : `Export ${exportFormats.find(f => f.id === selectedFormat)?.name}`}
      </button>

      {/* Privacy note */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-200">
        <div className="flex items-start gap-3">
          <span className="text-xl">🔒</span>
          <div>
            <p className="text-sm font-medium text-slate-800 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Your Data Privacy</p>
            <ul className="text-xs text-slate-600 space-y-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              <li>• Downloads directly to your device</li>
              <li>• No data is sent to third parties</li>
              <li>• You own your emotional data</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportData;