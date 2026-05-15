// src/components/reports/ReportsList.jsx
import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';

const MOOD_SCORE = {
  happy: 8, excited: 9, calm: 7, neutral: 5,
  sad: 3, anxious: 4, angry: 2, depressed: 2,
};

const MOOD_EMOJI = {
  happy: '😊', excited: '🤩', calm: '😌', neutral: '😐',
  sad: '😢', anxious: '😰', angry: '😠', depressed: '😞',
};

// Generate report objects from real mood data
const buildReports = (moods, journals) => {
  if (!moods || moods.length === 0) return [];

  const reports = [];
  const now = new Date();

  // Generate last 4 weekly reports
  for (let w = 0; w < 4; w++) {
    const end = new Date(now);
    end.setDate(end.getDate() - w * 7);
    const start = new Date(end);
    start.setDate(start.getDate() - 7);

    const weekMoods = moods.filter(m => {
      const d = new Date(m.createdAt);
      return d >= start && d <= end;
    });

    if (weekMoods.length === 0) continue;

    const avgScore = weekMoods.reduce((s, m) => s + (MOOD_SCORE[m.mood] || 5), 0) / weekMoods.length;

    // Compare with prior week
    const prevStart = new Date(start); prevStart.setDate(prevStart.getDate() - 7);
    const prevMoods = moods.filter(m => {
      const d = new Date(m.createdAt);
      return d >= prevStart && d < start;
    });
    const prevAvg = prevMoods.length
      ? prevMoods.reduce((s, m) => s + (MOOD_SCORE[m.mood] || 5), 0) / prevMoods.length
      : avgScore;
    const improvement = prevAvg > 0 ? Math.round(((avgScore - prevAvg) / prevAvg) * 100) : 0;

    const counts = {};
    weekMoods.forEach(m => { counts[m.mood] = (counts[m.mood] || 0) + 1; });
    const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'neutral';

    const weekJournals = (journals || []).filter(j => {
      const d = new Date(j.createdAt);
      return d >= start && d <= end;
    });

    reports.push({
      id: `weekly-${w}`,
      title: `Weekly Report — ${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} to ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`,
      type: 'weekly',
      date: end,
      dominantEmotion: MOOD_EMOJI[dominant] || '😐',
      avgMood: avgScore.toFixed(1),
      improvement,
      moodEntries: weekMoods.length,
      journalEntries: weekJournals.length,
      entries: weekMoods.length + weekJournals.length,
      preview: improvement > 0
        ? `Mood improved by ${improvement}% this week with ${weekMoods.length} check-ins logged.`
        : improvement < 0
        ? `A challenging week. Mood dipped ${Math.abs(improvement)}% — self-care is important.`
        : `A steady week with ${weekMoods.length} mood logs. Keep up the consistency!`,
      // Raw data for preview modal
      _moods: weekMoods,
    });
  }

  // Generate last 2 monthly reports
  for (let mo = 0; mo < 2; mo++) {
    const monthDate = new Date(now.getFullYear(), now.getMonth() - mo, 1);
    const monthEnd  = new Date(now.getFullYear(), now.getMonth() - mo + 1, 0);

    const monthMoods = moods.filter(m => {
      const d = new Date(m.createdAt);
      return d >= monthDate && d <= monthEnd;
    });

    if (monthMoods.length === 0) continue;

    const avgScore = monthMoods.reduce((s, m) => s + (MOOD_SCORE[m.mood] || 5), 0) / monthMoods.length;
    const counts = {};
    monthMoods.forEach(m => { counts[m.mood] = (counts[m.mood] || 0) + 1; });
    const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'neutral';

    const monthJournals = (journals || []).filter(j => {
      const d = new Date(j.createdAt);
      return d >= monthDate && d <= monthEnd;
    });

    reports.push({
      id: `monthly-${mo}`,
      title: `Monthly Report — ${monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`,
      type: 'monthly',
      date: monthEnd,
      dominantEmotion: MOOD_EMOJI[dominant] || '😐',
      avgMood: avgScore.toFixed(1),
      improvement: 0,
      moodEntries: monthMoods.length,
      journalEntries: monthJournals.length,
      entries: monthMoods.length + monthJournals.length,
      preview: `${monthMoods.length} mood check-ins logged in ${monthDate.toLocaleDateString('en-US', { month: 'long' })}. Avg score: ${avgScore.toFixed(1)}/10.`,
      _moods: monthMoods,
    });
  }

  return reports.sort((a, b) => new Date(b.date) - new Date(a.date));
};

const ReportsList = ({ onViewReport }) => {
  const { moods, journals, moodsLoading } = useApp();
  const [filter, setFilter] = useState('all');

  const reports = useMemo(() => buildReports(moods, journals), [moods, journals]);
  const filtered = filter === 'all' ? reports : reports.filter(r => r.type === filter);

  const getImprovementColor = (v) => v > 10 ? 'text-green-600' : v > 0 ? 'text-blue-600' : 'text-orange-600';
  const getImprovementBg   = (v) => v > 10 ? 'from-green-50 to-emerald-50 border-green-200' : v > 0 ? 'from-blue-50 to-cyan-50 border-blue-200' : 'from-orange-50 to-red-50 border-orange-200';

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Your Reports</h3>
          <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {filtered.length} {filter === 'all' ? 'total' : filter} {filtered.length === 1 ? 'report' : 'reports'}
          </p>
        </div>
        <div className="flex gap-2 bg-slate-100/50 p-1 rounded-2xl">
          {['all', 'weekly', 'monthly'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${filter === f ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
              style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {moodsLoading && (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-violet-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {!moodsLoading && filtered.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((report, index) => (
            <div key={report.id} onClick={() => onViewReport(report)}
              className="group bg-gradient-to-br from-white/50 to-slate-50/50 rounded-2xl p-5 border border-slate-200/50 hover:border-violet-200 hover:shadow-xl transition-all duration-300 cursor-pointer"
              style={{ animation: `fadeIn 0.5s ease-out ${index * 0.05}s backwards` }}>

              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl group-hover:scale-125 transition-transform duration-300">{report.dominantEmotion}</span>
                    <h4 className="font-semibold text-slate-800 group-hover:text-violet-600 transition-colors text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      {report.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {report.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <div className={`px-3 py-1 rounded-lg text-xs font-medium ${report.type === 'weekly' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}
                  style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  {report.type}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="text-center p-2 bg-slate-100/50 rounded-xl">
                  <div className="text-lg font-bold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>{report.avgMood}</div>
                  <div className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Avg Mood</div>
                </div>
                <div className={`text-center p-2 bg-gradient-to-br ${getImprovementBg(report.improvement)} rounded-xl`}>
                  <div className={`text-lg font-bold ${getImprovementColor(report.improvement)}`} style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {report.improvement > 0 ? '+' : ''}{report.improvement}%
                  </div>
                  <div className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Change</div>
                </div>
                <div className="text-center p-2 bg-slate-100/50 rounded-xl">
                  <div className="text-lg font-bold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>{report.entries}</div>
                  <div className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Entries</div>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-4 line-clamp-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>{report.preview}</p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200/50">
                <span className="text-sm text-violet-600 font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  View Report
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {!moodsLoading && filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-xl font-semibold text-slate-700 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>No Reports Yet</h3>
          <p className="text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Log your moods regularly to auto-generate reports here.</p>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
      `}</style>
    </div>
  );
};

export default ReportsList;