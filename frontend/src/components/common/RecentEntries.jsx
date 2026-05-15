// src/components/common/RecentEntries.jsx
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

const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
};

const RecentEntries = () => {
  const navigate = useNavigate();
  const {
    moods, moodsLoading,
    journals, journalsLoading,
  } = useApp();

  // Merge moods and journals, sort by date, take latest 5
  const moodEntries = (moods || []).slice(0, 5).map((m) => ({
    id: m._id,
    type: 'mood',
    mood: m.mood,
    note: m.note,
    intensity: m.intensity,
    time: m.createdAt,
    ...MOOD_CONFIG[m.mood] || { emoji: '😐', color: 'from-slate-400 to-slate-500' },
  }));

  const journalEntries = (journals || []).slice(0, 5).map((j) => ({
    id: j._id,
    type: 'journal',
    title: j.title,
    preview: j.content,
    time: j.createdAt,
    tags: [],
  }));

  const allEntries = [...moodEntries, ...journalEntries]
    .sort((a, b) => new Date(b.time) - new Date(a.time))
    .slice(0, 6);

  const isLoading = moodsLoading || journalsLoading;

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Recent Entries
          </h3>
          <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Your latest activities
          </p>
        </div>
        <button
          onClick={() => navigate('/journal')}
          className="text-sm text-violet-600 hover:text-violet-700 font-medium"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          View All →
        </button>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex justify-center py-10">
          <div className="w-8 h-8 border-4 border-violet-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Entries */}
      {!isLoading && allEntries.length > 0 && (
        <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
          {allEntries.map((entry, index) => (
            <div
              key={entry.id}
              className="group p-4 bg-white/50 hover:bg-white border border-slate-200/50 hover:border-violet-200 rounded-2xl transition-all duration-300 cursor-pointer hover:shadow-md"
              style={{ animation: `slideIn 0.4s ease-out ${index * 0.05}s backwards` }}
            >
              {entry.type === 'mood' ? (
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${entry.color} flex items-center justify-center text-2xl shadow-md flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    {entry.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-slate-800 capitalize" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {entry.mood}
                      </span>
                      <span className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {timeAgo(entry.time)}
                      </span>
                    </div>
                    {entry.note && (
                      <p className="text-sm text-slate-600 truncate" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {entry.note}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-400 to-pink-400 flex items-center justify-center text-2xl shadow-md flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    📔
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-slate-800 truncate" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {entry.title}
                      </span>
                      <span className="text-xs text-slate-500 flex-shrink-0 ml-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {timeAgo(entry.time)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      {entry.preview}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && allEntries.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🌱</div>
          <p className="text-slate-600 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            No entries yet
          </p>
          <p className="text-sm text-slate-500 mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Start tracking your mood to see your journey
          </p>
          <button
            onClick={() => navigate('/mood-tracker')}
            className="px-6 py-2 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Log your first mood
          </button>
        </div>
      )}

      <style jsx>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(241,245,249,0.5); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: linear-gradient(to bottom,#8b5cf6,#ec4899); border-radius: 10px; }
        .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
      `}</style>
    </div>
  );
};

export default RecentEntries;