import React, { useState } from 'react';
import { useRhythmStore } from '../context/store';
import { Zap, Plus, Trash2, X, Leaf } from 'lucide-react';

const CATEGORIES = [
  { id: 'mindfulness', label: 'Mindfulness', color: 'emerald' },
  { id: 'movement', label: 'Movement', color: 'emerald' },
  { id: 'wellness', label: 'Wellness', color: 'emerald' },
  { id: 'learning', label: 'Learning', color: 'emerald' },
  { id: 'creativity', label: 'Creativity', color: 'emerald' },
];

export default function HabitsPage() {
  const { habits, addHabit, completeHabit, deleteHabit } = useRhythmStore();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', category: 'mindfulness' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim()) {
      addHabit(formData);
      setFormData({ name: '', category: 'mindfulness' });
      setShowForm(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/30 to-white p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="text-emerald-600" size={32} strokeWidth={1.5} />
            <h1 className="text-3xl font-serif text-emerald-950">Daily Habits</h1>
          </div>
          <p className="text-lg text-sage-700 font-light">
            Small commitments, big transformations. Build habits aligned with your natural rhythm.
          </p>
        </div>

        {/* Add Habit Form */}
        {showForm ? (
          <form onSubmit={handleSubmit} className="mb-10 bg-white rounded-2xl p-8 shadow-soft border border-emerald-100">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-emerald-950 mb-2">
                  Habit Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Morning meditation"
                  className="w-full px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-emerald-950 mb-3">
                  Category
                </label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, category: cat.id })}
                      className={`px-4 py-3 rounded-lg font-medium text-sm transition-all ${
                        formData.category === cat.id
                          ? 'bg-emerald-600 text-white shadow-soft'
                          : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium"
                >
                  Create Habit
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 bg-sage-100 text-sage-700 rounded-xl hover:bg-sage-200 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="mb-10 flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium py-3 px-6 rounded-xl hover:bg-emerald-50 transition-colors"
          >
            <Plus size={20} />
            Create New Habit
          </button>
        )}

        {/* Habits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onComplete={() => completeHabit(habit.id)}
              onDelete={() => deleteHabit(habit.id)}
            />
          ))}
        </div>

        {habits.length === 0 && !showForm && (
          <div className="text-center py-16">
            <Leaf className="mx-auto text-emerald-200 mb-4" size={48} strokeWidth={1.5} />
            <p className="text-sage-600 font-light text-lg mb-2">No habits yet</p>
            <p className="text-sage-500 text-sm">Create your first habit to begin your rhythm.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function HabitCard({ habit, onComplete, onDelete }) {
  const categoryColor = {
    mindfulness: '#16a34a',
    movement: '#22c55e',
    wellness: '#4ade80',
    learning: '#86efac',
    creativity: '#d1fae5',
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-emerald-100 hover:shadow-medium transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-serif font-bold text-emerald-950 mb-2">
            {habit.name}
          </h3>
          <div className="flex items-center gap-2">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: categoryColor[habit.category] }}
            ></span>
            <span className="text-sm text-sage-600 capitalize font-light">
              {habit.category}
            </span>
          </div>
        </div>
        <button
          onClick={onDelete}
          className="p-2 hover:bg-red-50 rounded-lg transition-colors text-sage-500 hover:text-red-500"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* Streak Counter */}
      <div className="mb-6 flex items-center gap-3">
        <div className="text-3xl font-serif font-bold text-emerald-600">
          {habit.streak}
        </div>
        <div>
          <p className="text-xs text-sage-600 uppercase font-medium tracking-wide">
            Day Streak
          </p>
          <p className="text-xs text-sage-500">Keep going!</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="h-2 bg-emerald-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600"
            style={{ width: `${Math.min((habit.streak / 30) * 100, 100)}%` }}
          ></div>
        </div>
        <p className="text-xs text-sage-500 mt-2 font-light">
          {habit.completed ? 'Completed today' : 'Not completed yet'}
        </p>
      </div>

      {/* Complete Button */}
      <button
        onClick={onComplete}
        className={`w-full py-3 rounded-xl font-medium transition-all ${
          habit.completed
            ? 'bg-emerald-100 text-emerald-700 cursor-default'
            : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white'
        }`}
      >
        {habit.completed ? '✓ Completed Today' : 'Mark as Complete'}
      </button>
    </div>
  );
}
