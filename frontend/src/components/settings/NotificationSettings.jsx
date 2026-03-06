import React, { useState } from 'react';

const NotificationSettings = () => {
  const [notifications, setNotifications] = useState({
    dailyReminder: true,
    dailyReminderTime: '09:00',
    weeklyReport: true,
    achievements: true,
    streakReminder: true,
    email: true,
    push: true,
    sound: false
  });

  const toggleNotification = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const updateNotification = (key, value) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Reminders */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Reminders
        </h2>

        <div className="space-y-4">
          {/* Daily Mood Reminder */}
          <div className="p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🔔</span>
                <div>
                  <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    Daily Mood Reminder
                  </div>
                  <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    Remind me to log my mood
                  </div>
                </div>
              </div>
              <button onClick={() => toggleNotification('dailyReminder')} className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${notifications.dailyReminder ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'}`}>
                <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${notifications.dailyReminder ? 'translate-x-6' : 'translate-x-0'}`}></div>
              </button>
            </div>

            {notifications.dailyReminder && (
              <div className="ml-11">
                <label className="block text-sm font-semibold text-slate-700 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Reminder Time
                </label>
                <input type="time" value={notifications.dailyReminderTime} onChange={(e) => updateNotification('dailyReminderTime', e.target.value)} className="px-4 py-2 bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-400" style={{ fontFamily: "'Quicksand', sans-serif" }} />
              </div>
            )}
          </div>

          {/* Weekly Report */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Weekly Report
                </div>
                <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Get weekly progress summaries
                </div>
              </div>
            </div>
            <button onClick={() => toggleNotification('weeklyReport')} className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${notifications.weeklyReport ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'}`}>
              <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${notifications.weeklyReport ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>

          {/* Streak Reminder */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔥</span>
              <div>
                <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Streak Reminder
                </div>
                <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Don't lose your streak
                </div>
              </div>
            </div>
            <button onClick={() => toggleNotification('streakReminder')} className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${notifications.streakReminder ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'}`}>
              <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${notifications.streakReminder ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>

          {/* Achievements */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🏆</span>
              <div>
                <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Achievements & Badges
                </div>
                <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Celebrate your milestones
                </div>
              </div>
            </div>
            <button onClick={() => toggleNotification('achievements')} className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${notifications.achievements ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'}`}>
              <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${notifications.achievements ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>
        </div>
      </div>

      {/* Notification Channels */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Notification Channels
        </h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📧</span>
              <div>
                <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Email Notifications</div>
                <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Receive updates via email</div>
              </div>
            </div>
            <button onClick={() => toggleNotification('email')} className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${notifications.email ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'}`}>
              <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${notifications.email ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📱</span>
              <div>
                <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Push Notifications</div>
                <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Mobile and desktop alerts</div>
              </div>
            </div>
            <button onClick={() => toggleNotification('push')} className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${notifications.push ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'}`}>
              <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${notifications.push ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔊</span>
              <div>
                <div className="font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>Notification Sound</div>
                <div className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>Play sound with notifications</div>
              </div>
            </div>
            <button onClick={() => toggleNotification('sound')} className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${notifications.sound ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-slate-300'}`}>
              <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${notifications.sound ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;