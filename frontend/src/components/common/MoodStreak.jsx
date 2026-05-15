// src/components/common/MoodStreak.jsx
import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';

const MoodStreak = () => {
  const { moods } = useApp();

  const { streakDays, bestStreak, weekCompleted } = useMemo(() => {
    if (!moods || moods.length === 0) {
      return { streakDays: 0, bestStreak: 0, weekCompleted: Array(7).fill(false) };
    }

    // Get unique days that have at least one mood log
    const loggedDays = new Set(
      moods.map((m) => new Date(m.createdAt).toDateString())
    );

    // Calculate current streak (consecutive days back from today)
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      if (loggedDays.has(d.toDateString())) {
        streak++;
      } else {
        break;
      }
    }

    // Calculate best streak
    const sortedDays = [...loggedDays]
      .map((d) => new Date(d).getTime())
      .sort((a, b) => a - b);

    let best = 0, current = 1;
    for (let i = 1; i < sortedDays.length; i++) {
      const diff = (sortedDays[i] - sortedDays[i - 1]) / (1000 * 60 * 60 * 24);
      if (Math.round(diff) === 1) {
        current++;
        best = Math.max(best, current);
      } else {
        current = 1;
      }
    }
    best = Math.max(best, streak);

    // This week (Mon–Sun)
    const weekDayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const weekCompleted = weekDayNames.map((_, i) => {
      const d = new Date();
      const day = d.getDay(); // 0=Sun
      const mondayOffset = (day === 0 ? -6 : 1 - day);
      const targetDate = new Date(d);
      targetDate.setDate(d.getDate() + mondayOffset + i);
      return loggedDays.has(targetDate.toDateString());
    });

    return { streakDays: streak, bestStreak: best, weekCompleted };
  }, [moods]);

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const daysToRecord = bestStreak > streakDays ? bestStreak - streakDays : 0;

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Your Streak
        </h3>
        <span className="text-2xl">🔥</span>
      </div>

      {/* Current Streak */}
      <div className="text-center mb-6">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-200 to-red-200 rounded-full blur-xl opacity-60" />
          <div className="relative bg-gradient-to-r from-orange-400 to-red-400 text-white rounded-full w-24 h-24 flex items-center justify-center mx-auto shadow-lg">
            <div>
              <div className="text-4xl font-bold" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {streakDays}
              </div>
              <div className="text-xs uppercase tracking-wide" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Days
              </div>
            </div>
          </div>
        </div>
        <p className="text-sm text-slate-600 mt-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          {streakDays === 0
            ? 'Log today to start your streak! 💪'
            : streakDays === 1
            ? 'Great start! Keep going! 🌱'
            : 'Amazing! Keep it up! 🎉'}
        </p>
      </div>

      {/* Week Progress */}
      <div className="space-y-2 mb-4">
        <p className="text-xs font-medium text-slate-600 uppercase tracking-wide" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          This Week
        </p>
        <div className="flex justify-between gap-1">
          {weekDays.map((day, index) => (
            <div key={index} className="flex flex-col items-center gap-1">
              <span className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {day}
              </span>
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                  weekCompleted[index]
                    ? 'bg-gradient-to-br from-green-400 to-emerald-500 text-white shadow-md scale-105'
                    : 'bg-slate-100 text-slate-300'
                }`}
              >
                {weekCompleted[index] ? '✓' : '○'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Best Streak */}
      <div className="pt-4 border-t border-slate-200/50 flex items-center justify-between">
        <span className="text-sm text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          🏆 Best Streak
        </span>
        <span className="text-lg font-bold bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          {bestStreak} days
        </span>
      </div>

      {/* Motivation */}
      <div className="mt-4 p-3 bg-gradient-to-r from-violet-50 to-pink-50 rounded-xl">
        <p className="text-xs text-center text-slate-700" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          {daysToRecord > 0
            ? `💪 Just ${daysToRecord} more ${daysToRecord === 1 ? 'day' : 'days'} to beat your record!`
            : streakDays > 0
            ? `🏆 You're on a new record streak!`
            : `🌟 Start logging daily to build your streak!`}
        </p>
      </div>
    </div>
  );
};

export default MoodStreak;