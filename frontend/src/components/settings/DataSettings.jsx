// src/components/settings/DataSettings.jsx
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { moodAPI, journalAPI, goalAPI, reminderAPI } from '../../services/api';

const DataSettings = () => {
  const { moods, journals, goals, reminders } = useApp();
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState('');

  const handleExportData = async () => {
    setIsExporting(true);
    setExportSuccess('');
    try {
      // Fetch all data fresh for export
      const [moodsRes, journalsRes, goalsRes, remindersRes] = await Promise.all([
        moodAPI.getAll({ limit: 1000 }),
        journalAPI.getAll({ limit: 1000 }),
        goalAPI.getAll(),
        reminderAPI.getAll(),
      ]);

      const exportData = {
        exportedAt: new Date().toISOString(),
        moods: moodsRes.data.moods,
        journals: journalsRes.data.journals,
        goals: goalsRes.data.goals,
        reminders: remindersRes.data.reminders,
      };

      // Create downloadable JSON file
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `moodly-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setExportSuccess('Data exported successfully!');
      setTimeout(() => setExportSuccess(''), 3000);
    } catch (err) {
      console.error('[EXPORT ERROR]', err);
    } finally {
      setIsExporting(false);
    }
  };

  // Real counts from AppContext
  const counts = {
    moods: moods?.length || 0,
    journals: journals?.length || 0,
    goals: goals?.length || 0,
    reminders: reminders?.length || 0,
  };

  return (
    <div className="space-y-6">
      {/* Data Summary */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Your Data Summary
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Mood Logs',      count: counts.moods,     icon: '🌙', color: 'from-violet-50 to-purple-50 border-violet-100' },
            { label: 'Journal Entries',count: counts.journals,  icon: '📔', color: 'from-pink-50 to-rose-50 border-pink-100' },
            { label: 'Goals',          count: counts.goals,     icon: '🎯', color: 'from-blue-50 to-cyan-50 border-blue-100' },
            { label: 'Reminders',      count: counts.reminders, icon: '🔔', color: 'from-amber-50 to-orange-50 border-amber-100' },
          ].map(({ label, count, icon, color }) => (
            <div key={label} className={`p-4 bg-gradient-to-br ${color} rounded-2xl border`}>
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-2xl font-bold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>{count}</div>
              <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Data Management
        </h2>

        {exportSuccess && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-2xl text-green-700 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            ✅ {exportSuccess}
          </div>
        )}

        <div className="space-y-3">
          {/* Export */}
          <button
            onClick={handleExportData}
            disabled={isExporting}
            className="w-full p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors text-left disabled:opacity-60"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📥</span>
                <div>
                  <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {isExporting ? 'Exporting...' : 'Export All Data'}
                  </div>
                  <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    Download your complete data as JSON
                  </div>
                </div>
              </div>
              {isExporting
                ? <div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                : <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
              }
            </div>
          </button>

          {/* Import — placeholder for now */}
          <button className="w-full p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📤</span>
                <div>
                  <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Import Data</div>
                  <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Restore from a backup file</div>
                </div>
              </div>
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      {/* Note about data */}
      <div className="p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🔒</span>
          <div>
            <p className="text-sm font-medium text-slate-800 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Your data is yours
            </p>
            <p className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              You can export all your data at any time. We never sell your personal information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataSettings;