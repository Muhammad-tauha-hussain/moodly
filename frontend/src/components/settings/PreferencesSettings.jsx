import React, { useState } from 'react';

const PreferencesSettings = () => {
  const [preferences, setPreferences] = useState({
    theme: 'light',
    defaultMoodView: 'calendar',
    journalEditor: 'rich',
    autoSave: true,
    compactMode: false,
    animations: true,
    soundEffects: false
  });

  const togglePreference = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const updatePreference = (key, value) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Appearance */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 
          className="text-2xl font-semibold text-slate-800 mb-6"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Appearance
        </h2>

        {/* Theme */}
        <div className="mb-6">
          <label 
            className="block text-sm font-semibold text-slate-700 mb-3"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Theme
          </label>
          <div className="grid grid-cols-3 gap-3">
            {['light', 'dark', 'auto'].map((theme) => (
              <button
                key={theme}
                onClick={() => updatePreference('theme', theme)}
                className={`p-4 rounded-2xl border-2 transition-all duration-300 ${
                  preferences.theme === theme
                    ? 'border-violet-400 bg-gradient-to-r from-violet-50 to-pink-50 shadow-md'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="text-3xl mb-2">
                  {theme === 'light' ? '☀️' : theme === 'dark' ? '🌙' : '🔄'}
                </div>
                <div 
                  className="text-sm font-medium text-slate-800"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {theme.charAt(0).toUpperCase() + theme.slice(1)}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Compact Mode */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📐</span>
            <div>
              <div 
                className="font-semibold text-slate-800"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Compact Mode
              </div>
              <div 
                className="text-sm text-slate-600"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Reduce spacing for more content
              </div>
            </div>
          </div>
          <button
            onClick={() => togglePreference('compactMode')}
            className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
              preferences.compactMode ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'
            }`}
          >
            <div
              className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                preferences.compactMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            ></div>
          </button>
        </div>
      </div>

      {/* Interface */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 
          className="text-2xl font-semibold text-slate-800 mb-6"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Interface
        </h2>

        <div className="space-y-4">
          {/* Animations */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✨</span>
              <div>
                <div 
                  className="font-semibold text-slate-800"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Animations
                </div>
                <div 
                  className="text-sm text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Enable smooth transitions and effects
                </div>
              </div>
            </div>
            <button
              onClick={() => togglePreference('animations')}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                preferences.animations ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                  preferences.animations ? 'translate-x-6' : 'translate-x-0'
                }`}
              ></div>
            </button>
          </div>

          {/* Sound Effects */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔊</span>
              <div>
                <div 
                  className="font-semibold text-slate-800"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Sound Effects
                </div>
                <div 
                  className="text-sm text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Play sounds for actions
                </div>
              </div>
            </div>
            <button
              onClick={() => togglePreference('soundEffects')}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                preferences.soundEffects ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                  preferences.soundEffects ? 'translate-x-6' : 'translate-x-0'
                }`}
              ></div>
            </button>
          </div>
        </div>
      </div>

      {/* Default Views */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 
          className="text-2xl font-semibold text-slate-800 mb-6"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Default Views
        </h2>

        <div className="space-y-4">
          {/* Default Mood View */}
          <div>
            <label 
              className="block text-sm font-semibold text-slate-700 mb-3"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Default Mood View
            </label>
            <select
              value={preferences.defaultMoodView}
              onChange={(e) => updatePreference('defaultMoodView', e.target.value)}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              <option value="calendar">Calendar View</option>
              <option value="timeline">Timeline View</option>
              <option value="grid">Grid View</option>
            </select>
          </div>

          {/* Journal Editor */}
          <div>
            <label 
              className="block text-sm font-semibold text-slate-700 mb-3"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Journal Editor
            </label>
            <select
              value={preferences.journalEditor}
              onChange={(e) => updatePreference('journalEditor', e.target.value)}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              <option value="rich">Rich Text Editor</option>
              <option value="markdown">Markdown Editor</option>
              <option value="plain">Plain Text</option>
            </select>
          </div>

          {/* Auto Save */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">💾</span>
              <div>
                <div 
                  className="font-semibold text-slate-800"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Auto-Save
                </div>
                <div 
                  className="text-sm text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Automatically save journal entries
                </div>
              </div>
            </div>
            <button
              onClick={() => togglePreference('autoSave')}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                preferences.autoSave ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                  preferences.autoSave ? 'translate-x-6' : 'translate-x-0'
                }`}
              ></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreferencesSettings;