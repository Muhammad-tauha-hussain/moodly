import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const features = [
    {
      icon: "🌙",
      title: "Daily Mood Tracking",
      description: "Gently capture your emotional landscape with intuitive mood logging"
    },
    {
      icon: "✨",
      title: "Reflective Journaling",
      description: "Write freely in your private sanctuary, a space just for you"
    },
    {
      icon: "🌸",
      title: "Emotional Insights",
      description: "Discover patterns and understand your emotional journey over time"
    },
    {
      icon: "🎋",
      title: "Mindful Guidance",
      description: "Receive thoughtful affirmations and wellness support along the way"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-sky-50 to-amber-50 overflow-hidden">
      {/* Floating ambient orbs */}
      <div 
        className="fixed w-96 h-96 rounded-full bg-gradient-to-br from-purple-200/30 to-pink-200/30 blur-3xl"
        style={{
          left: `${mousePosition.x * 0.02}px`,
          top: `${mousePosition.y * 0.02}px`,
          transition: 'all 0.5s ease-out'
        }}
      />
      <div 
        className="fixed w-96 h-96 rounded-full bg-gradient-to-br from-blue-200/30 to-cyan-200/30 blur-3xl right-0 bottom-0"
        style={{
          right: `${mousePosition.x * 0.01}px`,
          bottom: `${mousePosition.y * 0.01}px`,
          transition: 'all 0.6s ease-out'
        }}
      />

      {/* Navigation */}
      <nav className="relative z-10 px-8 py-6 flex justify-between items-center">
        <div className="flex items-center space-x-2 animate-fade-in">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-pink-400 flex items-center justify-center text-white text-xl shadow-lg">
            ☁️
          </div>
          <span className="text-2xl font-light tracking-wide text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Moodly
          </span>
        </div>
        
        <div className="flex gap-4 animate-fade-in-delay">
          <button 
            onClick={() => navigate('/auth?mode=login')}
            className="px-6 py-2 text-slate-600 hover:text-slate-800 transition-all duration-300 hover:scale-105"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Sign In
          </button>
          <button 
            onClick={() => navigate('/auth?mode=register')}
            className="px-6 py-2 bg-gradient-to-r from-violet-400 to-pink-400 text-white rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-8 py-20">
        <div className="text-center space-y-8 animate-fade-in-up">
          <div className="inline-block">
            <div className="text-sm tracking-widest text-slate-500 mb-4 uppercase animate-float" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Your Personal Wellness Companion
            </div>
          </div>
          
          <h1 
            className="text-6xl md:text-7xl font-light text-slate-800 leading-tight"
            style={{ 
              fontFamily: "'Playfair Display', serif",
              animation: 'fadeInUp 1s ease-out'
            }}
          >
            Find Peace in
            <br />
            <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Understanding
            </span>
            <br />
            Your Emotions
          </h1>
          
          <p 
            className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
            style={{ 
              fontFamily: "'Quicksand', sans-serif",
              animation: 'fadeInUp 1s ease-out 0.2s backwards'
            }}
          >
            A gentle space to track your moods, reflect through journaling, 
            and discover meaningful insights about your emotional well-being.
          </p>
          
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            style={{ animation: 'fadeInUp 1s ease-out 0.4s backwards' }}
          >
            <button 
              onClick={() => navigate('/auth?mode=register')}
              className="group px-8 py-4 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-full text-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 flex items-center gap-2"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Begin Your Journey
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
            
            <button 
              className="px-8 py-4 text-slate-600 hover:text-slate-800 transition-all duration-300 flex items-center gap-2"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              <span className="w-12 h-12 rounded-full border-2 border-slate-300 flex items-center justify-center hover:border-violet-400 transition-colors">
                ▶
              </span>
              See How It Works
            </button>
          </div>
        </div>

        {/* Floating preview cards */}
        <div className="relative mt-20 h-96">
          <div 
            className="absolute left-1/2 top-0 -translate-x-1/2 w-80 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 border border-white/50"
            style={{
              transform: `translateX(-50%) translateY(${scrollY * 0.1}px) rotate(-2deg)`,
              animation: 'float 6s ease-in-out infinite'
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-orange-300 flex items-center justify-center text-2xl">
                😊
              </div>
              <div>
                <div className="font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>Today's Mood</div>
                <div className="text-sm text-slate-500">Feeling hopeful</div>
              </div>
            </div>
            <div className="h-2 bg-gradient-to-r from-violet-200 to-pink-200 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full animate-pulse-slow"></div>
            </div>
          </div>

          <div 
            className="absolute left-1/4 top-20 w-64 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-5 border border-white/50"
            style={{
              transform: `translateY(${scrollY * 0.15}px) rotate(3deg)`,
              animation: 'float 7s ease-in-out infinite 0.5s'
            }}
          >
            <div className="text-3xl mb-2">✨</div>
            <p className="text-sm text-slate-600 italic" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              "Progress, not perfection. You're doing better than you think."
            </p>
          </div>

          <div 
            className="absolute right-1/4 top-32 w-64 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-5 border border-white/50"
            style={{
              transform: `translateY(${scrollY * 0.12}px) rotate(-3deg)`,
              animation: 'float 8s ease-in-out infinite 1s'
            }}
          >
            <div className="text-xs text-slate-500 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>7-DAY STREAK</div>
            <div className="flex gap-1">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-green-300 to-emerald-400 flex items-center justify-center text-xs">
                  ✓
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-8 py-20">
        <h2 
          className="text-4xl font-light text-center mb-16 text-slate-800"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Nurture Your Inner World
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-white/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              style={{
                animation: `fadeInUp 0.8s ease-out ${index * 0.1}s backwards`
              }}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 
                className="text-2xl font-medium mb-3 text-slate-800"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {feature.title}
              </h3>
              <p 
                className="text-slate-600 leading-relaxed"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-4xl mx-auto px-8 py-20 mb-20">
        <div className="bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 rounded-3xl p-12 text-center shadow-2xl">
          <h2 
            className="text-4xl font-light text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Journey Begins Today
          </h2>
          <p 
            className="text-white/90 text-lg mb-8 max-w-2xl mx-auto"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Join thousands who have found clarity and peace through mindful emotional tracking.
          </p>
          <button 
            onClick={() => navigate('/auth?mode=register')}
            className="px-10 py-4 bg-white text-violet-600 rounded-full text-lg font-medium hover:shadow-2xl transition-all duration-300 hover:scale-105"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Start Free Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200/50 bg-white/30 backdrop-blur-sm py-8">
        <div className="max-w-6xl mx-auto px-8 text-center text-slate-600 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          <p>© 2024 Moodly. Made with care for your well-being. 💜</p>
        </div>
      </footer>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500&family=Quicksand:wght@300;400;500;600;700&display=swap');
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-fade-in {
          animation: fadeInUp 0.8s ease-out;
        }

        .animate-fade-in-delay {
          animation: fadeInUp 0.8s ease-out 0.2s backwards;
        }

        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;