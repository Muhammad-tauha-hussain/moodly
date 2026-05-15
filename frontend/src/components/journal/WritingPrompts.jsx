// src/components/journal/WritingPrompts.jsx
import React, { useState } from 'react';

const prompts = [
  { category: 'Gratitude',     prompt: 'What three things brought you joy today, no matter how small?',      icon: '🌸', color: 'from-pink-400 to-rose-400' },
  { category: 'Reflection',    prompt: 'What challenged you today and what did you learn from it?',          icon: '🤔', color: 'from-purple-400 to-indigo-400' },
  { category: 'Growth',        prompt: 'How have you grown or changed in the past week?',                   icon: '🌱', color: 'from-green-400 to-emerald-400' },
  { category: 'Self-Care',     prompt: 'What does your mind and body need right now?',                      icon: '💆', color: 'from-blue-400 to-cyan-400' },
  { category: 'Dreams',        prompt: 'If you could do anything tomorrow, what would it be?',              icon: '✨', color: 'from-amber-400 to-yellow-400' },
  { category: 'Relationships', prompt: 'Who made you feel valued today and why?',                           icon: '💝', color: 'from-red-400 to-pink-400' },
  { category: 'Mindfulness',   prompt: 'Describe what you can see, hear and feel in this exact moment.',    icon: '🧘', color: 'from-teal-400 to-cyan-400' },
  { category: 'Achievement',   prompt: 'What are you most proud of accomplishing this week?',               icon: '🏆', color: 'from-yellow-400 to-orange-400' },
];

const WritingPrompts = ({ onUsePrompt }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentPrompt = prompts[currentIndex];

  const shufflePrompt = () => {
    let next;
    do { next = Math.floor(Math.random() * prompts.length); }
    while (next === currentIndex && prompts.length > 1);
    setCurrentIndex(next);
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Writing Prompts
        </h3>
        <button
          onClick={shufflePrompt}
          className="p-2 hover:bg-violet-50 rounded-xl transition-all duration-300 group"
          title="New prompt"
        >
          <svg className="w-5 h-5 text-slate-600 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      {/* Prompt card */}
      <div className={`mb-6 p-6 bg-gradient-to-br ${currentPrompt.color} rounded-2xl shadow-lg relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full -ml-8 -mb-8" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-3xl">{currentPrompt.icon}</span>
            <span className="text-xs font-semibold text-white/90 uppercase tracking-wider" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {currentPrompt.category}
            </span>
          </div>
          <p className="text-white text-lg leading-relaxed" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {currentPrompt.prompt}
          </p>
        </div>
      </div>

      {/* Actions — pass the actual prompt text to the editor */}
      <div className="space-y-3">
        <button
          onClick={() => onUsePrompt(currentPrompt.prompt)}
          className="w-full py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl font-medium hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Start Writing
        </button>
        <button
          onClick={shufflePrompt}
          className="w-full py-3 border-2 border-slate-200 text-slate-700 rounded-2xl font-medium hover:bg-slate-50 transition-all duration-300"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Show Another Prompt
        </button>
      </div>

      {/* Tip */}
      <div className="mt-6 p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
        <div className="flex items-start gap-3">
          <span className="text-xl">💡</span>
          <p className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            <strong>Tip:</strong> Write freely without judgment. Let your thoughts flow naturally.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WritingPrompts;