// src/pages/Journal.jsx
import React, { useState, useEffect } from 'react';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';
import JournalEditor from '../components/journal/JournalEditor';
import JournalEntries from '../components/journal/JournalEntries';
import JournalStats from '../components/journal/JournalStats';
import WritingPrompts from '../components/journal/WritingPrompts';
import { useApp } from '../context/AppContext';

const Journal = () => {
  const [sidebarOpen, setSidebarOpen]   = useState(true);
  const [showEditor, setShowEditor]     = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [promptText, setPromptText]     = useState('');
  const [viewMode, setViewMode]         = useState('grid');
  const { fetchJournals }               = useApp();

  // Load real journals on mount
  useEffect(() => {
    fetchJournals({ limit: 100 });
  }, []);

  const handleNewEntry = (prompt = '') => {
    setSelectedEntry(null);
    setPromptText(prompt);
    setShowEditor(true);
  };

  const handleEditEntry = (entry) => {
    setSelectedEntry(entry);
    setPromptText('');
    setShowEditor(true);
  };

  const handleClose = () => {
    setShowEditor(false);
    setSelectedEntry(null);
    setPromptText('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-rose-50 to-sky-50">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl animate-float-slower" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-br from-amber-200/15 to-orange-200/15 rounded-full blur-3xl animate-float-slow" />
      </div>

      <div className="flex relative z-10">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

        <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
          {/* Header reads from AuthContext directly */}
          <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

          <main className="p-6 space-y-6">
            {/* Title + Actions */}
            <div className="flex items-center justify-between animate-fade-in flex-wrap gap-4">
              <div>
                <h1
                  className="text-4xl font-light text-slate-800 mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Journal 📔
                </h1>
                <p className="text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Your private space for thoughts and reflections
                </p>
              </div>

              <div className="flex gap-3">
                {/* View mode toggle */}
                <div className="flex gap-2 bg-white/70 backdrop-blur-sm rounded-2xl p-1 border border-white/50">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-xl transition-all duration-300 ${viewMode === 'grid' ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-xl transition-all duration-300 ${viewMode === 'list' ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                </div>

                <button
                  onClick={() => handleNewEntry()}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  <span className="text-xl">+</span>
                  <span className="font-medium">New Entry</span>
                </button>
              </div>
            </div>

            {/* Stats + Prompts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-up">
              <div className="lg:col-span-2">
                <JournalStats />
              </div>
              <div className="lg:col-span-1">
                {/* Pass the prompt text to open editor pre-filled */}
                <WritingPrompts onUsePrompt={(prompt) => handleNewEntry(prompt)} />
              </div>
            </div>

            {/* Entries */}
            <div className="animate-slide-up-delay">
              <JournalEntries
                viewMode={viewMode}
                onEditEntry={handleEditEntry}
                onNewEntry={() => handleNewEntry()}
              />
            </div>
          </main>
        </div>
      </div>

      {/* Editor Modal */}
      {showEditor && (
        <JournalEditor
          entry={selectedEntry}
          initialPrompt={promptText}
          onClose={handleClose}
        />
      )}

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600&family=Quicksand:wght@300;400;500;600;700&display=swap');
        @keyframes fadeIn    { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideUp   { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes floatSlow { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-20px); } }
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

export default Journal;