# 🌿 Rhythm - Complete Architecture & Setup Guide

## 🎯 Project Overview

**Rhythm** is a beautifully designed web application and Chrome extension that helps users:
- Build mindful daily habits
- Block distracting websites intelligently
- Track progress through stunning visualizations
- Find their natural pace in our fast-paced digital age

**Design Aesthetic:** Minimalist, nature-inspired, premium
**Color Scheme:** Emerald Green + White + Sage Neutrals
**Navigation:** Left-side vertical sidebar (desktop) + hamburger (mobile)

---

## 📦 Quick Start

### Prerequisites
- Node.js 16+ (download from nodejs.org)
- npm or yarn

### Installation & Running

```bash
# Navigate to project
cd rhythm-redesign

# Install dependencies
npm install

# Start development server
npm run dev
# Opens at http://localhost:3000

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🏗️ Complete Project Structure

```
rhythm-redesign/
│
├── src/
│   ├── components/
│   │   └── Sidebar.jsx                    # Left navigation sidebar
│   │       ├── Logo section with gradient badge
│   │       ├── 5 navigation items
│   │       ├── Active state indicator
│   │       ├── Settings button
│   │       ├── Extension status badge
│   │       └── Mobile responsive (hamburger menu)
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   │   ├── Welcome message
│   │   │   ├── Quick stat cards (4 columns)
│   │   │   ├── Today's Focus checklist
│   │   │   └── Weekly overview grid
│   │   │
│   │   ├── HabitsPage.jsx
│   │   │   ├── Create habit form (modal)
│   │   │   ├── Habit cards grid
│   │   │   ├── Streak counter
│   │   │   ├── Progress bar
│   │   │   └── Complete/Delete actions
│   │   │
│   │   ├── BlockingPage.jsx
│   │   │   ├── Extension Installation CTA (if not installed)
│   │   │   │   ├── Gradient background
│   │   │   │   ├── "Extend Your Protection" headline
│   │   │   │   └── Install button
│   │   │   ├── Extension Status Card (if installed)
│   │   │   │   ├── Connected badge
│   │   │   │   └── Toggle switch (ON/OFF)
│   │   │   ├── Quick Shield toggle
│   │   │   │   └── Shows 30+ auto-blocked sites preview
│   │   │   └── Custom Blocks section
│   │   │       ├── Add site input
│   │   │       └── Blocked sites list
│   │   │
│   │   ├── ReadPage.jsx
│   │   │   ├── Article cards grid
│   │   │   │   ├── Type badge
│   │   │   │   ├── Title, excerpt, author
│   │   │   │   └── Read time
│   │   │   ├── Article detail view
│   │   │   │   ├── Full text
│   │   │   │   └── Key insight callout
│   │   │   └── Testimonials section
│   │   │       └── 4-card grid with quotes
│   │   │
│   │   └── AnalyticsPage.jsx
│   │       ├── Metrics row (4 cards)
│   │       ├── Weekly Activity bar chart
│   │       ├── 30-Day Trend line chart
│   │       ├── Habit Streaks section
│   │       │   └── Individual streak cards with progress
│   │       └── Summary cards (3 columns)
│   │
│   ├── context/
│   │   └── store.js
│   │       ├── Zustand store
│   │       ├── State: user, habits, blockedSites, stats, articles
│   │       ├── Actions: addHabit, completeHabit, addBlockedSite, etc.
│   │       └── Extension status: isExtensionInstalled, isBlockerActive
│   │
│   ├── App.jsx
│   │   ├── BrowserRouter setup
│   │   ├── Routes to all pages
│   │   ├── Sidebar component wrapper
│   │   └── Extension detection listener
│   │
│   ├── index.css
│   │   ├── Tailwind directives
│   │   ├── Custom animations (fadeIn, slideInUp, pulseSoft)
│   │   ├── Scrollbar styling
│   │   └── Global element styles
│   │
│   └── main.jsx
│       └── React DOM render entry point
│
├── public/
│   └── (static assets)
│
├── index.html
│   ├── HTML structure
│   ├── Font imports (Fraunces, Inter from Google Fonts)
│   └── Root div for React
│
├── vite.config.js
│   ├── React plugin
│   ├── Dev server on port 3000
│   └── Terser minification
│
├── tailwind.config.js
│   ├── Custom emerald color palette (50-950)
│   ├── Sage neutral palette
│   ├── Custom spacing (sidebar: 280px)
│   ├── Custom shadows (soft, medium, lg)
│   ├── Custom animations
│   └── Font family configuration
│
├── postcss.config.js
│   ├── Tailwind CSS
│   └── Autoprefixer
│
├── package.json
│   ├── Dependencies (react, router, zustand, recharts, lucide)
│   ├── Dev dependencies (vite, tailwind, postcss)
│   └── Scripts (dev, build, preview, lint)
│
├── DESIGN_GUIDE.md
│   ├── Complete design philosophy
│   ├── Color palette reference
│   ├── Typography scale
│   ├── Component patterns
│   ├── Animation specifications
│   └── Future enhancements
│
└── .gitignore
    └── Standard Node.js ignore patterns
