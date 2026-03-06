import React, { useState } from 'react';

const MoodQuickLog = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [intensity, setIntensity] = useState(5);

  const moods = [
    { emoji: '😊', label: 'Happy', color: 'from-yellow-400 to-orange-400' },
    { emoji: '😌', label: 'Calm', color: 'from-blue-400 to-cyan-400' },
    { emoji: '😢', label: 'Sad', color: 'from-indigo-400 to-purple-400' },
    { emoji: '😰', label: 'Anxious', color: 'from-red-400 to-pink-400' },
    { emoji: '😴', label: 'Tired', color: 'from-slate-400 to-slate-500' },
    { emoji: '😠', label: 'Angry', color: 'from-orange-500 to-red-500' },
  ];

  const handleLogMood = () => {
    if (selectedMood) {
      console.log('Logging mood:', { mood: selectedMood, intensity });
      // Reset after logging
      setSelectedMood(null);
      setIntensity(5);
    }
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 
          className="text-xl font-semibold text-slate-800"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Quick Mood Log
        </h3>
        <span className="text-2xl">🌙</span>
      </div>

      <p 
        className="text-sm text-slate-600 mb-4"
        style={{ fontFamily: "'Quicksand', sans-serif" }}
      >
        How are you feeling right now?
      </p>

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
            <span 
              className="text-xs font-medium"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {mood.label}
            </span>
          </button>
        ))}
      </div>

      {/* Intensity Slider */}
      {selectedMood && (
        <div className="mb-5 animate-fade-in">
          <label 
            className="block text-sm font-medium text-slate-700 mb-2"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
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
      )}

      {/* Log Button */}
      <button
        onClick={handleLogMood}
        disabled={!selectedMood}
        className={`w-full py-3 rounded-2xl font-medium transition-all duration-300 ${
          selectedMood
            ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-lg hover:shadow-violet-300/50 hover:scale-105'
            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
        }`}
        style={{ fontFamily: "'Quicksand', sans-serif" }}
      >
        {selectedMood ? 'Log Mood' : 'Select a mood'}
      </button>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }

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
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 8px rgba(139, 92, 246, 0.4);
        }
      `}</style>
    </div>
  );
};

export default MoodQuickLog;