// src/components/common/WeeklyOverview.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const MOOD_CONFIG = {
  happy:    { emoji: '😊', color: 'from-yellow-400 to-orange-400' },
  calm:     { emoji: '😌', color: 'from-blue-400 to-cyan-400' },
  sad:      { emoji: '😢', color: 'from-indigo-400 to-purple-400' },
  anxious:  { emoji: '😰', color: 'from-red-400 to-pink-400' },
  neutral:  { emoji: '😴', color: 'from-slate-400 to-slate-500' },
  angry:    { emoji: '😠', color: 'from-orange-500 to-red-500' },
  excited:  { emoji: '🤩', color: 'from-pink-400 to-rose-400' },
  depressed:{ emoji: '😞', color: 'from-gray-400 to-gray-600' },
};

const WeeklyOverview = () => {
  const navigate = useNavigate();
  const { moods, moodsLoading } = useApp();

  // Filter to this week's moods
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const weekMoods = (moods || []).filter((m) => new Date(m.createdAt) >= weekAgo);

  // Count by mood type
  const counts = {};
  weekMoods.forEach((m) => {
    counts[m.mood] = (counts[m.mood] || 0) + 1;
  });

  const total = weekMoods.length;

  const emotionData = Object.entries(counts)
    .map(([mood, count]) => ({
      mood,
      count,
      percentage: Math.round((count / total) * 100),
      ...(MOOD_CONFIG[mood] || { emoji: '😐', color: 'from-slate-400 to-slate-500' }),
      label: mood.charAt(0).toUpperCase() + mood.slice(1),
    }))
    .sort((a, b) => b.count - a.count);

  const dominant = emotionData[0];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-slate-800 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Weekly Overview
        </h3>
        <p className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Your emotional landscape
        </p>
      </div>

      {moodsLoading && (
        <div className="flex justify-center py-10">
          <div className="w-8 h-8 border-4 border-violet-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {!moodsLoading && total === 0 && (
        <div className="text-center py-8">
          <div className="text-5xl mb-3">🌱</div>
          <p className="text-slate-500 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            No moods logged this week yet
          </p>
        </div>
      )}

      {!moodsLoading && dominant && (
        <>
          {/* Dominant Emotion */}
          <div className="mb-6 text-center">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full blur-xl opacity-60 animate-pulse-slow" />
              <div className={`relative bg-gradient-to-br ${dominant.color} rounded-full w-32 h-32 flex items-center justify-center shadow-xl`}>
                <div className="text-center">
                  <div className="text-5xl mb-1">{dominant.emoji}</div>
                  <div className="text-white text-sm font-medium" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {dominant.percentage}%
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-3 text-sm font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Mostly {dominant.label}
            </p>
          </div>

          {/* Breakdown */}
          <div className="space-y-3">
            {emotionData.map((emotion, index) => (
              <div key={index} className="group">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{emotion.emoji}</span>
                    <span className="text-sm font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      {emotion.label}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {emotion.count} {emotion.count === 1 ? 'time' : 'times'}
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${emotion.color} rounded-full transition-all duration-1000`}
                    style={{ width: `${emotion.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-6 p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <p className="text-sm font-medium text-slate-800 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Week Summary
                </p>
                <p className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  You logged {total} mood {total === 1 ? 'entry' : 'entries'} this week. {total >= 5 ? 'Great consistency! 🌱' : 'Keep logging to see your patterns!'}
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      <button
        onClick={() => navigate('/analytics')}
        className="w-full mt-4 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl font-medium hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
        style={{ fontFamily: "'Quicksand', sans-serif" }}
      >
        View Detailed Report
      </button>

      <style jsx>{`
        @keyframes pulseSlow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        .animate-pulse-slow { animation: pulseSlow 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default WeeklyOverview;