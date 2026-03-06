import React, { useState, useEffect } from 'react';

const DailyAffirmation = () => {
  const affirmations = [
    {
      text: "You are worthy of love and kindness, especially from yourself.",
      icon: "💜"
    },
    {
      text: "Progress, not perfection. Every small step counts.",
      icon: "✨"
    },
    {
      text: "Your feelings are valid. It's okay to not be okay sometimes.",
      icon: "🌸"
    },
    {
      text: "You are stronger than you think, braver than you believe.",
      icon: "🌟"
    },
    {
      text: "Take a deep breath. You've got this, one moment at a time.",
      icon: "🌊"
    },
  ];

  const [currentAffirmation, setCurrentAffirmation] = useState(affirmations[0]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    // Set a random affirmation on mount
    const randomIndex = Math.floor(Math.random() * affirmations.length);
    setCurrentAffirmation(affirmations[randomIndex]);
  }, []);

  const refreshAffirmation = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * affirmations.length);
      setCurrentAffirmation(affirmations[randomIndex]);
      setIsRefreshing(false);
    }, 300);
  };

  return (
    <div className="bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 rounded-3xl p-6 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 text-white relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 
            className="text-xl font-semibold"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Daily Affirmation
          </h3>
          <button
            onClick={refreshAffirmation}
            className={`p-2 hover:bg-white/20 rounded-xl transition-all duration-300 ${
              isRefreshing ? 'animate-spin' : ''
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>

        <div className={`transition-all duration-300 ${isRefreshing ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
          <div className="text-5xl mb-4 animate-float">{currentAffirmation.icon}</div>
          <p 
            className="text-lg leading-relaxed italic"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            "{currentAffirmation.text}"
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/20">
          <button 
            className="text-sm hover:underline flex items-center gap-2"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            <span>✍️</span>
            <span>Add to journal</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default DailyAffirmation;