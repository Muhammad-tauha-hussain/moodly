// src/components/settings/PreferencesSettings.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import { useSound } from '../../context/SoundContext';

const Toggle = ({ value, onToggle }) => (
  <button
    onClick={onToggle}
    className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
      value ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'
    }`}
  >
    <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow transition-transform duration-300 ${value ? 'translate-x-6' : 'translate-x-0'}`} />
  </button>
);

const PreferencesSettings = () => {
  const { user, updateUser } = useAuth();
  const { soundEnabled, toggleSound } = useSound(); // ✅ Fix 1 — moved INSIDE the component

  const [prefs, setPrefs] = useState({
    theme: 'light',
    notifications: true,
    compactMode: false,
    animations: true,
    soundEffects: false,
    defaultMoodView: 'calendar',
    journalEditor: 'rich',
    autoSave: true,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.preferences) {
      setPrefs(prev => ({
        ...prev,
        theme: user.preferences.theme || 'light',
        notifications: user.preferences.notifications ?? true,
        compactMode: user.preferences.compactMode ?? false,
        animations: user.preferences.animations ?? true,
        soundEffects: user.preferences.soundEffects ?? false,
        defaultMoodView: user.preferences.defaultMoodView || 'calendar',
        journalEditor: user.preferences.journalEditor || 'rich',
        autoSave: user.preferences.autoSave ?? true,
      }));
    }
  }, [user]);

  const toggle = (key) => setPrefs(prev => ({ ...prev, [key]: !prev[key] }));
  const update = (key, value) => setPrefs(prev => ({ ...prev, [key]: value }));

  // ✅ Fix 2 — sound toggle now fires BOTH toggleSound (plays/pauses music) AND toggle (keeps prefs in sync for API)
  const handleToggle = (key) => {
    if (key === 'soundEffects') {
      toggleSound();
      toggle('soundEffects');
    } else {
      toggle(key);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError('');
    setSuccess('');
    try {
      const response = await authAPI.updatePreferences({
        theme: prefs.theme,
        notifications: prefs.notifications,
        compactMode: prefs.compactMode,
        animations: prefs.animations,
        soundEffects: prefs.soundEffects,
        defaultMoodView: prefs.defaultMoodView,
        journalEditor: prefs.journalEditor,
        autoSave: prefs.autoSave,
      });
      updateUser(response.data.user);
      setSuccess('Preferences saved!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save preferences.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {success && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-2xl text-green-700 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          ✅ {success}
        </div>
      )}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          {error}
        </div>
      )}

      {/* Appearance */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Appearance
        </h2>

        {/* Theme */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Theme
          </label>
          <div className="grid grid-cols-3 gap-3">
            {['light', 'dark', 'auto'].map((theme) => (
              <button
                key={theme}
                onClick={() => update('theme', theme)}
                className={`p-4 rounded-2xl border-2 transition-all duration-300 ${
                  prefs.theme === theme
                    ? 'border-violet-400 bg-gradient-to-r from-violet-50 to-pink-50 shadow-md'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="text-3xl mb-2">
                  {theme === 'light' ? '☀️' : theme === 'dark' ? '🌙' : '🔄'}
                </div>
                <div className="text-sm font-medium text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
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
              <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Compact Mode</div>
              <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Reduce spacing for more content</div>
            </div>
          </div>
          <Toggle value={prefs.compactMode} onToggle={() => handleToggle('compactMode')} />
        </div>
      </div>

      {/* Interface */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Interface
        </h2>
        <div className="space-y-4">
          {[
            { key: 'animations',    icon: '✨', label: 'Animations',    desc: 'Enable smooth transitions and effects' },
            { key: 'soundEffects',  icon: '🔊', label: 'Sound Effects', desc: 'Play sounds for actions' },
            { key: 'notifications', icon: '🔔', label: 'Notifications', desc: 'Allow app notifications' },
          ].map(({ key, icon, label, desc }) => (
            <div key={key} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{icon}</span>
                <div>
                  <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>{label}</div>
                  <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>{desc}</div>
                </div>
              </div>
              {/* ✅ Fix 3 — soundEffects toggle reads from soundEnabled (SoundContext), not just prefs */}
              <Toggle
                value={key === 'soundEffects' ? soundEnabled : prefs[key]}
                onToggle={() => handleToggle(key)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Default Views */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Default Views
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Default Mood View
            </label>
            <select
              value={prefs.defaultMoodView}
              onChange={(e) => update('defaultMoodView', e.target.value)}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              <option value="calendar">Calendar View</option>
              <option value="timeline">Timeline View</option>
              <option value="grid">Grid View</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Journal Editor
            </label>
            <select
              value={prefs.journalEditor}
              onChange={(e) => update('journalEditor', e.target.value)}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              <option value="rich">Rich Text Editor</option>
              <option value="markdown">Markdown Editor</option>
              <option value="plain">Plain Text</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">💾</span>
              <div>
                <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Auto-Save</div>
                <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Automatically save journal entries</div>
              </div>
            </div>
            <Toggle value={prefs.autoSave} onToggle={() => handleToggle('autoSave')} />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className={`px-8 py-3 rounded-2xl font-medium transition-all duration-300 ${
            isSaving
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-lg hover:scale-105'
          }`}
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          {isSaving ? 'Saving...' : 'Save Preferences'}
        </button>
      </div>
    </div>
  );
};

export default PreferencesSettings;