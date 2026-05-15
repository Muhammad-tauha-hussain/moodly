// src/components/journal/JournalEditor.jsx
import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';

const MOOD_EMOJIS = ['😊', '😌', '😢', '😰', '😠', '😴', '😐', '🤩', '💭', '🌟', '💪', '🌸'];

const quickTags = [
  '#grateful', '#reflection', '#work', '#family',
  '#friends', '#health', '#achievement', '#challenge', '#growth', '#peaceful',
];

const JournalEditor = ({ entry, initialPrompt = '', onClose }) => {
  const { addJournal, updateJournal } = useApp();

  const [formData, setFormData] = useState({
    title: '',
    content: initialPrompt ? `Prompt: ${initialPrompt}\n\n` : '',
    moodTag: '😊',
    tags: [],
    isPrivate: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  // Load existing entry data for editing
  useEffect(() => {
    if (entry) {
      setFormData({
        title:   entry.title   || '',
        content: entry.content || '',
        moodTag: entry.moodTag || '😊',
        tags:    entry.tags    || [],
        isPrivate: entry.isPrivate ?? true,
      });
    }
  }, [entry]);

  // Live word/char count
  const words = formData.content.trim()
    ? formData.content.trim().split(/\s+/).filter(w => w.length > 0).length
    : 0;
  const chars = formData.content.length;
  const readTime = Math.max(1, Math.ceil(words / 200));

  const toggleTag = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag],
    }));
  };

  const handleSave = async () => {
    if (!formData.title.trim() && !formData.content.trim()) return;

    // Need at least a title or use a generated one
    const title = formData.title.trim() || `Entry — ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
    const content = formData.content.trim();

    if (!content || content.length < 10) {
      setError('Please write at least a few words before saving.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const payload = {
        title,
        content,
        moodTag: formData.moodTag,
        isPrivate: formData.isPrivate,
      };

      if (entry?._id) {
        // Update existing
        await updateJournal(entry._id, payload);
      } else {
        // Create new
        await addJournal(payload);
      }

      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save entry. Please try again.');
      setLoading(false);
    }
  };

  const canSave = (formData.title.trim() || formData.content.trim()) && !loading;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-white/50 flex flex-col">

        {/* Header */}
        <div className="bg-gradient-to-r from-violet-500 to-pink-500 text-white p-6 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                {entry ? 'Edit Entry' : 'New Journal Entry'}
              </h2>
              <div className="text-xs bg-white/20 px-3 py-1 rounded-lg" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Private toggle */}
              <button
                onClick={() => setFormData(prev => ({ ...prev, isPrivate: !prev.isPrivate }))}
                className="flex items-center gap-1 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-xl transition-colors text-xs font-medium"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
                title={formData.isPrivate ? 'Private entry' : 'Public entry'}
              >
                {formData.isPrivate ? '🔒 Private' : '🌐 Public'}
              </button>
              <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-xl transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Editor body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">

          {/* Error */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {error}
            </div>
          )}

          {/* Title */}
          <input
            type="text"
            placeholder="Give your entry a title..."
            value={formData.title}
            onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
            maxLength={150}
            className="w-full text-3xl font-light text-slate-800 placeholder-slate-300 border-none outline-none bg-transparent"
            style={{ fontFamily: "'Playfair Display', serif" }}
          />

          {/* Mood Selector */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              How are you feeling?
            </label>
            <div className="flex flex-wrap gap-2">
              {MOOD_EMOJIS.map(mood => (
                <button
                  key={mood}
                  onClick={() => setFormData(prev => ({ ...prev, moodTag: mood }))}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 ${
                    formData.moodTag === mood
                      ? 'bg-gradient-to-br from-violet-500 to-pink-500 shadow-lg scale-110'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Your thoughts
            </label>
            <textarea
              value={formData.content}
              onChange={e => setFormData(prev => ({ ...prev, content: e.target.value }))}
              placeholder="Start writing... Let your thoughts flow freely. This is your safe space."
              className="w-full h-80 p-6 bg-slate-50/50 border-2 border-slate-200 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all text-slate-800 leading-relaxed"
              style={{ fontFamily: "'Quicksand', sans-serif", fontSize: '16px' }}
            />
            <div className="flex items-center justify-between mt-2 text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              <div className="flex gap-4">
                <span>{words} words</span>
                <span>{chars} characters</span>
                <span>~{readTime} min read</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>{formData.isPrivate ? 'Private entry' : 'Shared entry'}</span>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Tags
            </label>
            <div className="flex flex-wrap gap-2">
              {quickTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    formData.tags.includes(tag)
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

          {/* Writing Tips */}
          <div className="p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
            <div className="flex items-start gap-3">
              <span className="text-xl">💡</span>
              <div>
                <p className="text-sm font-medium text-slate-800 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Writing Tips</p>
                <ul className="text-xs text-slate-600 space-y-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  <li>• Write without judgment — this is your space</li>
                  <li>• Be honest about your feelings</li>
                  <li>• Notice patterns and triggers over time</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white/90 backdrop-blur-xl p-6 border-t border-slate-200/50 flex gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-2xl hover:bg-slate-50 transition-all font-medium"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!canSave}
            className={`flex-1 py-3 rounded-2xl font-medium transition-all duration-300 ${
              canSave
                ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-lg hover:shadow-violet-300/50 hover:scale-105'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {loading ? 'Saving...' : entry ? 'Update Entry' : 'Save Entry'}
          </button>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600&family=Quicksand:wght@300;400;500;600;700&display=swap');
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        .animate-fade-in { animation: fadeIn 0.3s ease-out; }
        .custom-scrollbar::-webkit-scrollbar { width:8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background:rgba(241,245,249,0.5); border-radius:10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background:linear-gradient(to bottom,#8b5cf6,#ec4899); border-radius:10px; }
      `}</style>
    </div>
  );
};

export default JournalEditor;