```

---

## 🎨 Design System at a Glance

### Color Palette
**Emerald (Primary):**
- Used for: buttons, links, active states, badges
- Range: 50 (lightest) → 950 (darkest)
- Key: 600 for primary, 700 for hover

**White:**
- Background for all cards and main content area

**Sage (Neutral):**
- Text colors, borders, subtle backgrounds
- 600 for body text, 900 for dark text

### Typography
```
Headlines:  Fraunces (serif)   - Warm, elegant
Body:       Inter (sans-serif) - Clean, readable
Weights:    300 (light), 400 (regular), 600 (medium), 700 (bold)
```

### Spacing & Sizing
```
Sidebar width:  280px (desktop only)
Sidebar margin: w-sidebar in Tailwind
Padding:        p-4 (1rem) to p-12 (3rem)
Border radius:  rounded-xl (buttons), rounded-2xl (cards)
Shadow:         shadow-soft (default), shadow-medium (hover)
```

### Interactive Elements
```
Buttons:    emerald-600 text-white, hover: emerald-700
Cards:      white bg, border: emerald-100, shadow-soft
Toggles:    width: w-14 (56px), height: h-8 (32px)
Links:      text-emerald-600, hover: text-emerald-700
```

---

## 🔄 State Management with Zustand

### Store Location: `src/context/store.js`

### Key States
```javascript
// User & Extension
user: null
isExtensionInstalled: false
isBlockerActive: false

// Habits (array of objects)
habits: [
  { id, name, category, streak, completed }
]

// Site Blocking
blockedSites: ['facebook.com', 'tiktok.com', ...]
quickShieldEnabled: true  // Auto-block adult sites

// Statistics
stats: {
  totalBlockedAttempts: 247,
  longestStreak: 23,
  habitsCompleted: 34,
}

