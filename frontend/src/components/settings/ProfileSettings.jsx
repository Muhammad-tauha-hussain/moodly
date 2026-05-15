// src/components/settings/ProfileSettings.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';

const ProfileSettings = () => {
  const { user, updateUser } = useAuth();

  const [profile, setProfile] = useState({
    name: '',
    email: '',
  });
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);

  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Password change state
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Load real user data on mount
  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || '',
        email: user.email || '',
      });
      setAvatarPreview(user.avatar || null);
    }
  }, [user]);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.');
      return;
    }
    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5MB.');
      return;
    }

    setAvatarFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setAvatarPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async () => {
    if (!profile.name.trim() || profile.name.trim().length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }

    setIsSaving(true);
    setError('');
    setSuccess('');

    try {
      // If avatar file selected, upload with FormData
      let response;
      if (avatarFile) {
        const formData = new FormData();
        formData.append('name', profile.name.trim());
        formData.append('avatar', avatarFile);
        response = await authAPI.updateProfile(formData);
      } else {
        response = await authAPI.updateProfile({ name: profile.name.trim() });
      }

      // Update the global user in AuthContext
      updateUser(response.data.user);
      setSuccess('Profile updated successfully!');
      setAvatarFile(null);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleChangePassword = async () => {
    setPasswordError('');
    setPasswordSuccess('');

    if (!passwords.currentPassword || !passwords.newPassword || !passwords.confirmPassword) {
      setPasswordError('All password fields are required.');
      return;
    }
    if (passwords.newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters.');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }
    if (passwords.currentPassword === passwords.newPassword) {
      setPasswordError('New password must be different from current password.');
      return;
    }

    setIsSavingPassword(true);
    try {
      await authAPI.updatePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      setPasswordSuccess('Password updated successfully!');
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => setPasswordSuccess(''), 3000);
    } catch (err) {
      setPasswordError(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setIsSavingPassword(false);
    }
  };

  const initial = user?.name?.charAt(0)?.toUpperCase() || '?';

  return (
    <div className="space-y-6">
      {/* Profile Info */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Profile Information
        </h2>

        {/* Success / Error */}
        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-2xl text-green-700 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            ✅ {success}
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {error}
          </div>
        )}

        {/* Avatar */}
        <div className="flex items-center gap-6 mb-8">
          <div className="relative group">
            {avatarPreview ? (
              <img src={avatarPreview} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg" />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-400 to-pink-400 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                {initial}
              </div>
            )}
            <label className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
            </label>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {user?.name || 'Your Name'}
            </h3>
            <p className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {user?.email || ''}
            </p>
            <p className="text-xs text-slate-400 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Click avatar to change photo
            </p>
          </div>
        </div>

        {/* Name field */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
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

          {/* Email — read only, changing email needs verification flow */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Email Address
            </label>
            <input
              type="email"
              value={profile.email}
              readOnly
              className="w-full px-4 py-3 bg-slate-100 border-2 border-slate-200 rounded-2xl text-slate-500 cursor-not-allowed"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            />
            <p className="text-xs text-slate-400 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Email cannot be changed here for security reasons.
            </p>
          </div>

          {/* Member since */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Member Since
            </label>
            <input
              type="text"
              value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '—'}
              readOnly
              className="w-full px-4 py-3 bg-slate-100 border-2 border-slate-200 rounded-2xl text-slate-500 cursor-not-allowed"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            />
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200/50">
          <button
            onClick={handleSaveProfile}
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

      {/* Change Password */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Change Password
        </h2>

        {passwordSuccess && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-2xl text-green-700 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            ✅ {passwordSuccess}
          </div>
        )}
        {passwordError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {passwordError}
          </div>
        )}

        <div className="space-y-4">
          {[
            { key: 'currentPassword', label: 'Current Password' },
            { key: 'newPassword',     label: 'New Password' },
            { key: 'confirmPassword', label: 'Confirm New Password' },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className="block text-sm font-semibold text-slate-700 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {label}
              </label>
              <input
                type="password"
                value={passwords[key]}
                onChange={(e) => setPasswords(prev => ({ ...prev, [key]: e.target.value }))}
                className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
                placeholder="••••••••"
              />
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200/50">
          <button
            onClick={handleChangePassword}
            disabled={isSavingPassword}
            className={`px-8 py-3 rounded-2xl font-medium transition-all duration-300 ${
              isSavingPassword
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-lg hover:shadow-violet-300/50 hover:scale-105'
            }`}
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {isSavingPassword ? 'Updating...' : 'Update Password'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;