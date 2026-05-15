// src/components/mood-tracker/TodaysSummary.jsx
import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

const MOOD_CONFIG = {
  happy:    { emoji: '😊', color: 'from-yellow-400 to-orange-400' },
  calm:     { emoji: '😌', color: 'from-blue-400 to-cyan-400' },
  sad:      { emoji: '😢', color: 'from-indigo-400 to-purple-400' },
  anxious:  { emoji: '😰', color: 'from-red-400 to-pink-400' },
  neutral:  { emoji: '😐', color: 'from-slate-400 to-slate-500' },
  angry:    { emoji: '😠', color: 'from-orange-500 to-red-500' },
  excited:  { emoji: '🤩', color: 'from-pink-400 to-rose-400' },
  depressed:{ emoji: '😞', color: 'from-gray-400 to-gray-600' },
};

const MOOD_SCORE = {
  happy: 8, excited: 9, calm: 7, neutral: 5,
  sad: 3, anxious: 4, angry: 2, depressed: 2,
};

const TodaysSummary = ({ onLogMood }) => {
  const { moods, deleteMood } = useApp();
  const [deletingId, setDeletingId] = useState(null);

  // Filter moods logged today
  const todaysMoods = useMemo(() => {
    const todayStr = new Date().toDateString();
    return (moods || [])
      .filter(m => new Date(m.createdAt).toDateString() === todayStr)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }, [moods]);

  const avgScore = todaysMoods.length > 0
    ? (todaysMoods.reduce((s, m) => s + (MOOD_SCORE[m.mood] || 5), 0) / todaysMoods.length).toFixed(1)
    : 0;

  // Most frequent mood today
  const dominantMood = useMemo(() => {
    if (todaysMoods.length === 0) return null;
    const counts = {};
    todaysMoods.forEach(m => { counts[m.mood] = (counts[m.mood] || 0) + 1; });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    return MOOD_CONFIG[top] || { emoji: '😐', color: 'from-slate-400 to-slate-500' };
  }, [todaysMoods]);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deleteMood(id);
    } finally {
      setDeletingId(null);
    }
  };

  const formatTime = (dateStr) =>
    new Date(dateStr).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Today's Journey
          </h3>
          <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <button
          onClick={onLogMood}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          <span className="text-xl">+</span>
          <span className="font-medium">Log Mood</span>
        </button>
      </div>

      {todaysMoods.length > 0 ? (
        <>
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-4 border border-violet-100">
              <div className="text-xs text-violet-600 mb-2 uppercase tracking-wide" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Entries Today
              </div>
              <div className="text-3xl font-bold text-violet-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {todaysMoods.length}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 border border-blue-100">
              <div className="text-xs text-blue-600 mb-2 uppercase tracking-wide" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Avg Score
              </div>
              <div className="text-3xl font-bold text-blue-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {avgScore}
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-100">
              <div className="text-xs text-amber-600 mb-2 uppercase tracking-wide" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Dominant
              </div>
              <div className="text-3xl">{dominantMood?.emoji || '—'}</div>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Today's Timeline
            </h4>
            {todaysMoods.map((mood) => {
              const config = MOOD_CONFIG[mood.mood] || { emoji: '😐', color: 'from-slate-400 to-slate-500' };
              return (
                <div
                  key={mood._id}
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-slate-50/50 to-white/50 rounded-2xl border border-slate-200/50 hover:border-violet-200 hover:shadow-md transition-all duration-300 group"
                >
                  {/* Time */}
                  <div className="text-center min-w-[70px]">
                    <div className="text-sm font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      {formatTime(mood.createdAt)}
                    </div>
                  </div>

                  {/* Emoji */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                    {config.emoji}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="font-semibold text-slate-800 capitalize" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      {mood.mood}
                    </div>
                    {mood.note && (
                      <div className="text-xs text-slate-500 mt-0.5 truncate" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {mood.note}
                      </div>
                    )}
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${config.color} rounded-full`}
                          style={{ width: `${((MOOD_SCORE[mood.mood] || 5) / 10) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500 font-medium min-w-[35px]" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {MOOD_SCORE[mood.mood] || 5}/10
                      </span>
                    </div>
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(mood._id)}
                    disabled={deletingId === mood._id}
                    className="p-2 hover:bg-red-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100"
                    title="Delete this entry"
                  >
                    {deletingId === mood._id
                      ? <div className="w-5 h-5 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                      : <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    }
                  </button>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4 animate-float">🌅</div>
          <h4 className="text-xl font-medium text-slate-700 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Start Your Day
          </h4>
          <p className="text-slate-600 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Take a moment to check in with yourself
          </p>
          <button
            onClick={onLogMood}
            className="px-8 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Log Your First Mood Today
          </button>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default TodaysSummary;