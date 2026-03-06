import React, { useState } from 'react';

const PrivacySettings = () => {
  const [privacy, setPrivacy] = useState({
    privateMode: true,
    biometricAuth: false,
    twoFactorAuth: false,
    encryptJournals: true,
    hidePreview: false,
    pinLock: false,
    autoLockTime: '5'
  });

  const [showPinSetup, setShowPinSetup] = useState(false);

  const togglePrivacy = (key) => {
    setPrivacy(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const updatePrivacy = (key, value) => {
    setPrivacy(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Security */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 
          className="text-2xl font-semibold text-slate-800 mb-6"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Security
        </h2>

        <div className="space-y-4">
          {/* Two-Factor Authentication */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔐</span>
              <div>
                <div 
                  className="font-semibold text-slate-800"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Two-Factor Authentication
                </div>
                <div 
                  className="text-sm text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Add an extra layer of security
                </div>
              </div>
            </div>
            <button
              onClick={() => togglePrivacy('twoFactorAuth')}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                privacy.twoFactorAuth ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                  privacy.twoFactorAuth ? 'translate-x-6' : 'translate-x-0'
                }`}
              ></div>
            </button>
          </div>

          {/* Biometric Authentication */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">👆</span>
              <div>
                <div 
                  className="font-semibold text-slate-800"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Biometric Authentication
                </div>
                <div 
                  className="text-sm text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Use fingerprint or Face ID
                </div>
              </div>
            </div>
            <button
              onClick={() => togglePrivacy('biometricAuth')}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                privacy.biometricAuth ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                  privacy.biometricAuth ? 'translate-x-6' : 'translate-x-0'
                }`}
              ></div>
            </button>
          </div>

          {/* PIN Lock */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔢</span>
              <div className="flex-1">
                <div 
                  className="font-semibold text-slate-800"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  PIN Lock
                </div>
                <div 
                  className="text-sm text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Require PIN to access app
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                togglePrivacy('pinLock');
                if (!privacy.pinLock) setShowPinSetup(true);
              }}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                privacy.pinLock ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                  privacy.pinLock ? 'translate-x-6' : 'translate-x-0'
                }`}
              ></div>
            </button>
          </div>

          {/* Auto Lock */}
          {privacy.pinLock && (
            <div className="p-4 bg-violet-50 rounded-2xl border border-violet-200 animate-slide-in">
              <label 
                className="block text-sm font-semibold text-slate-700 mb-3"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Auto-Lock After
              </label>
              <select
                value={privacy.autoLockTime}
                onChange={(e) => updatePrivacy('autoLockTime', e.target.value)}
                className="w-full px-4 py-3 bg-white border-2 border-violet-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                <option value="1">1 minute</option>
                <option value="5">5 minutes</option>
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="never">Never</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Privacy */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 
          className="text-2xl font-semibold text-slate-800 mb-6"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Privacy
        </h2>

        <div className="space-y-4">
          {/* Private Mode */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🕶️</span>
              <div>
                <div 
                  className="font-semibold text-slate-800"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Private Mode
                </div>
                <div 
                  className="text-sm text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Hide content in app switcher
                </div>
              </div>
            </div>
            <button
              onClick={() => togglePrivacy('privateMode')}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                privacy.privateMode ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                  privacy.privateMode ? 'translate-x-6' : 'translate-x-0'
                }`}
              ></div>
            </button>
          </div>

          {/* Encrypt Journals */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔒</span>
              <div>
                <div 
                  className="font-semibold text-slate-800"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Encrypt Journal Entries
                </div>
                <div 
                  className="text-sm text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  End-to-end encryption for journals
                </div>
              </div>
            </div>
            <button
              onClick={() => togglePrivacy('encryptJournals')}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                privacy.encryptJournals ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                  privacy.encryptJournals ? 'translate-x-6' : 'translate-x-0'
                }`}
              ></div>
            </button>
          </div>

          {/* Hide Preview */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">👁️</span>
              <div>
                <div 
                  className="font-semibold text-slate-800"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Hide Entry Previews
                </div>
                <div 
                  className="text-sm text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Show only titles in lists
                </div>
              </div>
            </div>
            <button
              onClick={() => togglePrivacy('hidePreview')}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                privacy.hidePreview ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                  privacy.hidePreview ? 'translate-x-6' : 'translate-x-0'
                }`}
              ></div>
            </button>
          </div>
        </div>
      </div>

      {/* Emergency Actions */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 
          className="text-2xl font-semibold text-slate-800 mb-4"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Emergency Actions
        </h2>
        <p 
          className="text-sm text-slate-600 mb-6"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Use these options only in emergency situations
        </p>

        <div className="space-y-3">
          <button className="w-full p-4 bg-orange-50 border-2 border-orange-200 rounded-2xl hover:bg-orange-100 transition-colors text-left">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <div 
                  className="font-semibold text-orange-800"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Emergency Data Wipe
                </div>
                <div 
                  className="text-sm text-orange-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Immediately delete all data
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 200px;
          }
        }

        .animate-slide-in {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default PrivacySettings;