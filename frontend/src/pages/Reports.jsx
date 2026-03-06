import React, { useState } from 'react';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';
import ReportsList from '../components/reports/ReportsList';
import ReportGenerator from '../components/reports/ReportGenerator';
import ReportPreview from '../components/reports/ReportPreview';
import WeeklySummary from '../components/reports/WeeklySummary';

const Reports = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [userName] = useState('Sarah');
  const [showGenerator, setShowGenerator] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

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
                  Reports 📈
                </h1>
                <p 
                  className="text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Review your emotional progress and generate insights
                </p>
              </div>

              {/* Generate Report Button */}
              <button
                onClick={() => setShowGenerator(true)}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                <span className="text-xl">+</span>
                <span className="font-medium">Generate Report</span>
              </button>
            </div>

            {/* Weekly Summary */}
            <div className="animate-slide-up">
              <WeeklySummary />
            </div>

            {/* Reports List */}
            <div className="animate-slide-up-delay">
              <ReportsList 
                onViewReport={(report) => setSelectedReport(report)}
              />
            </div>
          </main>
        </div>
      </div>

      {/* Report Generator Modal */}
      {showGenerator && (
        <ReportGenerator onClose={() => setShowGenerator(false)} />
      )}

      {/* Report Preview Modal */}
      {selectedReport && (
        <ReportPreview 
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
        />
      )}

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

        .animate-slide-up-delay {
          animation: slideUp 0.8s ease-out 0.4s backwards;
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

export default Reports;