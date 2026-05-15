// src/pages/Settings.jsx
import React, { useState } from 'react';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';
import ProfileSettings from '../components/settings/ProfileSettings';
import PreferencesSettings from '../components/settings/PreferencesSettings';
import PrivacySettings from '../components/settings/PrivacySettings';
import NotificationSettings from '../components/settings/NotificationSettings';
import DataSettings from '../components/settings/DataSettings';
import AccountSettings from '../components/settings/AccountSettings';


const Settings = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('profile');

  const sections = [
    { id: 'profile',       label: 'Profile',            icon: '👤' },
    { id: 'preferences',   label: 'Preferences',         icon: '⚙️' },
    { id: 'privacy',       label: 'Privacy & Security',  icon: '🔒' },
    { id: 'notifications', label: 'Notifications',       icon: '🔔' },
    { id: 'data',          label: 'Data & Storage',      icon: '💾' },
    { id: 'account',       label: 'Account',             icon: '🔑' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-rose-50 to-sky-50">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl animate-float-slower" />
      </div>

      <div className="flex relative z-10">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

        <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
          {/* Header no longer needs userName — it reads from AuthContext itself */}
          <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

          <main className="p-6">
            <div className="mb-6 animate-fade-in">
              <h1
                className="text-4xl font-light text-slate-800 mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Settings ⚙️
              </h1>
              <p className="text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Customize your Moodly experience
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Nav */}
              <div className="lg:col-span-1">
                <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-4 border border-white/50 shadow-xl sticky top-6">
                  <nav className="space-y-2">
                    {sections.map((section) => (
                      <button
                        key={section.id}
                        onClick={() => setActiveSection(section.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 text-left ${
                          activeSection === section.id
                            ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-lg'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                        style={{ fontFamily: "'Quicksand', sans-serif" }}
                      >
                        <span className="text-xl">{section.icon}</span>
                        <span className="font-medium">{section.label}</span>
                      </button>
                    ))}
                  </nav>
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-3 space-y-6">
                {activeSection === 'profile'       && <ProfileSettings />}
                {activeSection === 'preferences'   && <PreferencesSettings />}
                {activeSection === 'privacy'       && <PrivacySettings />}
                {activeSection === 'notifications' && <NotificationSettings />}
                {activeSection === 'data'          && <DataSettings />}
                {activeSection === 'account'       && <AccountSettings />}
              </div>
            </div>
          </main>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600&family=Quicksand:wght@300;400;500;600;700&display=swap');
        @keyframes fadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes floatSlow { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-20px); } }
        @keyframes floatSlower { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-30px); } }
        .animate-fade-in { animation: fadeIn 0.6s ease-out; }
        .animate-float-slow { animation: floatSlow 8s ease-in-out infinite; }
        .animate-float-slower { animation: floatSlower 10s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Settings;