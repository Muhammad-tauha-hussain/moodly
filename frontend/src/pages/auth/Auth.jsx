import React, { useState, useEffect, useContext } from 'react';
import { useNavigate,useLocation , useSearchParams } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Auth = () => {
  const { login, register } = useContext(AuthContext);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState(searchParams.get('mode') || 'login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [focusedField, setFocusedField] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const newMode = searchParams.get('mode') || 'login';
    setMode(newMode);
  }, [searchParams]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword } = formData;

    // Basic validation
    if (!email || !password) {
      alert("Email and password are required");
      return;
    }

    if (isRegister) {
      if (!name) {
        alert("Name is required");
        return;
      }

      if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      const result = await register(name, email, password);

      if (result.success) {
        navigate("/dashboard"); // or dashboard
      } else {
        alert(result.error);
      }
    } else {
      const result = await login(email, password);

      if (result.success) {
        navigate("/dashboard"); // or dashboard
      } else {
        alert(result.error);
      }
    }
  };


  const switchMode = (newMode) => {
    navigate(`/auth?mode=${newMode}`);
  };

  const isRegister = mode === 'register';

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-rose-50 to-sky-50 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Ambient background orbs */}
      <div
        className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-purple-300/40 to-pink-300/40 blur-3xl"
        style={{
          left: `${mousePosition.x * 0.03}px`,
          top: `${mousePosition.y * 0.03}px`,
          transition: 'all 0.6s ease-out'
        }}
      />
      <div
        className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-blue-300/40 to-cyan-300/40 blur-3xl"
        style={{
          right: `${-mousePosition.x * 0.02}px`,
          bottom: `${-mousePosition.y * 0.02}px`,
          transition: 'all 0.7s ease-out'
        }}
      />

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-20 w-32 h-32 rounded-full bg-gradient-to-br from-yellow-200/30 to-orange-200/30 blur-2xl animate-float-slow"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-gradient-to-br from-green-200/30 to-emerald-200/30 blur-2xl animate-float-slower"></div>

      {/* Back to Home button */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-800 transition-all duration-300 hover:scale-105 z-20"
        style={{ fontFamily: "'Quicksand', sans-serif" }}
      >
        <span className="text-xl">←</span>
        <span>Home</span>
      </button>

      {/* Main auth container */}
      <div className="relative z-10 w-full max-w-md">
        {/* Logo and tagline */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-violet-400 to-pink-400 shadow-xl mb-4">
            <span className="text-3xl">☁️</span>
          </div>
          <h1
            className="text-3xl font-light text-slate-800 mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Welcome to Moodly
          </h1>
          <p
            className="text-slate-600"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {isRegister
              ? 'Begin your journey to emotional clarity'
              : 'Continue your path to inner peace'}
          </p>
        </div>

        {/* Auth form card */}
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 animate-slide-up">
          {/* Mode toggle */}
          <div className="flex gap-2 mb-8 p-1 bg-slate-100/50 rounded-full">
            <button
              onClick={() => switchMode('login')}
              className={`flex-1 py-3 rounded-full transition-all duration-500 ${!isRegister
                  ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-lg scale-105'
                  : 'text-slate-600 hover:text-slate-800'
                }`}
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Sign In
            </button>
            <button
              onClick={() => switchMode('register')}
              className={`flex-1 py-3 rounded-full transition-all duration-500 ${isRegister
                  ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-lg scale-105'
                  : 'text-slate-600 hover:text-slate-800'
                }`}
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name field - only for register */}
            <div
              className={`transition-all duration-500 overflow-hidden ${isRegister ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
              <label
                className="block text-sm font-medium text-slate-700 mb-2"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Full Name
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">👤</span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your name"
                  className={`w-full pl-12 pr-4 py-3 bg-white/50 border-2 rounded-2xl transition-all duration-300 outline-none ${focusedField === 'name'
                      ? 'border-violet-400 shadow-lg shadow-violet-200/50 bg-white'
                      : 'border-slate-200 hover:border-slate-300'
                    }`}
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                />
              </div>
            </div>

            {/* Email field */}
            <div>
              <label
                className="block text-sm font-medium text-slate-700 mb-2"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">✉️</span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your email"
                  className={`w-full pl-12 pr-4 py-3 bg-white/50 border-2 rounded-2xl transition-all duration-300 outline-none ${focusedField === 'email'
                      ? 'border-violet-400 shadow-lg shadow-violet-200/50 bg-white'
                      : 'border-slate-200 hover:border-slate-300'
                    }`}
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                />
              </div>
            </div>

            {/* Password field */}
            <div>
              <label
                className="block text-sm font-medium text-slate-700 mb-2"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Password
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">🔒</span>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your password"
                  className={`w-full pl-12 pr-4 py-3 bg-white/50 border-2 rounded-2xl transition-all duration-300 outline-none ${focusedField === 'password'
                      ? 'border-violet-400 shadow-lg shadow-violet-200/50 bg-white'
                      : 'border-slate-200 hover:border-slate-300'
                    }`}
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                />
              </div>
            </div>

            {/* Confirm Password - only for register */}
            <div
              className={`transition-all duration-500 overflow-hidden ${isRegister ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
              <label
                className="block text-sm font-medium text-slate-700 mb-2"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Confirm Password
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">🔐</span>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('confirmPassword')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Confirm your password"
                  className={`w-full pl-12 pr-4 py-3 bg-white/50 border-2 rounded-2xl transition-all duration-300 outline-none ${focusedField === 'confirmPassword'
                      ? 'border-violet-400 shadow-lg shadow-violet-200/50 bg-white'
                      : 'border-slate-200 hover:border-slate-300'
                    }`}
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                />
              </div>
            </div>

            {/* Forgot password - only for login */}
            {!isRegister && (
              <div className="text-right">
                <button
                  type="button"
                  className="text-sm text-violet-500 hover:text-violet-600 transition-colors"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl font-medium hover:shadow-2xl hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105 mt-6"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {isRegister ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span
                className="px-4 bg-white/70 text-slate-500"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                or continue with
              </span>
            </div>
          </div>

          {/* Social login buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-3 px-4 bg-white/50 border-2 border-slate-200 rounded-2xl hover:border-slate-300 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span className="text-sm font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>Google</span>
            </button>

            <button className="flex items-center justify-center gap-2 py-3 px-4 bg-white/50 border-2 border-slate-200 rounded-2xl hover:border-slate-300 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span className="text-sm font-medium text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>Facebook</span>
            </button>
          </div>

          {/* Terms and privacy - only for register */}
          {isRegister && (
            <p
              className="text-xs text-center text-slate-500 mt-6"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              By signing up, you agree to our{' '}
              <a href="#" className="text-violet-500 hover:text-violet-600">Terms of Service</a>
              {' '}and{' '}
              <a href="#" className="text-violet-500 hover:text-violet-600">Privacy Policy</a>
            </p>
          )}
        </div>

        {/* Motivational quote */}
        <div className="mt-8 text-center animate-fade-in-delay">
          <div className="inline-block bg-white/50 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/50">
            <p
              className="text-slate-600 italic text-sm"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              "The journey of a thousand miles begins with a single step." ✨
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500&family=Quicksand:wght@300;400;500;600;700&display=swap');
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(5deg);
          }
        }

        @keyframes floatSlower {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-40px) rotate(-5deg);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-fade-in-delay {
          animation: fadeIn 1s ease-out 0.3s backwards;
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

export default Auth;