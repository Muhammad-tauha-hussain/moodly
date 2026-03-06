import React, { useState } from 'react';

const JournalEntries = ({ viewMode, onEditEntry, onNewEntry }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTag, setFilterTag] = useState('all');

  // Mock journal entries
  const entries = [
    {
      id: 1,
      title: 'A Day of Reflection',
      preview: 'Today was one of those days where everything just clicked. I woke up feeling grateful and that energy carried through...',
      content: 'Full content here...',
      date: new Date('2024-02-02'),
      mood: '😊',
      tags: ['#grateful', '#reflection'],
      wordCount: 432,
      readTime: 3
    },
    {
      id: 2,
      title: 'Overcoming Challenges',
      preview: 'Had a tough moment at work today, but I managed to handle it with more grace than I expected. Progress...',
      content: 'Full content here...',
      date: new Date('2024-02-01'),
      mood: '💪',
      tags: ['#work', '#growth'],
      wordCount: 287,
      readTime: 2
    },
    {
      id: 3,
      title: 'Evening Thoughts',
      preview: 'As I sit here watching the sunset, I realize how much I needed this quiet moment. The world feels overwhelming sometimes...',
      content: 'Full content here...',
      date: new Date('2024-01-31'),
      mood: '😌',
      tags: ['#calm', '#nature'],
      wordCount: 512,
      readTime: 4
    },
    {
      id: 4,
      title: 'Weekend Adventures',
      preview: 'Spent the day exploring new trails with friends. There\'s something magical about being in nature...',
      content: 'Full content here...',
      date: new Date('2024-01-30'),
      mood: '🌲',
      tags: ['#adventure', '#friends'],
      wordCount: 645,
      readTime: 5
    },
    {
      id: 5,
      title: 'Creative Breakthrough',
      preview: 'Finally figured out the solution to that problem I\'ve been stuck on for weeks. Sometimes stepping away is the answer...',
      content: 'Full content here...',
      date: new Date('2024-01-29'),
      mood: '💡',
      tags: ['#creative', '#achievement'],
      wordCount: 398,
      readTime: 3
    },
    {
      id: 6,
      title: 'Quiet Sunday Morning',
      preview: 'Woke up early, made coffee, and just sat with my thoughts. These simple moments are becoming my favorite...',
      content: 'Full content here...',
      date: new Date('2024-01-28'),
      mood: '☕',
      tags: ['#peaceful', '#morning'],
      wordCount: 221,
      readTime: 2
    }
  ];

  const allTags = ['all', '#grateful', '#reflection', '#work', '#growth', '#calm', '#nature', '#adventure', '#friends', '#creative'];

  const filteredEntries = entries.filter(entry => {
    const matchesSearch = entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.preview.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = filterTag === 'all' || entry.tags.includes(filterTag);
    return matchesSearch && matchesTag;
  });

  const formatDate = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return `${diff} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
      {/* Search and Filter */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search entries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Results count */}
          <div className="flex items-center px-4 py-3 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
            <span 
              className="text-sm font-medium text-slate-700"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {filteredEntries.length} {filteredEntries.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>
        </div>

        {/* Tag filters */}
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilterTag(tag)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                filterTag === tag
                  ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-md scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Entries */}
      {filteredEntries.length > 0 ? (
        <div className={`${
          viewMode === 'grid'
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
            : 'space-y-4'
        }`}>
          {filteredEntries.map((entry, index) => (
            <div
              key={entry.id}
              onClick={() => onEditEntry(entry)}
              className="group bg-gradient-to-br from-white/50 to-slate-50/50 rounded-2xl p-5 border border-slate-200/50 hover:border-violet-200 hover:shadow-xl transition-all duration-300 cursor-pointer"
              style={{
                animation: `fadeIn 0.5s ease-out ${index * 0.05}s backwards`
              }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl group-hover:scale-125 transition-transform duration-300">
                    {entry.mood}
                  </span>
                  <div>
                    <h3 
                      className="font-semibold text-slate-800 group-hover:text-violet-600 transition-colors line-clamp-1"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {entry.title}
                    </h3>
                    <p 
                      className="text-xs text-slate-500"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {formatDate(entry.date)}
                    </p>
                  </div>
                </div>
                <button className="p-2 hover:bg-violet-50 rounded-xl opacity-0 group-hover:opacity-100 transition-all">
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </button>
              </div>

              {/* Preview */}
              <p 
                className="text-sm text-slate-600 mb-4 line-clamp-3"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {entry.preview}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-3">
                {entry.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-violet-100 text-violet-700 text-xs rounded-lg"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Meta info */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-200/50">
                <span 
                  className="text-xs text-slate-500"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {entry.wordCount} words
                </span>
                <span 
                  className="text-xs text-slate-500"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {entry.readTime} min read
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Empty state
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📝</div>
          <h3 
            className="text-xl font-semibold text-slate-700 mb-2"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {searchQuery || filterTag !== 'all' ? 'No entries found' : 'Start Your Journal'}
          </h3>
          <p 
            className="text-slate-600 mb-6"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {searchQuery || filterTag !== 'all' 
              ? 'Try adjusting your search or filters'
              : 'Your thoughts and reflections will appear here'}
          </p>
          {!searchQuery && filterTag === 'all' && (
            <button
              onClick={onNewEntry}
              className="px-8 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Write Your First Entry
            </button>
          )}
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default JournalEntries;