// src/components/journal/JournalEntries.jsx
import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';

const JournalEntries = ({ viewMode, onEditEntry, onNewEntry }) => {
  const { journals, journalsLoading, deleteJournal } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTag, setFilterTag]     = useState('all');
  const [deletingId, setDeletingId]   = useState(null);

  // Collect all unique tags from real journal entries
  const allTags = useMemo(() => {
    const tagSet = new Set();
    (journals || []).forEach(j => {
      if (j.moodTag) tagSet.add(j.moodTag);
    });
    return ['all', ...Array.from(tagSet)];
  }, [journals]);

  // Filter by search and tag
  const filteredEntries = useMemo(() => {
    return (journals || []).filter(entry => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = !q
        || entry.title?.toLowerCase().includes(q)
        || entry.content?.toLowerCase().includes(q);
      const matchesTag = filterTag === 'all' || entry.moodTag === filterTag;
      return matchesSearch && matchesTag;
    });
  }, [journals, searchQuery, filterTag]);

  const handleDelete = async (e, id) => {
    e.stopPropagation(); // don't open editor
    if (!window.confirm('Delete this journal entry? This cannot be undone.')) return;
    setDeletingId(id);
    try {
      await deleteJournal(id);
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const diff = Math.floor((Date.now() - date) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return `${diff} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const wordCount = (content) =>
    content?.trim().split(/\s+/).filter(w => w.length > 0).length || 0;

  const readTime = (content) =>
    Math.max(1, Math.ceil(wordCount(content) / 200));

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
      {/* Search + Filter */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search entries..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <div className="flex items-center px-4 py-3 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
            <span className="text-sm font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {filteredEntries.length} {filteredEntries.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>
        </div>

        {/* Tag filter chips */}
        {allTags.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {allTags.map(tag => (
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
        )}
      </div>

      {/* Loading */}
      {journalsLoading && (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-violet-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Entries grid/list */}
      {!journalsLoading && filteredEntries.length > 0 && (
        <div className={viewMode === 'grid'
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
          : 'space-y-4'
        }>
          {filteredEntries.map((entry, index) => (
            <div
              key={entry._id}
              onClick={() => onEditEntry(entry)}
              className="group bg-gradient-to-br from-white/50 to-slate-50/50 rounded-2xl p-5 border border-slate-200/50 hover:border-violet-200 hover:shadow-xl transition-all duration-300 cursor-pointer relative"
              style={{ animation: `fadeIn 0.5s ease-out ${index * 0.05}s backwards` }}
            >
              {/* Private badge */}
              {entry.isPrivate && (
                <div className="absolute top-3 right-3 text-xs text-slate-400" title="Private entry">🔒</div>
              )}

              {/* Header */}
              <div className="flex items-start gap-2 mb-3 pr-6">
                {entry.moodTag && (
                  <span className="text-2xl group-hover:scale-125 transition-transform duration-300 flex-shrink-0">
                    {entry.moodTag}
                  </span>
                )}
                <div className="flex-1 min-w-0">
                  <h3
                    className="font-semibold text-slate-800 group-hover:text-violet-600 transition-colors truncate"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {entry.title}
                  </h3>
                  <p className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {formatDate(entry.createdAt)}
                  </p>
                </div>
              </div>

              {/* Preview */}
              <p
                className="text-sm text-slate-600 mb-4 line-clamp-3"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {entry.content}
              </p>

              {/* Meta + Delete */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-200/50">
                <div className="flex gap-3 text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  <span>{wordCount(entry.content)} words</span>
                  <span>~{readTime(entry.content)} min read</span>
                </div>
                {/* Delete button — shown on hover */}
                <button
                  onClick={(e) => handleDelete(e, entry._id)}
                  disabled={deletingId === entry._id}
                  className="p-1.5 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                  title="Delete entry"
                >
                  {deletingId === entry._id
                    ? <div className="w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                    : <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                  }
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!journalsLoading && filteredEntries.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold text-slate-700 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {searchQuery || filterTag !== 'all' ? 'No entries found' : 'Start Your Journal'}
          </h3>
          <p className="text-slate-600 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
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
          from { opacity:0; transform:translateY(10px); }
          to { opacity:1; transform:translateY(0); }
        }
        .line-clamp-3 { display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
      `}</style>
    </div>
  );
};

export default JournalEntries;