// src/components/common/MoodQuickLog.jsx
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const MoodQuickLog = () => {
  const { addMood } = useApp();
  const [selectedMood, setSelectedMood] = useState(null);
  const [intensity, setIntensity] = useState(5);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const moods = [
    { emoji: '😊', label: 'Happy',   value: 'happy',   color: 'from-yellow-400 to-orange-400' },
    { emoji: '😌', label: 'Calm',    value: 'calm',    color: 'from-blue-400 to-cyan-400' },
    { emoji: '😢', label: 'Sad',     value: 'sad',     color: 'from-indigo-400 to-purple-400' },
    { emoji: '😰', label: 'Anxious', value: 'anxious', color: 'from-red-400 to-pink-400' },
    { emoji: '😴', label: 'Tired',   value: 'neutral', color: 'from-slate-400 to-slate-500' },
    { emoji: '😠', label: 'Angry',   value: 'angry',   color: 'from-orange-500 to-red-500' },
  ];

  const handleLogMood = async () => {
    if (!selectedMood) return;

    setLoading(true);
    setError('');

    try {
      await addMood({
        mood: selectedMood.value,
        note: note.trim(),
        intensity,
      });

      // Success — reset form
      setSuccess(true);
      setSelectedMood(null);
      setIntensity(5);
      setNote('');
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to log mood. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Quick Mood Log
        </h3>
        <span className="text-2xl">🌙</span>
      </div>

      <p className="text-sm text-slate-600 mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
        How are you feeling right now?
      </p>

      {/* Success message */}
      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-2xl text-green-700 text-sm text-center" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          ✅ Mood logged successfully!
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm text-center" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          {error}
        </div>
      )}

      {/* Mood Selection */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {moods.map((mood, index) => (
          <button
            key={index}
            onClick={() => setSelectedMood(mood)}
            className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-300 ${
              selectedMood?.label === mood.label
                ? `bg-gradient-to-br ${mood.color} text-white shadow-lg scale-105`
                : 'bg-slate-100/50 hover:bg-slate-100 text-slate-700'
            }`}
          >
            <span className="text-3xl">{mood.emoji}</span>
            <span className="text-xs font-medium" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {mood.label}
            </span>
          </button>
        ))}
      </div>

      {/* Intensity + Note (shown when mood selected) */}
      {selectedMood && (
        <div className="mb-5 space-y-4 animate-fade-in">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Intensity: {intensity}/10
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={intensity}
              onChange={(e) => setIntensity(parseInt(e.target.value))}
              className="w-full h-2 bg-gradient-to-r from-violet-200 to-pink-200 rounded-full appearance-none cursor-pointer slider"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Add a note (optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What's on your mind?"
              maxLength={200}
              className="w-full px-4 py-2 bg-white/50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            />
          </div>
        </div>
      )}

      {/* Log Button */}
      <button
        onClick={handleLogMood}
        disabled={!selectedMood || loading}
        className={`w-full py-3 rounded-2xl font-medium transition-all duration-300 ${
          selectedMood && !loading
            ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-lg hover:shadow-violet-300/50 hover:scale-105'
            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
        }`}
        style={{ fontFamily: "'Quicksand', sans-serif" }}
      >
        {loading ? 'Saving...' : selectedMood ? 'Log Mood' : 'Select a mood'}
      </button>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.3s ease-out; }
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(139, 92, 246, 0.4);
        }
        .slider::-moz-range-thumb {
          width: 20px; height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
          cursor: pointer; border: none;
          box-shadow: 0 2px 8px rgba(139, 92, 246, 0.4);
        }
      `}</style>
    </div>
  );
};

export default MoodQuickLog;