import React from 'react';
import { useRhythmStore } from '../context/store';
import { Leaf, Flame, CheckCircle2, Zap } from 'lucide-react';

export default function Dashboard() {
  const { habits, stats } = useRhythmStore();
  const todayHabits = habits.filter((h) => !h.completed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/30 to-white">
      {/* Welcome Section */}
      <div className="py-16 px-8 text-center max-w-2xl mx-auto">
        <div className="mb-6">
          <Leaf className="mx-auto text-emerald-600 mb-4" size={40} strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-light text-emerald-950 mb-4 leading-tight">
          Welcome to Rhythm
        </h1>
        <p className="text-lg text-sage-700 font-light leading-relaxed max-w-xl mx-auto">
          Step out of the noise, find your flow, and return to your natural pace.
        </p>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 max-w-6xl mx-auto">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <StatCard
            icon={Flame}
            label="Best Streak"
            value={stats.longestStreak}
            unit="days"
            color="emerald"
          />
          <StatCard
            icon={CheckCircle2}
            label="Habits Done"
            value={stats.habitsCompleted}
            unit="total"
            color="emerald"
          />
          <StatCard
            icon={Zap}
            label="Blocked"
            value={stats.totalBlockedAttempts}
            unit="attempts"
            color="emerald"
          />
          <StatCard
            icon={Leaf}
            label="In Rhythm"
            value={habits.filter((h) => h.completed).length}
            unit={`of ${habits.length}`}
            color="emerald"
          />
        </div>

        {/* Today's Focus */}
        <div className="bg-white rounded-2xl p-8 shadow-soft border border-emerald-100">
          <h2 className="text-xl font-serif text-emerald-950 mb-6">Today's Focus</h2>
          <div className="space-y-3">
            {todayHabits.length > 0 ? (
              todayHabits.map((habit) => (
                <div
                  key={habit.id}
                  className="flex items-center gap-4 p-4 bg-emerald-50/50 rounded-lg hover:bg-emerald-50 transition-colors"
                >
                  <input type="checkbox" className="w-5 h-5 accent-emerald-600 rounded" />
                  <div className="flex-1">
                    <p className="font-medium text-emerald-950">{habit.name}</p>
                    <p className="text-xs text-sage-600 capitalize">{habit.category}</p>
                  </div>
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">
                    {habit.streak} day streak
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-sage-600">
                <p className="font-light">All habits completed for today!</p>
                <p className="text-sm mt-2">Great job staying in rhythm.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Weekly Overview */}
      <div className="mx-auto max-w-6xl px-8 py-8">
        <div className="bg-white rounded-2xl p-8 shadow-soft border border-emerald-100">
          <h2 className="text-xl font-serif text-emerald-950 mb-6">This Week</h2>
          <div className="grid grid-cols-7 gap-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
              <div key={day} className="text-center">
                <p className="text-xs text-sage-600 mb-3 font-medium">{day}</p>
                <div className="h-12 rounded-lg bg-emerald-100/50 border-2 border-emerald-200 flex items-center justify-center">
                  <span className="text-sm font-medium text-emerald-700">
                    {Math.max(0, Math.floor(Math.random() * 4))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, unit, color }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-emerald-100 hover:shadow-medium transition-all">
      <Icon className={`text-${color}-600 mb-4`} size={28} strokeWidth={1.5} />
      <p className="text-xs text-sage-600 font-medium uppercase tracking-wide mb-2">{label}</p>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-serif font-bold text-emerald-950">{value}</span>
        <span className="text-sm text-sage-500">{unit}</span>
      </div>
    </div>
  );
}
