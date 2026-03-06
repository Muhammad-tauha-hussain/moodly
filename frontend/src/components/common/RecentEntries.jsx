import React from 'react';

const RecentEntries = () => {
  const recentEntries = [
    {
      id: 1,
      type: 'mood',
      emoji: '😊',
      mood: 'Happy',
      intensity: 8,
      note: 'Had a great meeting with the team today!',
      time: '2 hours ago',
      color: 'from-yellow-400 to-orange-400'
    },
    {
      id: 2,
      type: 'journal',
      title: 'Reflecting on progress',
      preview: 'I\'ve been noticing how much better I feel when I take time to pause and breathe...',
      time: '5 hours ago',
      tags: ['#reflection', '#growth']
    },
    {
      id: 3,
      type: 'mood',
      emoji: '😌',
      mood: 'Calm',
      intensity: 7,
      note: 'Morning meditation session was peaceful',
      time: '1 day ago',
      color: 'from-blue-400 to-cyan-400'
    },
    {
      id: 4,
      type: 'journal',
      title: 'Grateful moments',
      preview: 'Today I\'m grateful for the small things - my morning coffee, a call with a friend...',
      time: '1 day ago',
      tags: ['#grateful']
    },
    {
      id: 5,
      type: 'mood',
      emoji: '😴',
      mood: 'Tired',
      intensity: 6,
      note: 'Long work day but productive',
      time: '2 days ago',
      color: 'from-slate-400 to-slate-500'
    }
  ];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 
            className="text-xl font-semibold text-slate-800"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Recent Entries
          </h3>
          <p 
            className="text-sm text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Your latest activities
          </p>
        </div>
        <button 
          className="text-sm text-violet-600 hover:text-violet-700 font-medium"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          View All →
        </button>
      </div>

      {/* Entries List */}
      <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
        {recentEntries.map((entry, index) => (
          <div
            key={entry.id}
            className="group p-4 bg-white/50 hover:bg-white border border-slate-200/50 hover:border-violet-200 rounded-2xl transition-all duration-300 cursor-pointer hover:shadow-md"
            style={{
              animation: `slideIn 0.4s ease-out ${index * 0.05}s backwards`
            }}
          >
            {entry.type === 'mood' ? (
              // Mood Entry
              <div className="flex items-start gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${entry.color} flex items-center justify-center text-2xl shadow-md flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  {entry.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span 
                      className="font-semibold text-slate-800"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {entry.mood}
                    </span>
                    <span 
                      className="text-xs text-slate-500"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {entry.time}
                    </span>
                  </div>
                  <p 
                    className="text-sm text-slate-600 truncate"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {entry.note}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${entry.color} rounded-full`}
                        style={{ width: `${(entry.intensity / 10) * 100}%` }}
                      ></div>
                    </div>
                    <span 
                      className="text-xs text-slate-500 font-medium"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {entry.intensity}/10
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              // Journal Entry
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-400 to-pink-400 flex items-center justify-center text-2xl shadow-md flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  📔
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span 
                      className="font-semibold text-slate-800"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {entry.title}
                    </span>
                    <span 
                      className="text-xs text-slate-500"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {entry.time}
                    </span>
                  </div>
                  <p 
                    className="text-sm text-slate-600 line-clamp-2"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {entry.preview}
                  </p>
                  {entry.tags && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {entry.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 bg-violet-100 text-violet-700 text-xs rounded-lg"
                          style={{ fontFamily: "'Quicksand', sans-serif" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State (if no entries) */}
      {recentEntries.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🌱</div>
          <p 
            className="text-slate-600 mb-2"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            No entries yet
          </p>
          <p 
            className="text-sm text-slate-500"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Start tracking your mood to see your journey
          </p>
        </div>
      )}

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(241, 245, 249, 0.5);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #8b5cf6, #ec4899);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #7c3aed, #db2777);
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default RecentEntries;