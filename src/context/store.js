import { create } from 'zustand';

export const useRhythmStore = create((set, get) => ({
  // User state
  user: null,
  isExtensionInstalled: false,
  isBlockerActive: false,

  // Habits
  habits: [
    { id: 1, name: 'Morning Meditation', category: 'mindfulness', streak: 12, completed: true },
    { id: 2, name: 'Digital Detox Hour', category: 'wellness', streak: 8, completed: false },
    { id: 3, name: 'Nature Walk', category: 'movement', streak: 5, completed: true },
  ],

  // Blocked sites
  blockedSites: [
    'facebook.com',
    'tiktok.com',
    'reddit.com',
  ],
  quickShieldEnabled: true,

  // Stats
  stats: {
    totalBlockedAttempts: 247,
    longestStreak: 23,
    habitsCompleted: 34,
  },

  // Articles/Stories
  articles: [
    {
      id: 1,
      title: 'Finding Flow in Nature',
      author: 'Dr. Sarah Chen',
      excerpt: 'Discover how spending time in nature can reset your digital habits...',
      readTime: 5,
      type: 'article',
    },
    {
      id: 2,
      title: 'My Journey Back to Presence',
      author: 'Marcus',
      excerpt: 'A personal story about breaking free from constant digital interruptions...',
      readTime: 8,
      type: 'testimonial',
    },
  ],

  // Actions
  addHabit: (habit) => set((state) => ({
    habits: [...state.habits, { ...habit, id: Date.now(), streak: 0 }],
  })),

  completeHabit: (habitId) => set((state) => ({
    habits: state.habits.map((h) =>
      h.id === habitId ? { ...h, completed: true, streak: h.streak + 1 } : h
    ),
  })),

  deleteHabit: (habitId) => set((state) => ({
    habits: state.habits.filter((h) => h.id !== habitId),
  })),

  addBlockedSite: (url) => set((state) => ({
    blockedSites: [...state.blockedSites, url],
  })),

  removeBlockedSite: (url) => set((state) => ({
    blockedSites: state.blockedSites.filter((site) => site !== url),
  })),

  toggleQuickShield: () => set((state) => ({
    quickShieldEnabled: !state.quickShieldEnabled,
  })),

  toggleBlocker: () => set((state) => ({
    isBlockerActive: !state.isBlockerActive,
  })),

  setExtensionInstalled: (installed) => set({
    isExtensionInstalled: installed,
  }),

  setUser: (user) => set({ user }),
}));
