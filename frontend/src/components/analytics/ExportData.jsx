import React, { useState } from 'react';

const ExportData = () => {
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [isExporting, setIsExporting] = useState(false);

  const exportFormats = [
    {
      id: 'pdf',
      name: 'PDF Report',
      icon: '📄',
      description: 'Beautiful formatted report with charts',
      color: 'from-red-400 to-rose-400',
      size: '~2 MB'
    },
    {
      id: 'csv',
      name: 'CSV Data',
      icon: '📊',
      description: 'Spreadsheet-ready data export',
      color: 'from-green-400 to-emerald-400',
      size: '~100 KB'
    },
    {
      id: 'json',
      name: 'JSON Backup',
      icon: '💾',
      description: 'Complete data backup file',
      color: 'from-blue-400 to-cyan-400',
      size: '~500 KB'
    }
  ];

  const handleExport = () => {
    setIsExporting(true);
    // Simulate export process
    setTimeout(() => {
      console.log(`Exporting as ${selectedFormat}`);
      setIsExporting(false);
      // In real app, trigger download here
    }, 2000);
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="mb-6">
        <h3 
          className="text-xl font-semibold text-slate-800"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Export Data
        </h3>
        <p 
          className="text-sm text-slate-600 mt-1"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Download your emotional journey
        </p>
      </div>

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
            style={{
              animation: `slideIn 0.4s ease-out ${index * 0.1}s backwards`
            }}
          >
            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${format.color} flex items-center justify-center text-2xl shadow-sm flex-shrink-0`}>
                {format.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span 
                    className="font-semibold text-slate-800"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {format.name}
                  </span>
                  {selectedFormat === format.id && (
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
                <p 
                  className="text-xs text-slate-600 mb-1"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {format.description}
                </p>
                <p 
                  className="text-xs text-slate-500"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {format.size}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Date Range (Optional) */}
      <div className="mb-6 p-4 bg-slate-50 rounded-2xl border border-slate-200">
        <label 
          className="block text-sm font-semibold text-slate-700 mb-3"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Date Range (Optional)
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label 
              className="text-xs text-slate-600 mb-1 block"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              From
            </label>
            <input
              type="date"
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            />
          </div>
          <div>
            <label 
              className="text-xs text-slate-600 mb-1 block"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              To
            </label>
            <input
              type="date"
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            />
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
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Exporting...</span>
          </div>
        ) : (
          <>
            Export {exportFormats.find(f => f.id === selectedFormat)?.name}
          </>
        )}
      </button>

      {/* Info */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-200">
        <div className="flex items-start gap-3">
          <span className="text-xl">ℹ️</span>
          <div>
            <p 
              className="text-sm font-medium text-slate-800 mb-1"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Your Data Privacy
            </p>
            <ul 
              className="text-xs text-slate-600 space-y-1"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              <li>• All exports are encrypted</li>
              <li>• No data is sent to third parties</li>
              <li>• You own your emotional data</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-4 pt-4 border-t border-slate-200/50 space-y-2">
        <button className="w-full py-2 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-xl transition-colors text-left px-3">
          <span style={{ fontFamily: "'Quicksand', sans-serif" }}>📧 Email me a copy</span>
        </button>
        <button className="w-full py-2 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-xl transition-colors text-left px-3">
          <span style={{ fontFamily: "'Quicksand', sans-serif" }}>☁️ Save to cloud storage</span>
        </button>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default ExportData;