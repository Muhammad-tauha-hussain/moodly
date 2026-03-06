import React, { useState } from 'react';

const DetailedMoodLog = ({ selectedDate, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    emotion: null,
    intensity: 5,
    note: '',
    tags: [],
    activities: [],
    triggers: ''
  });

  const emotions = [
    { emoji: '😊', label: 'Happy', color: 'from-yellow-400 to-orange-400', desc: 'Joyful, content, pleased' },
    { emoji: '😌', label: 'Calm', color: 'from-blue-400 to-cyan-400', desc: 'Peaceful, relaxed, centered' },
    { emoji: '😢', label: 'Sad', color: 'from-indigo-400 to-purple-400', desc: 'Down, melancholy, blue' },
    { emoji: '😰', label: 'Anxious', color: 'from-red-400 to-pink-400', desc: 'Worried, nervous, uneasy' },
    { emoji: '😠', label: 'Angry', color: 'from-orange-500 to-red-500', desc: 'Frustrated, irritated, upset' },
    { emoji: '😴', label: 'Tired', color: 'from-slate-400 to-slate-500', desc: 'Exhausted, drained, weary' },
    { emoji: '😐', label: 'Neutral', color: 'from-gray-400 to-gray-500', desc: 'Balanced, okay, indifferent' },
    { emoji: '😃', label: 'Excited', color: 'from-pink-400 to-rose-400', desc: 'Energized, enthusiastic, eager' },
  ];

  const quickTags = ['#work', '#family', '#friends', '#health', '#achievement', '#challenge', '#grateful', '#stressed'];
  const commonActivities = ['Exercise', 'Meditation', 'Work', 'Social', 'Creative', 'Rest', 'Study', 'Hobby'];

  const handleSubmit = () => {
    console.log('Submitting mood log:', formData);
    onClose();
  };

  const toggleTag = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  const toggleActivity = (activity) => {
    setFormData(prev => ({
      ...prev,
      activities: prev.activities.includes(activity)
        ? prev.activities.filter(a => a !== activity)
        : [...prev.activities, activity]
    }));
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/50 animate-scale-in custom-scrollbar">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-violet-500 to-pink-500 text-white p-6 rounded-t-3xl z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 
                className="text-2xl font-semibold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Log Your Mood
              </h2>
              <p 
                className="text-white/90 text-sm mt-1"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Progress Steps */}
          <div className="mt-6 flex gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${
                  s <= step ? 'bg-white' : 'bg-white/30'
                }`}
              ></div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Step 1: Choose Emotion */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 
                  className="text-xl font-semibold text-slate-800 mb-2"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  How are you feeling?
                </h3>
                <p 
                  className="text-sm text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Choose the emotion that best describes your current state
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {emotions.map((emotion, index) => (
                  <button
                    key={index}
                    onClick={() => setFormData(prev => ({ ...prev, emotion }))}
                    className={`p-4 rounded-2xl transition-all duration-300 ${
                      formData.emotion?.label === emotion.label
                        ? `bg-gradient-to-br ${emotion.color} text-white shadow-xl scale-105`
                        : 'bg-slate-100/50 hover:bg-slate-100 text-slate-700'
                    }`}
                    style={{
                      animation: `slideIn 0.4s ease-out ${index * 0.05}s backwards`
                    }}
                  >
                    <div className="text-4xl mb-2">{emotion.emoji}</div>
                    <div 
                      className="font-semibold text-sm"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {emotion.label}
                    </div>
                    <div 
                      className={`text-xs mt-1 ${
                        formData.emotion?.label === emotion.label ? 'text-white/90' : 'text-slate-500'
                      }`}
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {emotion.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 
                  className="text-xl font-semibold text-slate-800 mb-2"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Tell us more
                </h3>
                <p 
                  className="text-sm text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Add context to help understand your mood better
                </p>
              </div>

              {/* Intensity Slider */}
              <div>
                <label 
                  className="block text-sm font-semibold text-slate-700 mb-3"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  How intense is this feeling? ({formData.intensity}/10)
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData.intensity}
                  onChange={(e) => setFormData(prev => ({ ...prev, intensity: parseInt(e.target.value) }))}
                  className="w-full h-3 bg-gradient-to-r from-violet-200 to-pink-200 rounded-full appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  <span>Mild</span>
                  <span>Moderate</span>
                  <span>Intense</span>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label 
                  className="block text-sm font-semibold text-slate-700 mb-3"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  What's on your mind? (Optional)
                </label>
                <textarea
                  value={formData.note}
                  onChange={(e) => setFormData(prev => ({ ...prev, note: e.target.value }))}
                  placeholder="Share your thoughts, what happened, or why you're feeling this way..."
                  className="w-full h-32 p-4 bg-slate-50 border-2 border-slate-200 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                />
              </div>

              {/* Quick Tags */}
              <div>
                <label 
                  className="block text-sm font-semibold text-slate-700 mb-3"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Quick Tags
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        formData.tags.includes(tag)
                          ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-md scale-105'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Context */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 
                  className="text-xl font-semibold text-slate-800 mb-2"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  What were you doing?
                </h3>
                <p 
                  className="text-sm text-slate-600"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Track activities to discover patterns
                </p>
              </div>

              {/* Activities */}
              <div>
                <label 
                  className="block text-sm font-semibold text-slate-700 mb-3"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Activities
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {commonActivities.map((activity) => (
                    <button
                      key={activity}
                      onClick={() => toggleActivity(activity)}
                      className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                        formData.activities.includes(activity)
                          ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-md scale-105'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {activity}
                    </button>
                  ))}
                </div>
              </div>

              {/* Triggers */}
              <div>
                <label 
                  className="block text-sm font-semibold text-slate-700 mb-3"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Any triggers or influences? (Optional)
                </label>
                <textarea
                  value={formData.triggers}
                  onChange={(e) => setFormData(prev => ({ ...prev, triggers: e.target.value }))}
                  placeholder="Was there anything specific that influenced how you're feeling?"
                  className="w-full h-24 p-4 bg-slate-50 border-2 border-slate-200 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                />
              </div>

              {/* Summary */}
              <div className="p-4 bg-gradient-to-r from-violet-50 to-pink-50 rounded-2xl border border-violet-100">
                <div className="flex items-start gap-3">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${formData.emotion?.color} flex items-center justify-center text-3xl shadow-md`}>
                    {formData.emotion?.emoji}
                  </div>
                  <div className="flex-1">
                    <div 
                      className="font-semibold text-slate-800"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {formData.emotion?.label} - {formData.intensity}/10
                    </div>
                    <div 
                      className="text-sm text-slate-600 mt-1"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {formData.activities.length > 0 && `${formData.activities.join(', ')} • `}
                      {formData.tags.join(' ')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-white/90 backdrop-blur-xl p-6 border-t border-slate-200/50 rounded-b-3xl flex gap-3">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-2xl hover:bg-slate-50 transition-all duration-300 font-medium"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Back
            </button>
          )}
          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={!formData.emotion}
              className={`flex-1 py-3 rounded-2xl font-medium transition-all duration-300 ${
                formData.emotion
                  ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-lg hover:shadow-violet-300/50 hover:scale-105'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Continue
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex-1 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-2xl font-medium hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Save Mood Entry
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600&family=Quicksand:wght@300;400;500;600;700&display=swap');

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }

        .animate-scale-in {
          animation: scaleIn 0.3s ease-out;
        }

        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(139, 92, 246, 0.4);
        }

        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 8px rgba(139, 92, 246, 0.4);
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(241, 245, 249, 0.5);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #8b5cf6, #ec4899);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default DetailedMoodLog;