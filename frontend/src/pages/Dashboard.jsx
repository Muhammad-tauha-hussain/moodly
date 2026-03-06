import React, { useState } from 'react';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';
import MoodQuickLog from '../components/common/MoodQuickLog';
import EmotionTrends from '../components/common/EmotionTrends';
import WeeklyOverview from '../components/common/WeeklyOverview';
import MoodStreak from '../components/common/MoodStreak';
import QuickJournal from '../components/common/QuickJournal';
import DailyAffirmation from '../components/common/DailyAffirmation';
import RecentEntries from '../components/common/RecentEntries';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [userName] = useState('Sarah'); // This would come from auth context

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-rose-50 to-sky-50">
      {/* Ambient background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl animate-float-slower"></div>
      </div>

      <div className="flex relative z-10">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

        {/* Main Content */}
        <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
          {/* Header */}
          <Header userName={userName} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

          {/* Dashboard Content */}
          <main className="p-6 space-y-6">
            {/* Welcome Section */}
            <div className="animate-fade-in">
              <h1 
                className="text-4xl font-light text-slate-800 mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Welcome back, {userName} 🌸
              </h1>
              <p 
                className="text-slate-600"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                How are you feeling today?
              </p>
            </div>

            {/* Top Row - Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-up">
              <MoodQuickLog />
              <DailyAffirmation />
              <MoodStreak />
            </div>

            {/* Middle Row - Trends and Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <EmotionTrends />
              </div>
              <div className="lg:col-span-1">
                <WeeklyOverview />
              </div>
            </div>

            {/* Bottom Row - Journal and Recent */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <QuickJournal />
              <RecentEntries />
            </div>
          </main>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600&family=Quicksand:wght@300;400;500;600;700&display=swap');
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }

        @keyframes floatSlower {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-30px) translateX(-10px); }
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-slide-up {
          animation: slideUp 0.8s ease-out 0.2s backwards;
        }

        .animate-float-slow {
          animation: floatSlow 8s ease-in-out infinite;
        }

        .animate-float-slower {
          animation: floatSlower 10s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;