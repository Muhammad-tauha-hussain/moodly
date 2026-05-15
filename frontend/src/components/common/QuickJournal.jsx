// src/components/common/QuickJournal.jsx
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const QuickJournal = () => {
  const { addJournal } = useApp();
  const [title, setTitle] = useState('');
  const [journalText, setJournalText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const maxChars = 500;

  const prompts = [
    "What made you smile today?",
    "What are you grateful for?",
    "How did you take care of yourself today?",
    "What challenged you and how did you respond?",
  ];

  const [currentPrompt] = useState(prompts[Math.floor(Math.random() * prompts.length)]);

  const handleSave = async () => {
    if (!journalText.trim()) return;

    setLoading(true);
    setError('');

    try {
      await addJournal({
        title: title.trim() || currentPrompt, // use prompt as title if none given
        content: journalText.trim(),
        isPrivate: true,
      });

      setSuccess(true);
      setTitle('');
      setJournalText('');
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save journal. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const addTag = (tag) => {
    setJournalText((prev) => prev + (prev ? ' ' : '') + tag);
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Quick Journal
          </h3>
          <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Capture your thoughts
          </p>
        </div>
        <span className="text-2xl">📝</span>
      </div>

      {/* Success */}
      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-2xl text-green-700 text-sm text-center" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          ✅ Journal entry saved!
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          {error}
        </div>
      )}

      {/* Writing Prompt */}
      <div className="mb-4 p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
        <div className="flex items-start gap-3">
          <span className="text-xl">💭</span>
          <div>
            <p className="text-xs font-medium text-violet-600 mb-1 uppercase tracking-wide" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Writing Prompt
            </p>
            <p className="text-sm text-slate-700 italic" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {currentPrompt}
            </p>
          </div>
        </div>
      </div>

      {/* Title input */}
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Entry title (optional)"
        maxLength={100}
        className="w-full px-4 py-2 mb-3 bg-white/50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all"
        style={{ fontFamily: "'Quicksand', sans-serif" }}
      />

      {/* Text Area */}
      <div className="relative">
        <textarea
          value={journalText}
          onChange={(e) => setJournalText(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          maxLength={maxChars}
          placeholder="Start writing your thoughts here..."
          className={`w-full h-40 p-4 bg-white/50 border-2 rounded-2xl resize-none transition-all duration-300 outline-none ${
            isFocused
              ? 'border-violet-400 shadow-lg shadow-violet-200/50 bg-white'
              : 'border-slate-200 hover:border-slate-300'
          }`}
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        />
        <div className="absolute bottom-3 right-3 text-xs text-slate-400" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          {journalText.length}/{maxChars}
        </div>
      </div>

      {/* Tag Buttons */}
      <div className="mt-4 flex flex-wrap gap-2">
        {['#grateful', '#reflection', '#goal', '#challenge'].map((tag, index) => (
          <button
            key={index}
            onClick={() => addTag(tag)}
            className="px-3 py-1.5 bg-slate-100/50 hover:bg-violet-100 text-slate-600 hover:text-violet-700 rounded-lg text-xs font-medium transition-all duration-300 border border-slate-200 hover:border-violet-300"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Save Button */}
      <div className="mt-6">
        <button
          onClick={handleSave}
          disabled={!journalText.trim() || loading}
          className={`w-full py-3 rounded-2xl font-medium transition-all duration-300 ${
            journalText.trim() && !loading
              ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-lg hover:shadow-violet-300/50 hover:scale-105'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          {loading ? 'Saving...' : 'Save Entry'}
        </button>
      </div>

      {/* Privacy note */}
      <div className="mt-4 flex items-center gap-2 text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        <span>Your entries are private by default</span>
      </div>
    </div>
  );
};

export default QuickJournal;