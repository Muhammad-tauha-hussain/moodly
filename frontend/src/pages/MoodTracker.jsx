// src/pages/MoodTracker.jsx
import React, { useState, useEffect } from 'react';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';
import MoodCalendar from '../components/mood-tracker/MoodCalendar';
import DetailedMoodLog from '../components/mood-tracker/DetailedMoodLog';
import MoodInsights from '../components/mood-tracker/MoodInsights';
import TodaysSummary from '../components/mood-tracker/TodaysSummary';
import { useApp } from '../context/AppContext';

const MoodTracker = () => {
  const [sidebarOpen, setSidebarOpen]   = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showMoodLog, setShowMoodLog]   = useState(false);
  const { fetchMoods, fetchMoodStats }  = useApp();

  useEffect(() => {
    // ✅ Fix #21 — was "limit: 500", now fetches only current month's data
    const now  = new Date();
    const from = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    fetchMoods({ limit: 100, from });
    fetchMoodStats();
  }, [fetchMoods, fetchMoodStats]); // ✅ Fix #15 — added proper dependency array

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-rose-50 to-sky-50">
      {/* Ambient background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl animate-float-slower" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-br from-amber-200/15 to-orange-200/15 rounded-full blur-3xl animate-float-slow" />
      </div>

      <div className="flex relative z-10">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

        <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
          <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

          <main className="p-6 space-y-6">
            <div className="animate-fade-in">
              {/* ✅ Fix #19 — removed inline style fontFamily, now comes from index.css */}
              <h1 className="text-4xl font-light text-slate-800 mb-2">
                Mood Tracker 🌙
              </h1>
              <p className="text-slate-600">
                Track your emotions and discover patterns over time
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-up">
              <div className="lg:col-span-2">
                <TodaysSummary onLogMood={() => setShowMoodLog(true)} />
              </div>
              <div className="lg:col-span-1">
                <MoodInsights />
              </div>
            </div>

            <div className="animate-slide-up-delay">
              <MoodCalendar
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
                onDateClick={() => setShowMoodLog(true)}
              />
            </div>
          </main>
        </div>
      </div>

      {showMoodLog && (
        <DetailedMoodLog
          selectedDate={selectedDate}
          onClose={() => setShowMoodLog(false)}
        />
      )}

      {/* ✅ Fix #17 — removed invalid "style jsx", moved to plain <style> without jsx prop */}
      {/* ✅ Fix #18 — removed @import font line, fonts now load from index.html */}
      <style>{`
        @keyframes fadeIn      { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideUp     { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes floatSlow   { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-20px); } }
        @keyframes floatSlower { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-30px); } }
        .animate-fade-in        { animation: fadeIn 0.6s ease-out; }
        .animate-slide-up       { animation: slideUp 0.8s ease-out 0.2s backwards; }
        .animate-slide-up-delay { animation: slideUp 0.8s ease-out 0.4s backwards; }
        .animate-float-slow     { animation: floatSlow 8s ease-in-out infinite; }
        .animate-float-slower   { animation: floatSlower 10s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default MoodTracker;