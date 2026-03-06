import React from 'react';

const DataSettings = () => {
  const storageUsage = {
    total: 500, // MB
    used: 127,
    breakdown: [
      { label: 'Journal Entries', size: 45, color: 'from-violet-400 to-purple-400' },
      { label: 'Mood Data', size: 32, color: 'from-blue-400 to-cyan-400' },
      { label: 'Attachments', size: 38, color: 'from-pink-400 to-rose-400' },
      { label: 'Reports', size: 12, color: 'from-amber-400 to-orange-400' }
    ]
  };

  const usedPercentage = (storageUsage.used / storageUsage.total) * 100;

  return (
    <div className="space-y-6">
      {/* Storage Usage */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Storage Usage
        </h2>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {storageUsage.used} MB of {storageUsage.total} MB used
            </span>
            <span className="text-sm font-bold text-violet-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {usedPercentage.toFixed(1)}%
            </span>
          </div>
          <div className="h-4 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full transition-all duration-1000" style={{ width: `${usedPercentage}%` }}></div>
          </div>
        </div>

        <div className="space-y-3">
          {storageUsage.breakdown.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
              <div className="flex items-center gap-3 flex-1">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${item.color}`}></div>
                <span className="text-sm font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  {item.label}
                </span>
              </div>
              <span className="text-sm font-bold text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {item.size} MB
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Data Management
        </h2>

        <div className="space-y-3">
          <button className="w-full p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📥</span>
                <div>
                  <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Export All Data</div>
                  <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Download your complete data</div>
                </div>
              </div>
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>

          <button className="w-full p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📤</span>
                <div>
                  <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Import Data</div>
                  <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Restore from backup</div>
                </div>
              </div>
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>

          <button className="w-full p-4 bg-orange-50 border-2 border-orange-200 hover:bg-orange-100 rounded-2xl transition-colors text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🗑️</span>
                <div>
                  <div className="font-semibold text-orange-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Clear Cache</div>
                  <div className="text-sm text-orange-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Free up storage space</div>
                </div>
              </div>
              <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      {/* Backup Settings */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Automatic Backup
        </h2>

        <div className="p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-200 mb-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">☁️</span>
            <div>
              <div className="font-semibold text-slate-800 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Cloud Backup Enabled
              </div>
              <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Last backup: 2 hours ago
              </div>
            </div>
          </div>
        </div>

        <button className="w-full py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl font-medium hover:shadow-lg transition-all" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Backup Now
        </button>
      </div>
    </div>
  );
};

export default DataSettings;