import React, { useState } from 'react';

const ProfileSettings = () => {
  const [profile, setProfile] = useState({
    name: 'Sarah Miller',
    email: 'sarah.miller@example.com',
    bio: 'On a journey to better mental wellness and emotional awareness.',
    avatar: null,
    timezone: 'America/New_York',
    language: 'en'
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      console.log('Saving profile:', profile);
      setIsSaving(false);
    }, 1500);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile(prev => ({ ...prev, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 
          className="text-2xl font-semibold text-slate-800 mb-6"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Profile Information
        </h2>

        {/* Avatar Section */}
        <div className="flex items-center gap-6 mb-8">
          <div className="relative group">
            {profile.avatar ? (
              <img 
                src={profile.avatar} 
                alt="Profile" 
                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-400 to-pink-400 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                {profile.name.charAt(0)}
              </div>
            )}
            <label className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </label>
          </div>
          <div>
            <h3 
              className="text-xl font-semibold text-slate-800"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {profile.name}
            </h3>
            <p 
              className="text-sm text-slate-600"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {profile.email}
            </p>
            <button className="mt-2 text-sm text-violet-600 hover:text-violet-700 font-medium">
              Change Avatar
            </button>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {/* Name */}
          <div>
            <label 
              className="block text-sm font-semibold text-slate-700 mb-2"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Full Name
            </label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            />
          </div>

          {/* Email */}
          <div>
            <label 
              className="block text-sm font-semibold text-slate-700 mb-2"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Email Address
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            />
          </div>

          {/* Bio */}
          <div>
            <label 
              className="block text-sm font-semibold text-slate-700 mb-2"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Bio
            </label>
            <textarea
              value={profile.bio}
              onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
              rows="3"
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
              placeholder="Tell us about yourself..."
            />
          </div>

          {/* Timezone */}
          <div>
            <label 
              className="block text-sm font-semibold text-slate-700 mb-2"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Timezone
            </label>
            <select
              value={profile.timezone}
              onChange={(e) => setProfile(prev => ({ ...prev, timezone: e.target.value }))}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="Europe/London">London (GMT)</option>
              <option value="Asia/Tokyo">Tokyo (JST)</option>
            </select>
          </div>

          {/* Language */}
          <div>
            <label 
              className="block text-sm font-semibold text-slate-700 mb-2"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Language
            </label>
            <select
              value={profile.language}
              onChange={(e) => setProfile(prev => ({ ...prev, language: e.target.value }))}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="ja">Japanese</option>
              <option value="zh">Chinese</option>
            </select>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-6 pt-6 border-t border-slate-200/50">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className={`px-8 py-3 rounded-2xl font-medium transition-all duration-300 ${
              isSaving
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-lg hover:shadow-violet-300/50 hover:scale-105'
            }`}
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;