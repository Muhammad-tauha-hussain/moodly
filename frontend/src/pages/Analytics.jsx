import React, { useState } from 'react';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';
import EmotionDistribution from '../components/analytics/EmotionDistribution';
import MoodTimeline from '../components/analytics/MoodTimeline';
import ActivityCorrelation from '../components/analytics/ActivityCorrelation';
import EmotionHeatmap from '../components/analytics/EmotionHeatmap';
import InsightCards from '../components/analytics/InsightCards';
import ExportData from '../components/analytics/ExportData';

const Analytics = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [userName] = useState('Sarah');
  const [timeRange, setTimeRange] = useState('month'); // 'week', 'month', 'year', 'all'

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-rose-50 to-sky-50">
      {/* Ambient background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl animate-float-slower"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-br from-amber-200/15 to-orange-200/15 rounded-full blur-3xl animate-float-slow"></div>
      </div>

      <div className="flex relative z-10">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

        {/* Main Content */}
        <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
          {/* Header */}
          <Header userName={userName} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

          {/* Page Content */}
          <main className="p-6 space-y-6">
            {/* Page Title */}
            <div className="flex items-center justify-between animate-fade-in">
              <div>
                <h1 
                  className="text-4xl font-light text-slate-800 mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Analytics 📊
                </h1>
                <p 
                  className="text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Discover patterns and insights from your emotional journey
                </p>
              </div>

              {/* Time Range Selector */}
              <div className="flex gap-2 bg-white/70 backdrop-blur-sm rounded-2xl p-1 border border-white/50">
                {['week', 'month', 'year', 'all'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                      timeRange === range
                        ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-md'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {range.charAt(0).toUpperCase() + range.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Insight Cards */}
            <div className="animate-slide-up">
              <InsightCards timeRange={timeRange} />
            </div>

            {/* Top Row - Distribution and Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <EmotionDistribution timeRange={timeRange} />
              <MoodTimeline timeRange={timeRange} />
            </div>

            {/* Middle Row - Heatmap */}
            <div>
              <EmotionHeatmap timeRange={timeRange} />
            </div>

            {/* Bottom Row - Correlation and Export */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ActivityCorrelation timeRange={timeRange} />
              </div>
              <div className="lg:col-span-1">
                <ExportData />
              </div>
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

export default Analytics;