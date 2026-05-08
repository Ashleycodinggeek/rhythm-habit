import React from 'react';
import { useRhythmStore } from '../context/store';
import { BarChart3, TrendingUp, Zap, Shield, Calendar } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const STREAK_DATA = [
  { day: 'Mon', blocked: 8, habits: 3 },
  { day: 'Tue', blocked: 12, habits: 4 },
  { day: 'Wed', blocked: 6, habits: 3 },
  { day: 'Thu', blocked: 15, habits: 4 },
  { day: 'Fri', blocked: 10, habits: 3 },
  { day: 'Sat', blocked: 5, habits: 2 },
  { day: 'Sun', blocked: 18, habits: 4 },
];

export default function AnalyticsPage() {
  const { habits, stats } = useRhythmStore();
  const completedHabits = habits.filter((h) => h.completed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/30 to-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="text-emerald-600" size={32} strokeWidth={1.5} />
            <h1 className="text-3xl font-serif text-emerald-950">Your Progress</h1>
          </div>
          <p className="text-lg text-sage-700 font-light">
            Track your journey back to rhythm. Every habit counts.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          <MetricCard
            icon={Zap}
            label="Current Streak"
            value={stats.longestStreak}
            unit="days"
          />
          <MetricCard
            icon={TrendingUp}
            label="This Week"
            value={stats.habitsCompleted}
            unit="completed"
          />
          <MetricCard
            icon={Shield}
            label="Sites Blocked"
            value={stats.totalBlockedAttempts}
            unit="attempts"
          />
          <MetricCard
            icon={Calendar}
            label="Active Habits"
            value={habits.length}
            unit="total"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Weekly Activity */}
          <div className="bg-white rounded-2xl p-8 shadow-soft border border-emerald-100">
            <h2 className="text-lg font-serif font-bold text-emerald-950 mb-6">
              Weekly Activity
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={STREAK_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
                <XAxis dataKey="day" stroke="#9ca89f" />
                <YAxis stroke="#9ca89f" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#f0fdf4',
                    border: '1px solid #d1fae5',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="blocked" fill="#22c55e" radius={[8, 8, 0, 0]} />
                <Bar dataKey="habits" fill="#16a34a" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Trend Line */}
          <div className="bg-white rounded-2xl p-8 shadow-soft border border-emerald-100">
            <h2 className="text-lg font-serif font-bold text-emerald-950 mb-6">
              30-Day Trend
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={STREAK_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
                <XAxis dataKey="day" stroke="#9ca89f" />
                <YAxis stroke="#9ca89f" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#f0fdf4',
                    border: '1px solid #d1fae5',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="blocked"
                  stroke="#16a34a"
                  strokeWidth={3}
                  dot={{ fill: '#16a34a', r: 5 }}
                  isAnimationActive
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Habit Streaks */}
        <div className="bg-white rounded-2xl p-8 shadow-soft border border-emerald-100">
          <h2 className="text-lg font-serif font-bold text-emerald-950 mb-6">
            Habit Streaks
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {habits.map((habit) => (
              <StreakCard key={habit.id} habit={habit} />
            ))}
          </div>

          {habits.length === 0 && (
            <div className="text-center py-12 text-sage-600">
              <p className="font-light">No habits yet. Start building your rhythm!</p>
            </div>
          )}
        </div>

        {/* Weekly Summary */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <SummaryCard
            label="Habits Completed"
            value={completedHabits.length}
            total={habits.length}
            color="emerald"
          />
          <SummaryCard
            label="Blocks Prevented"
            value={stats.totalBlockedAttempts}
            total={stats.totalBlockedAttempts}
            color="emerald"
          />
          <SummaryCard
            label="Consistency"
            value={Math.round((completedHabits.length / Math.max(habits.length, 1)) * 100)}
            total={100}
            unit="%"
            color="emerald"
          />
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, unit }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-emerald-100 hover:shadow-medium transition-all">
      <Icon className="text-emerald-600 mb-3" size={24} strokeWidth={1.5} />
      <p className="text-xs text-sage-600 font-medium uppercase tracking-wide mb-2">
        {label}
      </p>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-serif font-bold text-emerald-950">{value}</span>
        <span className="text-sm text-sage-500">{unit}</span>
      </div>
    </div>
  );
}

function StreakCard({ habit }) {
  const percentage = Math.min((habit.streak / 30) * 100, 100);

  return (
    <div className="p-6 bg-gradient-to-br from-emerald-50 to-white rounded-xl border border-emerald-100">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-serif font-bold text-emerald-950">{habit.name}</h3>
          <p className="text-xs text-sage-600 capitalize font-light">{habit.category}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-serif font-bold text-emerald-600">{habit.streak}</p>
          <p className="text-xs text-sage-600 font-light">day streak</p>
        </div>
      </div>

      <div className="relative h-2 bg-emerald-100 rounded-full overflow-hidden mb-3">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <p className="text-xs text-sage-500 font-light text-center">
        {percentage.toFixed(0)}% to 30-day goal
      </p>
    </div>
  );
}

function SummaryCard({ label, value, total, unit = '', color }) {
  const percentage = Math.round((value / total) * 100);

  return (
    <div className="bg-white rounded-2xl p-8 shadow-soft border border-emerald-100 text-center">
      <p className="text-xs text-sage-600 font-medium uppercase tracking-wide mb-3">
        {label}
      </p>
      <div className="text-4xl font-serif font-bold text-emerald-950 mb-2">
        {value}
        <span className="text-2xl text-sage-500">{unit}</span>
      </div>
      <div className="h-1 bg-emerald-100 rounded-full overflow-hidden mb-3">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600"
          style={{ width: `${Math.min(percentage, 100)}%` }}
        ></div>
      </div>
      <p className="text-xs text-sage-600 font-light">of {total} {unit || 'total'}</p>
    </div>
  );
}
