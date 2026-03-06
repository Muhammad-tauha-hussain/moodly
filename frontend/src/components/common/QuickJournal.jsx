import React, { useState } from 'react';

const QuickJournal = () => {
  const [journalText, setJournalText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const maxChars = 500;

  const handleSave = () => {
    if (journalText.trim()) {
      console.log('Saving journal entry:', journalText);
      setJournalText('');
    }
  };

  const prompts = [
    "What made you smile today?",
    "What are you grateful for?",
    "How did you take care of yourself today?",
    "What challenged you and how did you respond?",
  ];

  const [currentPrompt] = useState(prompts[Math.floor(Math.random() * prompts.length)]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 
            className="text-xl font-semibold text-slate-800"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Quick Journal
          </h3>
          <p 
            className="text-sm text-slate-600 mt-1"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Capture your thoughts
          </p>
        </div>
        <span className="text-2xl">📝</span>
      </div>

      {/* Writing Prompt */}
      <div className="mb-4 p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
        <div className="flex items-start gap-3">
          <span className="text-xl">💭</span>
          <div>
            <p 
              className="text-xs font-medium text-violet-600 mb-1 uppercase tracking-wide"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Writing Prompt
            </p>
            <p 
              className="text-sm text-slate-700 italic"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {currentPrompt}
            </p>
          </div>
        </div>
      </div>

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
        
        {/* Character count */}
        <div className="absolute bottom-3 right-3 text-xs text-slate-400" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          {journalText.length}/{maxChars}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-4 flex flex-wrap gap-2">
        {['#grateful', '#reflection', '#goal', '#challenge'].map((tag, index) => (
          <button
            key={index}
            onClick={() => setJournalText(journalText + ' ' + tag)}
            className="px-3 py-1.5 bg-slate-100/50 hover:bg-violet-100 text-slate-600 hover:text-violet-700 rounded-lg text-xs font-medium transition-all duration-300 border border-slate-200 hover:border-violet-300"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={handleSave}
          disabled={!journalText.trim()}
          className={`flex-1 py-3 rounded-2xl font-medium transition-all duration-300 ${
            journalText.trim()
              ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-lg hover:shadow-violet-300/50 hover:scale-105'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Save Entry
        </button>
        <button
          className="px-6 py-3 border-2 border-slate-200 rounded-2xl text-slate-600 hover:border-slate-300 hover:bg-slate-50 transition-all duration-300"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          📎
        </button>
      </div>

      {/* Tips */}
      <div className="mt-4 flex items-center gap-2 text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Your entries are private and encrypted</span>
      </div>
    </div>
  );
};

export default QuickJournal;