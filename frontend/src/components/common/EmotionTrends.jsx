// src/components/common/EmotionTrends.jsx
import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';

const MOOD_EMOJI = {
  happy: '😊', calm: '😌', sad: '😢',
  anxious: '😰', neutral: '😴', angry: '😠',
  excited: '🤩', depressed: '😞',
};

const EmotionTrends = () => {
  const { moods, moodsLoading, moodStats, fetchMoods } = useApp();
  const [timeRange, setTimeRange] = useState('week');

  useEffect(() => {
    const params = {};
    const now = new Date();
    if (timeRange === 'week') {
      const from = new Date(now);
      from.setDate(from.getDate() - 7);
      params.from = from.toISOString();
    } else if (timeRange === 'month') {
      const from = new Date(now);
      from.setMonth(from.getMonth() - 1);
      params.from = from.toISOString();
    }
    fetchMoods({ ...params, limit: 50 });
  }, [timeRange]);

  // Build chart data from last 7 days
  const buildChartData = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      last7.push({
        day: days[d.getDay()],
        date: d.toDateString(),
        moods: [],
      });
    }

    (moods || []).forEach((m) => {
      const mDate = new Date(m.createdAt).toDateString();
      const slot = last7.find((s) => s.date === mDate);
      if (slot) slot.moods.push(m);
    });

    return last7.map((slot) => {
      const avg = slot.moods.length
        ? Math.round(slot.moods.reduce((s, m) => s + (m.intensity || 5), 0) / slot.moods.length)
        : 0;
      const topMood = slot.moods[0]?.mood || null;
      return { day: slot.day, mood: avg, label: topMood ? MOOD_EMOJI[topMood] || '😐' : '–', hasData: slot.moods.length > 0 };
    });
  };

  const chartData = buildChartData();
  const maxMood = 10;
  const withData = chartData.filter((d) => d.hasData);
  const avgMood = withData.length
    ? (withData.reduce((s, d) => s + d.mood, 0) / withData.length).toFixed(1)
    : '–';
  const bestDay = withData.length
    ? withData.reduce((best, d) => (d.mood > best.mood ? d : best), withData[0]).day
    : '–';

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Emotion Trends
          </h3>
          <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Your mood over time
          </p>
        </div>
        <div className="flex gap-2 bg-slate-100/50 p-1 rounded-xl">
          {['week', 'month'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                timeRange === range
                  ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 border border-blue-100">
          <div className="text-xs text-blue-600 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Average</div>
          <div className="text-2xl font-bold text-blue-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>{avgMood}</div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 border border-green-100">
          <div className="text-xs text-green-600 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Best Day</div>
          <div className="text-2xl font-bold text-green-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>{bestDay}</div>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-100">
          <div className="text-xs text-amber-600 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Entries</div>
          <div className="text-2xl font-bold text-amber-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>{withData.reduce((s, d) => s + (d.hasData ? 1 : 0), 0)}</div>
        </div>
      </div>

      {/* Loading */}
      {moodsLoading && (
        <div className="flex justify-center py-10">
          <div className="w-8 h-8 border-4 border-violet-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Chart */}
      {!moodsLoading && (
        <div className="relative h-48 bg-gradient-to-b from-violet-50/30 to-transparent rounded-2xl p-4">
          <div className="h-full flex items-end justify-between gap-2">
            {chartData.map((data, index) => {
              const height = data.hasData ? Math.max(8, (data.mood / maxMood) * 100) : 4;
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col items-center justify-end h-full relative group">
                    {data.hasData && (
                      <div className="absolute -top-10 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-slate-200 text-center z-10">
                        <div className="text-lg">{data.label}</div>
                        <div className="text-xs font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                          {data.mood}/10
                        </div>
                      </div>
                    )}
                    <div
                      className={`w-full rounded-t-xl transition-all duration-500 ${
                        data.hasData
                          ? 'bg-gradient-to-t from-violet-500 to-pink-500 hover:from-violet-600 hover:to-pink-600 cursor-pointer shadow-lg'
                          : 'bg-slate-200'
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-600 font-medium" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {data.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Insight */}
      {moodStats && (
        <div className="mt-4 p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <p className="text-sm font-medium text-slate-800 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Your Insight
              </p>
              <p className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {moodStats.mostFrequent
                  ? `Your most frequent mood is "${moodStats.mostFrequent}" with ${moodStats.total} total entries logged. 🌟`
                  : 'Start logging your moods to see personalized insights!'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmotionTrends;