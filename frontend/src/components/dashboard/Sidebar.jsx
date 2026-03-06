import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: '🏠', label: 'Dashboard', path: '/dashboard' },
    { icon: '🌙', label: 'Mood Tracker', path: '/mood-tracker' },
    { icon: '📔', label: 'Journal', path: '/journal' },
    { icon: '📊', label: 'Analytics', path: '/analytics' },
    { icon: '📈', label: 'Reports', path: '/reports' },
    { icon: '⚙️', label: 'Settings', path: '/settings' },
  ];

  return (
    <div 
      className={`fixed left-0 top-0 h-screen bg-white/80 backdrop-blur-xl border-r border-slate-200/50 transition-all duration-300 z-30 ${
        isOpen ? 'w-64' : 'w-20'
      }`}
    >
      {/* Logo */}
      <div className="p-6 border-b border-slate-200/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-pink-400 flex items-center justify-center text-white text-xl shadow-lg flex-shrink-0">
            ☁️
          </div>
          {isOpen && (
            <span 
              className="text-2xl font-light text-slate-800 whitespace-nowrap"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Moodly
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-lg shadow-violet-200/50'
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-800'
              }`}
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              <span className="text-2xl flex-shrink-0">{item.icon}</span>
              {isOpen && (
                <span className="font-medium whitespace-nowrap">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200/50">
        <div className={`flex items-center gap-3 p-3 rounded-2xl bg-slate-100/50 hover:bg-slate-100 transition-colors cursor-pointer ${!isOpen && 'justify-center'}`}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center text-white font-semibold flex-shrink-0">
            S
          </div>
          {isOpen && (
            <div className="flex-1 min-w-0">
              <p 
                className="font-medium text-slate-800 truncate"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Sarah Miller
              </p>
              <p 
                className="text-xs text-slate-500 truncate"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                View Profile
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;