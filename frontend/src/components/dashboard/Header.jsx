import React, { useState } from 'react';

const Header = ({ userName, toggleSidebar }) => {
  const [notifications] = useState([
    { id: 1, message: "Your weekly report is ready!", time: "2h ago", unread: true },
    { id: 2, message: "Great job on your 7-day streak! 🎉", time: "1d ago", unread: true },
    { id: 3, message: "Time to log your mood", time: "2d ago", unread: false },
  ]);

  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="sticky top-0 z-20 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Menu toggle and Search */}
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="relative max-w-md w-full">
            <input
              type="text"
              placeholder="Search moods, journals, insights..."
              className="w-full pl-12 pr-4 py-3 bg-slate-100/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Right side - Quick actions and notifications */}
        <div className="flex items-center gap-4">
          {/* Current date */}
          <div 
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-100 to-pink-100 rounded-xl"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            <span className="text-xl">📅</span>
            <span className="text-sm font-medium text-slate-700">
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </span>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200/50 overflow-hidden animate-slide-down">
                <div 
                  className="px-4 py-3 border-b border-slate-200/50 bg-gradient-to-r from-violet-50 to-pink-50"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  <h3 className="font-semibold text-slate-800">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`px-4 py-3 border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer ${
                        notif.unread ? 'bg-violet-50/30' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${notif.unread ? 'bg-violet-500' : 'bg-slate-300'}`}></div>
                        <div className="flex-1">
                          <p 
                            className="text-sm text-slate-800"
                            style={{ fontFamily: "'Quicksand', sans-serif" }}
                          >
                            {notif.message}
                          </p>
                          <p 
                            className="text-xs text-slate-500 mt-1"
                            style={{ fontFamily: "'Quicksand', sans-serif" }}
                          >
                            {notif.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 bg-slate-50 text-center">
                  <button 
                    className="text-sm text-violet-600 hover:text-violet-700 font-medium"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quick add button */}
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-violet-300/50 transition-all hover:scale-105">
            <span className="text-xl">+</span>
            <span 
              className="hidden md:inline text-sm font-medium"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              New Entry
            </span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slide-down {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </header>
  );
};

export default Header;