// Content
articles: [
  { id, title, author, excerpt, readTime, type }
]
```

### Key Actions
```javascript
addHabit(habit)                    // Create new habit
completeHabit(habitId)             // Mark as complete, increment streak
deleteHabit(habitId)               // Remove habit
addBlockedSite(url)                // Add to custom blocks
removeBlockedSite(url)             // Remove from blocks
toggleQuickShield()                // Enable/disable auto-block
toggleBlocker()                    // ON/OFF toggle
setExtensionInstalled(boolean)     // Detect extension
setUser(user)                      // Set user data
```

---

## 🧩 Component Breakdown

### Sidebar Component
**File:** `src/components/Sidebar.jsx`

**Features:**
- Fixed position on desktop (300px left)
- Collapsible hamburger on mobile
- 5 nav items with icons
- Active route highlighting
- Settings button
- Extension status badge (pulsing)

**Props:** None (uses React Router hooks)

**Key Classes:**
```
fixed left-0 top-0 h-screen w-sidebar
md:flex (show on desktop)
translate-x-0 (open) / -translate-x-full (closed on mobile)
```

### Page Components

**Dashboard.jsx**
- Stat cards with icons + metrics
- Today's Focus checklist
- Weekly overview grid
- Gradient background

**HabitsPage.jsx**
- Create habit form (modal)
- Habit cards with streak counters
- Progress bars (gradient)
- Delete buttons
- Empty state

**BlockingPage.jsx**
- Extension CTA card (gradient, decorative circles)
- Extension status card with toggle
- Quick Shield toggle + preview
- Custom blocks input + list
- Delete site buttons

**ReadPage.jsx**
- Article cards (clickable)
- Article detail view
- Testimonials grid
- Type badges (Article vs Story)

**AnalyticsPage.jsx**
- 4 metric cards (row)
- 2 charts (bar + line) via Recharts
- Streak cards with progress
- Summary cards with percentage bars

---

## 🔌 Extension Integration Points

### App listens for extension:
```javascript
window.addEventListener('message', (event) => {
  if (event.data.type === 'RHYTHM_EXTENSION_DETECTED') {
    store.setExtensionInstalled(true);
  }
});
```

### Extension should send:
```javascript
window.postMessage({
  type: 'RHYTHM_EXTENSION_DETECTED'
}, '*');
```

### State synced between app & extension:
- `isBlockerActive` (ON/OFF toggle)
- `blockedSites` list
- `quickShieldEnabled` flag
- `stats.totalBlockedAttempts`

---

## 🎯 Page-by-Page Features

### Dashboard (`/`)
**When you visit:** Welcome message + daily habit overview
**Components:**
- Leaf icon in header
- "Welcome to Rhythm" message (serif, large)
- 4 stat cards (Flame, CheckCircle2, Zap, Leaf icons)
- Today's Focus checklist with habit badges
- Weekly grid showing habit completion

**Interactions:**
- Check/uncheck habits
- Navigate to Habits page
- Navigate to Blocking page

---

### Habits Page (`/habits`)
**Purpose:** Create and manage daily habits
**Components:**
- "Create New Habit" button
- Form modal (name input, category select)
- Habit cards in grid (2 columns on desktop, 1 on mobile)
- Each card shows: name, category indicator, streak, progress bar, complete/delete buttons

**Interactions:**
- Click to open form
- Submit form to add habit
- Click checkbox to complete
- Click delete to remove
- Form closes after submit

**States:**
- Form open/closed
- Habit completed/not completed
- Streak counter updates

---

### Blocking Page (`/blocking`)
**Purpose:** Manage site blocking and install extension
**Key Feature:** Changes UI based on extension status

**If Extension NOT Installed:**
- Large gradient card (emerald 500→700)
- "Extend Your Protection" headline
- Description text
- White "Install Chrome Extension" button
- Decorative background circles (opacity 0.1)

**If Extension IS Installed:**
- White status card with pulsing "Connected" badge
- Toggle switch (ON/OFF)
- "Blocker Status" label
- Current state displayed (ON or OFF)

**Quick Shield:**
- Toggle switch
- Shows: "pornhub.com", "xvideos.com", etc. + "+26 more"
- Only visible when enabled

**Custom Blocks:**
- Input field to add URLs
- List of added sites (with delete buttons)
- "Add Custom Block" button

**Interactions:**
- Click Install button → Sets extension installed flag → UI updates
- Toggle blocker ON/OFF → State changes → Button text updates
- Toggle Quick Shield → Badge preview shows/hides
- Add site → Form validates → Site added to list
- Delete site → Site removed from list

---

### Read Page (`/read`)
**Purpose:** Peaceful space for articles and testimonials
**Components:**
- Article cards grid (2 columns)
  - Type badge (Article or Story)
  - Title
  - Excerpt
  - Author name
  - Read time (5 min, 8 min, etc.)
  - Hover shadow effect
- Article detail view
  - Back button
  - Full article content
  - Key insight callout box
  - Share prompt
- Testimonials section
  - 4 cards in grid
  - Emoji avatar
  - Name + role
  - Inspirational quote

**Interactions:**
- Click article card → Detail view opens
- Click "Back to Articles" → Returns to grid
- Click testimonial → Optional expand (future feature)

**Design Notes:**
- Cards have soft shadows on hover
- Type badges are emerald-100 bg
- Detail view has serif font for title
- Callout box has emerald-50 bg with border

---

### Analytics Page (`/analytics`)
**Purpose:** Celebrate progress with visual data
**Components:**
- Metrics row (4 cards):
  - Zap icon: Current Streak
  - TrendingUp icon: This Week
  - Shield icon: Sites Blocked
  - Calendar icon: Active Habits
- Weekly Activity bar chart (Recharts)
  - Days on X-axis
  - Blocked + Habits on Y-axis
  - Emerald bars with border-radius
- 30-Day Trend line chart
  - Line chart with dots
  - Animated on load
- Habit Streaks section
  - Individual cards per habit
  - Streak count (large)
  - Percentage to 30-day goal
  - Progress bar with gradient fill
- Summary cards (3 columns)
  - Habits Completed
  - Blocks Prevented
  - Consistency %
  - Progress bars with percentage

**Interactions:**
- Hover charts → Tooltip appears
- Chart animates on page load
- Cards have soft hover shadow

---

## 🚀 Development Workflow

### Adding a New Page

1. Create file in `src/pages/NewPage.jsx`
2. Import necessary hooks (useRhythmStore, useNavigate)
3. Import icons from lucide-react
4. Build UI with Tailwind classes
5. Add route in `App.jsx`
6. Add nav item in `Sidebar.jsx`

### Adding a New Feature

1. Add state to `store.js`
2. Add action to `store.js`
3. Import in component: `const { state, action } = useRhythmStore()`
4. Use in component logic
5. Update UI based on state

### Styling Guidelines

```javascript
// Use Tailwind classes
<div className="p-8 bg-white rounded-2xl shadow-soft border border-emerald-100">
  
