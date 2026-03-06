import React, { useState } from 'react';

const AccountSettings = () => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  return (
    <div className="space-y-6">
      {/* Account Info */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Account Information
        </h2>

        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-2xl">
            <div className="text-sm text-slate-600 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Account ID</div>
            <div className="font-mono text-slate-800">MDY-2024-7A8B3</div>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl">
            <div className="text-sm text-slate-600 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Member Since</div>
            <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>January 15, 2024</div>
          </div>

          <div className="p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-violet-600 mb-1 font-semibold" style={{ fontFamily: "'Quicksand', sans-serif" }}>Plan</div>
                <div className="font-bold text-violet-800 text-lg" style={{ fontFamily: "'Quicksand', sans-serif" }}>Free Plan</div>
              </div>
              <button className="px-4 py-2 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg transition-all" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Upgrade
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Password & Security */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Password & Security
        </h2>

        <div className="space-y-3">
          <button className="w-full p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🔑</span>
                <div>
                  <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Change Password</div>
                  <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Update your password</div>
                </div>
              </div>
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>

          <button className="w-full p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📧</span>
                <div>
                  <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Change Email</div>
                  <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Update your email address</div>
                </div>
              </div>
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>

          <button className="w-full p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🔗</span>
                <div>
                  <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Connected Accounts</div>
                  <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Manage linked accounts</div>
                </div>
              </div>
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      {/* Support */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Support & Resources
        </h2>

        <div className="space-y-3">
          <button className="w-full p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">❓</span>
                <span className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Help Center</span>
              </div>
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>

          <button className="w-full p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">💬</span>
                <span className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Contact Support</span>
              </div>
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>

          <button className="w-full p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">⭐</span>
                <span className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Rate Moodly</span>
              </div>
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-red-200 shadow-xl">
        <h2 className="text-2xl font-semibold text-red-800 mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Danger Zone
        </h2>
        <p className="text-sm text-slate-600 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          These actions are permanent and cannot be undone
        </p>

        <div className="space-y-3">
          <button onClick={() => setShowDeleteConfirm(true)} className="w-full p-4 bg-red-50 border-2 border-red-200 hover:bg-red-100 rounded-2xl transition-colors text-left">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <div className="font-semibold text-red-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Delete Account</div>
                <div className="text-sm text-red-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Permanently delete your account and all data</div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">⚠️</div>
              <h3 className="text-2xl font-semibold text-slate-800 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Delete Account?
              </h3>
              <p className="text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                This action cannot be undone. All your data will be permanently deleted.
              </p>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 py-3 border-2 border-slate-200 text-slate-700 rounded-2xl font-medium hover:bg-slate-50 transition-all" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Cancel
              </button>
              <button className="flex-1 py-3 bg-red-600 text-white rounded-2xl font-medium hover:bg-red-700 transition-all" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountSettings;