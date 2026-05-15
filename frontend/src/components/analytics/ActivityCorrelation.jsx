// src/components/analytics/ActivityCorrelation.jsx
import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';

const MOOD_SCORE = {
  happy: 8, excited: 9, calm: 7,
  neutral: 5, sad: 3, anxious: 4,
  angry: 2, depressed: 2,
};

// Fallback display when no activity data exists yet
const PLACEHOLDER_ACTIVITIES = [
  { name: 'Exercise',    icon: '🏃', color: 'from-green-400 to-emerald-400', note: 'Track this by adding it to your mood logs' },
  { name: 'Meditation',  icon: '🧘', color: 'from-blue-400 to-cyan-400',     note: 'Track this by adding it to your mood logs' },
  { name: 'Social Time', icon: '👥', color: 'from-purple-400 to-pink-400',   note: 'Track this by adding it to your mood logs' },
  { name: 'Sleep',       icon: '😴', color: 'from-indigo-400 to-blue-400',   note: 'Track this by adding it to your mood logs' },
];

const ActivityCorrelation = ({ timeRange }) => {
  const { moods, moodsLoading } = useApp();

  const { activities, hasData } = useMemo(() => {
    if (!moods || moods.length === 0) return { activities: [], hasData: false };

    // Extract activities from mood logs
    const activityMap = {};
    moods.forEach(m => {
      if (!m.activities || m.activities.length === 0) return;
      const score = MOOD_SCORE[m.mood] || 5;
      m.activities.forEach(activity => {
        if (!activityMap[activity]) activityMap[activity] = { scores: [], count: 0 };
        activityMap[activity].scores.push(score);
        activityMap[activity].count++;
      });
    });

    if (Object.keys(activityMap).length === 0) return { activities: [], hasData: false };

    const activities = Object.entries(activityMap)
      .map(([name, { scores, count }]) => {
        const avgScore = scores.reduce((s, v) => s + v, 0) / scores.length;
        return {
          name,
          impact: Math.round(avgScore * 10) / 10,
          count,
          trend: avgScore >= 7 ? 'positive' : avgScore >= 5 ? 'neutral' : 'negative',
          icon: '✨',
          color: avgScore >= 7 ? 'from-green-400 to-emerald-400'
               : avgScore >= 5 ? 'from-slate-400 to-gray-400'
               : 'from-orange-400 to-red-400',
        };
      })
      .sort((a, b) => b.impact - a.impact);

    return { activities, hasData: true };
  }, [moods, timeRange]);

  const positiveCount = activities.filter(a => a.trend === 'positive').length;
  const negativeCount = activities.filter(a => a.trend === 'negative').length;
  const topBooster = activities[0];
  const topDrainer = [...activities].reverse()[0];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-slate-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Activity Correlation
        </h3>
        <p className="text-sm text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          How different activities affect your mood
        </p>
      </div>

      {moodsLoading && (
        <div className="flex justify-center py-10">
          <div className="w-8 h-8 border-4 border-violet-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {!moodsLoading && !hasData && (
        <div className="text-center py-8">
          <div className="text-5xl mb-3">📋</div>
          <p className="text-slate-600 font-medium mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            No activity data yet
          </p>
          <p className="text-sm text-slate-500 mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            When logging your mood, add activities to see how they correlate with your emotional state.
          </p>
          <div className="space-y-3 text-left">
            {PLACEHOLDER_ACTIVITIES.map(({ name, icon, color, note }) => (
              <div key={name} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-xl shadow-sm flex-shrink-0`}>
                  {icon}
                </div>
                <div>
                  <div className="font-semibold text-slate-800 text-sm" style={{ fontFamily: "'Quicksand', sans-serif" }}>{name}</div>
                  <div className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>{note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!moodsLoading && hasData && (
        <>
          {/* Summary */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">✨</span>
                <span className="text-xs font-semibold text-green-700 uppercase tracking-wide" style={{ fontFamily: "'Quicksand', sans-serif" }}>Mood Boosters</span>
              </div>
              <div className="text-2xl font-bold text-green-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>{positiveCount}</div>
              <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Activities that lift your spirits</div>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border border-orange-200">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">⚠️</span>
                <span className="text-xs font-semibold text-orange-700 uppercase tracking-wide" style={{ fontFamily: "'Quicksand', sans-serif" }}>Watch Out For</span>
              </div>
              <div className="text-2xl font-bold text-orange-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>{negativeCount}</div>
              <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Activities that drain energy</div>
            </div>
          </div>

          {/* Activity list */}
          <div className="space-y-3">
            {activities.map((activity, index) => (
              <div key={index} className="group">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activity.color} flex items-center justify-center text-xl shadow-sm flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-slate-800 text-sm capitalize" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {activity.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>{activity.count}x</span>
                        <span className={`text-sm font-bold ${activity.trend === 'positive' ? 'text-green-600' : activity.trend === 'negative' ? 'text-red-600' : 'text-slate-600'}`}
                          style={{ fontFamily: "'Quicksand', sans-serif" }}>
                          {activity.impact}/10
                        </span>
                      </div>
                    </div>
                    <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full bg-gradient-to-r ${activity.color} rounded-full transition-all duration-1000`}
                        style={{ width: `${(activity.impact / 10) * 100}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Insights */}
          {topBooster && (
            <div className="mt-6 space-y-3">
              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200">
                <div className="flex items-start gap-3">
                  <span className="text-xl">💡</span>
                  <div>
                    <p className="text-sm font-medium text-slate-800 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Top Mood Booster</p>
                    <p className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      <strong className="capitalize">{topBooster.name}</strong> improves your mood to {topBooster.impact}/10 on average. Keep it up!
                    </p>
                  </div>
                </div>
              </div>

              {topDrainer && topDrainer.trend === 'negative' && (
                <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl border border-orange-200">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">⚡</span>
                    <div>
                      <p className="text-sm font-medium text-slate-800 mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>Recommendation</p>
                      <p className="text-xs text-slate-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        <strong className="capitalize">{topDrainer.name}</strong> correlates with lower mood ({topDrainer.impact}/10). Consider reducing it.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ActivityCorrelation;