// Colors
className="text-emerald-950"        // Dark text
className="text-sage-700"           // Body text
className="bg-emerald-50"           // Light background

// Spacing
className="p-4 p-6 p-8 p-12"       // Padding
className="gap-2 gap-3 gap-4"      // Gaps

// Shadows
className="shadow-soft"             // Light shadow
className="hover:shadow-medium"     // On hover

// Hover effects
className="hover:bg-emerald-50"     // Background change
className="hover:text-emerald-700"  // Color change
className="transition-all"          // Smooth

// Responsive
className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
```

---

## 🔧 Customization

### Change Primary Color
Edit `tailwind.config.js`:
```javascript
colors: {
  emerald: {
    600: '#your-color'  // Change primary
  }
}
```

### Change Font
Edit `index.html` and `tailwind.config.js`:
```javascript
fontFamily: {
  serif: ['"YourFont"', 'Georgia', 'serif'],
  sans: ['"YourFont"', 'system-ui', 'sans-serif'],
}
```

### Add New Chart
Import in page:
```javascript
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
```

---

## 📱 Responsive Design

**Desktop (md and above):**
- Sidebar fixed on left (280px)
- Main content takes full width minus sidebar
- 2-4 column grids

**Tablet (sm to md):**
- Sidebar visible but narrower
- 2 column grids
- Adjusted padding

**Mobile (below sm):**
- Hamburger menu
- Sidebar overlays content
- 1 column layouts
- Touch-friendly buttons (min 44px)

---

## 🌟 Premium Details

1. **Font weights** - Use light (300) for body, bold (700) for headings
2. **Spacing** - Generous breathing room between sections
3. **Shadows** - Soft, subtle (never harsh)
4. **Animations** - Smooth transitions (0.2s - 0.5s)
5. **Colors** - Emerald from nature, sage for calm
6. **Borders** - Emerald-100 for subtle, emerald-200 for emphasis
7. **Icons** - Stroke-width: 1.5 for consistency
8. **Hover states** - Always provide visual feedback

---

## 🐛 Debugging

### Extension not detected?
- Check browser console for errors
- Verify extension sends correct message type
- Check window.postMessage in extension

### Store not updating?
- Import useRhythmStore correctly
- Call actions as functions
- Check Zustand DevTools browser extension

### Styling not applying?
- Verify class names are in tailwind.config.js
- Clear node_modules and reinstall
- Check CSS file is imported in main.jsx

---

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Zustand](https://github.com/pmndrs/zustand)
- [Recharts](https://recharts.org)
- [Lucide Icons](https://lucide.dev)

---

## ✨ Features Checklist

- [x] Sidebar navigation with active states
- [x] Dashboard with welcome message + stats
- [x] Habits creation and tracking
- [x] Site blocking with custom URLs
- [x] Quick Shield (auto-block adult sites)
- [x] Extension installation CTA
- [x] Extension status toggle
- [x] Read page with articles + testimonials
- [x] Analytics with charts and streaks
- [x] Responsive mobile design
- [x] Smooth animations and transitions
- [x] Zustand state management
- [x] Color palette and typography
- [x] All components styled consistently

---

## 🎉 You're Ready!

The Rhythm app is fully architected and ready to extend. Every component follows the design system, every page is responsive, and the state management is predictable.

**Next steps:**
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Explore the pages
4. Customize as needed
5. Build your Chrome extension with the same design

**Remember:** The goal is to help users find their rhythm. Keep the design calm, the interactions smooth, and the purpose clear.

---

*Built with care for your digital wellness.* 🌿
