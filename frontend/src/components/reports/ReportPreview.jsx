// src/components/reports/ReportPreview.jsx
import React, { useState, useMemo } from 'react';

const MOOD_SCORE = { happy:8, excited:9, calm:7, neutral:5, sad:3, anxious:4, angry:2, depressed:2 };
const MOOD_EMOJI = { happy:'😊', excited:'🤩', calm:'😌', neutral:'😐', sad:'😢', anxious:'😰', angry:'😠', depressed:'😞' };

const ReportPreview = ({ report, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  // Build real insights from report._moods
  const insights = useMemo(() => {
    const moods = report._moods || [];
    if (moods.length === 0) return { chartData: [], topMood: null, positivePercent: 0, recommendations: [] };

    // Chart: group by day of week or date
    const dayMap = {};
    moods.forEach(m => {
      const label = new Date(m.createdAt).toLocaleDateString('en-US', { weekday: 'short' });
      if (!dayMap[label]) dayMap[label] = [];
      dayMap[label].push(MOOD_SCORE[m.mood] || 5);
    });
    const chartData = Object.entries(dayMap).map(([day, scores]) => ({
      day,
      value: Math.round(scores.reduce((s, v) => s + v, 0) / scores.length),
    }));

    // Top mood
    const counts = {};
    moods.forEach(m => { counts[m.mood] = (counts[m.mood] || 0) + 1; });
    const topMood = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];

    const positiveCount = moods.filter(m => ['happy', 'excited', 'calm'].includes(m.mood)).length;
    const positivePercent = Math.round((positiveCount / moods.length) * 100);

    // Dynamic recommendations based on data
    const recommendations = [];
    if (positivePercent < 50) recommendations.push({ icon: '🧘', title: 'Try Meditation', suggestion: 'Your mood data suggests stress. Even 5 minutes of daily meditation can improve your baseline.', priority: 'high' });
    if (positivePercent >= 60) recommendations.push({ icon: '🎯', title: 'Keep It Up', suggestion: `${positivePercent}% positive moods this period — keep doing whatever you're doing!`, priority: 'medium' });
    recommendations.push({ icon: '📔', title: 'Journal Daily', suggestion: 'Users who journal alongside mood tracking show 23% more emotional clarity over time.', priority: 'medium' });
    recommendations.push({ icon: '🔥', title: 'Maintain Your Streak', suggestion: 'Consistent daily check-ins help you spot patterns that single entries miss.', priority: 'low' });

    return { chartData, topMood, positivePercent, recommendations };
  }, [report]);

  const handleDownload = () => {
    const data = {
      title: report.title,
      generatedAt: new Date().toISOString(),
      avgMood: report.avgMood,
      improvement: report.improvement,
      entries: report.entries,
      preview: report.preview,
      moods: (report._moods || []).map(m => ({
        mood: m.mood, note: m.note, createdAt: m.createdAt,
      })),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${report.title.replace(/\s+/g, '-').toLowerCase()}.json`;
    document.body.appendChild(link); link.click();
    document.body.removeChild(link); URL.revokeObjectURL(url);
  };

  const tabs = ['overview', 'trends', 'insights', 'recommendations'];

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-white/50 flex flex-col">

        {/* Header */}
        <div className="bg-gradient-to-r from-violet-500 to-pink-500 text-white p-6 flex-shrink-0">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{report.dominantEmotion}</span>
              <div>
                <h2 className="text-2xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>{report.title}</h2>
                <p className="text-white/90 text-sm mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  {report.entries} entries • {report.date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-xl transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex gap-2">
            {tabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeTab === tab ? 'bg-white text-violet-600 shadow-md' : 'text-white/80 hover:bg-white/20'}`}
                style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">

          {/* Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: report.avgMood, label: 'Avg Mood',   bg: 'from-violet-50 to-purple-50', border: 'border-violet-200', text: 'text-violet-600' },
                  { value: `${report.improvement >= 0 ? '+' : ''}${report.improvement}%`, label: 'vs Previous', bg: 'from-green-50 to-emerald-50', border: 'border-green-200', text: 'text-green-600' },
                  { value: report.entries, label: 'Entries', bg: 'from-blue-50 to-cyan-50', border: 'border-blue-200', text: 'text-blue-600' },
                ].map(({ value, label, bg, border, text }) => (
                  <div key={label} className={`p-4 bg-gradient-to-br ${bg} rounded-2xl border ${border}`}>
                    <div className={`text-3xl font-bold ${text}`} style={{ fontFamily: "'Quicksand', sans-serif" }}>{value}</div>
                    <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>{label}</div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-200">
                <h3 className="text-lg font-semibold text-slate-800 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>Summary</h3>
                <p className="text-slate-700 leading-relaxed" style={{ fontFamily: "'Quicksand', sans-serif" }}>{report.preview}</p>
              </div>

              {/* Real mini chart */}
              {insights.chartData.length > 0 && (
                <div className="p-6 bg-white border border-slate-200 rounded-2xl">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>Mood Trend</h3>
                  <div className="flex items-end justify-between gap-2 h-32">
                    {insights.chartData.map((d, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full bg-gradient-to-t from-violet-500 to-pink-500 rounded-t-lg hover:opacity-80 transition-all"
                          style={{ height: `${(d.value / 10) * 100}%` }} />
                        <span className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>{d.day}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Trends */}
          {activeTab === 'trends' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800 mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>Emotional Trends</h3>
              {insights.chartData.length > 0 ? (
                <>
                  <div className="p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
                    <p className="text-sm text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      Positive moods made up <strong>{insights.positivePercent}%</strong> of your entries this period.
                      {insights.positivePercent >= 60 ? ' Great emotional balance! 🌟' : ' Consider activities that lift your mood.'}
                    </p>
                  </div>
                  <div className="p-6 bg-white border border-slate-200 rounded-2xl">
                    <div className="flex items-end justify-between gap-2 h-40">
                      {insights.chartData.map((d, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2">
                          <span className="text-xs font-bold text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>{d.value}</span>
                          <div className="w-full bg-gradient-to-t from-violet-500 to-pink-500 rounded-t-lg" style={{ height: `${(d.value / 10) * 80}%` }} />
                          <span className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>{d.day}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-slate-500 text-center py-8" style={{ fontFamily: "'Quicksand', sans-serif" }}>Not enough data for trend analysis.</p>
              )}
            </div>
          )}

          {/* Insights */}
          {activeTab === 'insights' && (
            <div className="space-y-4">
              {[
                insights.topMood && {
                  icon: MOOD_EMOJI[insights.topMood[0]] || '😊',
                  title: 'Dominant Mood',
                  description: `"${insights.topMood[0].charAt(0).toUpperCase() + insights.topMood[0].slice(1)}" appeared ${insights.topMood[1]} times — your most frequent emotion this period.`,
                  color: 'from-amber-50 to-yellow-50', borderColor: 'border-amber-200',
                },
                {
                  icon: insights.positivePercent >= 60 ? '🌟' : '💙',
                  title: 'Emotional Balance',
                  description: `${insights.positivePercent}% of your moods were positive. ${insights.positivePercent >= 60 ? 'You had a healthy emotional period!' : 'Consider focusing on mood-lifting activities.'}`,
                  color: insights.positivePercent >= 60 ? 'from-green-50 to-emerald-50' : 'from-orange-50 to-red-50',
                  borderColor: insights.positivePercent >= 60 ? 'border-green-200' : 'border-orange-200',
                },
                {
                  icon: '📊',
                  title: 'Entry Consistency',
                  description: `You logged ${report.entries} entries during this period. ${report.entries >= 14 ? 'Excellent consistency!' : 'Try logging more often for deeper insights.'}`,
                  color: 'from-blue-50 to-cyan-50', borderColor: 'border-blue-200',
                },
              ].filter(Boolean).map((insight, i) => (
                <div key={i} className={`p-5 bg-gradient-to-br ${insight.color} rounded-2xl border ${insight.borderColor}`}>
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{insight.icon}</span>
                    <div>
                      <h4 className="text-lg font-semibold text-slate-800 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>{insight.title}</h4>
                      <p className="text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>{insight.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Recommendations */}
          {activeTab === 'recommendations' && (
            <div className="space-y-4">
              {insights.recommendations.map((rec, i) => (
                <div key={i} className="p-5 bg-white border border-slate-200 rounded-2xl hover:shadow-md transition-all">
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{rec.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>{rec.title}</h4>
                        <span className={`px-3 py-1 rounded-lg text-xs font-medium ${rec.priority === 'high' ? 'bg-red-100 text-red-700' : rec.priority === 'medium' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'}`}
                          style={{ fontFamily: "'Quicksand', sans-serif" }}>
                          {rec.priority}
                        </span>
                      </div>
                      <p className="text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>{rec.suggestion}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-white/90 p-6 border-t border-slate-200/50 flex gap-3 flex-shrink-0">
          <button onClick={handleDownload}
            className="flex-1 py-3 border-2 border-slate-200 text-slate-700 rounded-2xl hover:bg-slate-50 transition-all font-medium flex items-center justify-center gap-2"
            style={{ fontFamily: "'Quicksand', sans-serif" }}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Report
          </button>
          <button onClick={onClose}
            className="flex-1 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl font-medium hover:shadow-lg transition-all hover:scale-105"
            style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Close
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

export default ReportPreview;