# 🌿 Rhythm - Find Your Flow

> **Step out of the noise, find your flow, and return to your natural pace.**

A beautifully architected web application and Chrome extension designed to help users reclaim their digital wellness through mindful habit formation and intelligent site blocking.

---

## 🎨 Design Philosophy

### Aesthetic
- **Vibe:** Minimalist, calm, premium, nature-inspired
- **Metaphor:** A digital forest / botanical sanctuary
- **Typography:** Serif headlines (Fraunces) for warmth, sans-serif body (Inter) for clarity
- **Interaction:** Soft shadows, rounded corners, smooth transitions
- **No heavy grids** – breathing room is intentional

### Color Palette

```
Primary (Emerald):
  - 50:  #f0fdf4 (barely visible)
  - 100: #dcfce7 (subtle backgrounds)
  - 200: #bbf7d0 (borders, hover states)
  - 300: #86efac (UI elements)
  - 400: #4ade80 (interactive elements)
  - 500: #22c55e (primary brand)
  - 600: #16a34a (emphasis, buttons)
  - 700: #15803d (dark interactive)
  - 800: #166534 (headings)
  - 900: #134e4a (deepest text)
  - 950: #0f3b2c (very rare)

Neutral (Sage):
  - 50:  #f9faf8
  - 100: #f3f4f2
  - 200: #e8ebe7
  - 300: #d4dad3
  - 400: #9ca89f
  - 500: #6b7563
  - 600: #556b52
  - 700: #434c40
  - 800: #3c4339
  - 900: #343934
```

---

## 🏗️ Architecture Overview

### Tech Stack
- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS (custom emerald palette)
- **Routing:** React Router v6
- **State Management:** Zustand
- **Charts:** Recharts
- **Icons:** Lucide React
- **Fonts:** Fraunces (serif), Inter (sans-serif)

### Project Structure

```
rhythm-redesign/
├── src/
│   ├── components/
│   │   └── Sidebar.jsx              # Left sidebar navigation
│   ├── pages/
│   │   ├── Dashboard.jsx            # Main hub with daily overview
│   │   ├── HabitsPage.jsx           # Create & track habits
│   │   ├── BlockingPage.jsx         # Site blocking + extension install
│   │   ├── ReadPage.jsx             # Articles & testimonials
│   │   └── AnalyticsPage.jsx        # Streaks & stats
│   ├── context/
│   │   └── store.js                 # Zustand state management
│   ├── App.jsx                      # Main app routing
│   ├── index.css                    # Global styles & animations
│   └── main.jsx                     # Entry point
├── public/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 📄 Page Specifications

### 1. **Dashboard** (`/`)
The peaceful welcome hub showing daily overview.

**Key Components:**
- Calming welcome message: *"Welcome to Rhythm. Step out of the noise, find your flow, and return to your natural pace."*
- Quick stat cards (Best Streak, Habits Done, Blocked, In Rhythm)
- Today's Focus section with habit checklist
- Weekly overview grid

**Design Notes:**
- Soft gradient background (white → emerald-50/30)
- Large serif heading with light font weight
- Stat cards with hover shadow effect
- Breathing room between sections

---

### 2. **Habits Page** (`/habits`)
Intuitive interface for creating and managing daily habits.

**Key Components:**
- "Create New Habit" button with smooth form modal
- Habit cards with:
  - Name & category indicator
  - Streak counter (large, prominent)
  - Progress bar (gradient fill)
  - Complete/Delete actions
- Empty state with encouraging message

**Design Notes:**
- Form modal appears inline with nice fade-in
- Category pills for visual taxonomy
- Gradient progress bars show momentum
- Soft green hover states on cards

---

### 3. **Site Blocking Page** (`/blocking`)
Control center for website blocking with extension integration.

**Key Components:**

**A. Extension Installation CTA (if not installed)**
- Gradient card (emerald 500 → 700)
- Large headline: "Extend Your Protection"
- Description text
- "Install Chrome Extension" button (white, prominent)
- Decorative background elements (opacity circles)

**B. Extension Status (if installed)**
- Connected status badge with pulsing indicator
- **Toggle Switch** to turn blocker ON/OFF
  - Smooth animation between states
  - Clear ON/OFF labels
- Real-time connection status

**C. Quick Shield**
- Toggle to auto-block 30+ known adult sites
- Shows preview of blocked domains (with "+26 more")
- Soft emerald background

**D. Custom Blocks**
- Input field to add custom blocked sites
- List of user-added sites with delete action
- Clean card layout

**Design Notes:**
- Color-coded sections (gradient for CTA, white for status)
- Smooth toggle switches with clear states
- Animations on state changes
- Clear hierarchy of blocking options

---

### 4. **Read Page** (`/read`)
Peaceful space for stories and mindful articles.

**Key Components:**
- Article cards with:
  - Type badge (Article vs Story)
  - Title, excerpt, author
  - Read time indicator
  - Hover shadow effect
- Article detail view:
  - Full article text
  - Key insight callout (emerald-50 bg)
  - Share prompt at bottom
- **Testimonials section**
  - 4-card grid of user testimonials
  - Emoji avatar + name/role + quote
  - Hover effects

**Design Notes:**
- Cards have soft borders and shadows
- Testimonial cards use color backgrounds (not white)
- Article detail has serif font for heading
- Callouts have subtle borders and colored backgrounds

---

### 5. **Analytics Page** (`/analytics`)
Visual celebration of progress and streaks.

**Key Components:**
- Key metrics row:
  - Current Streak (days)
  - This Week (habits completed)
  - Sites Blocked (attempts)
  - Active Habits (count)
- **Weekly Activity Chart** (bar chart via Recharts)
- **30-Day Trend** (line chart)
- Habit Streaks section:
  - Individual streak cards with progress bars
  - Percentage to 30-day goal
  - Color-coded backgrounds
- Summary cards:
  - Habits Completed
  - Blocks Prevented
  - Consistency (%)

**Design Notes:**
- Charts use emerald color scheme
- Animated bars/lines on load
- Gradient progress bars in streak cards
- Responsive grid layout

---

## 🧭 Navigation & Sidebar

### Sidebar Features
- **Logo section** with Leaf icon in gradient badge
- **5 main nav items:**
  - Dashboard (Home icon)
  - Habits (Zap icon)
  - Blocking (Shield icon)
  - Read (BookOpen icon)
  - Analytics (BarChart3 icon)
- **Active state styling** (emerald-50 bg, bold text)
- **Settings button** at bottom
- **Extension status badge** (pulsing indicator)

### Responsive Behavior
- **Desktop:** Fixed left sidebar (280px width)
- **Mobile:** Collapsible hamburger menu (overlay sidebar)
- Smooth transitions on state changes

---

## 🎯 Key Design Patterns

### Color Usage
```
Primary Actions:     emerald-600 (hover: emerald-700)
Backgrounds:         white + emerald-50/30 gradient
Borders:            emerald-100 or emerald-200
Text:               sage-700 (body), sage-900 (headers)
Accents:            emerald-400, emerald-500
Success:            emerald-500 with emerald-50 bg
```

### Shadow Hierarchy
```
soft:    0 4px 6px -1px rgba(0,0,0,0.05)
medium:  0 10px 15px -3px rgba(0,0,0,0.1)
lg:      0 20px 25px -5px rgba(0,0,0,0.1)
```

### Border Radius
```
Default buttons:     rounded-xl (1rem)
Cards:              rounded-2xl (1.5rem)
Small elements:     rounded-lg (0.5rem)
```

### Typography
```
Headings:           Fraunces (serif), bold/700, light weight
Body:               Inter (sans-serif), 400-500
Small text:         Inter, 300 weight, sage-600 color
```

### Animations
```
Page transitions:   fadeIn (0.3s)
Modal opens:        slideIn (0.3s)
Hover effects:      shadow + color change (0.2s)
Toggle switches:    smooth transition (0.3s)
Status indicators:  pulse-soft (2s infinite)
```

---

## 🔌 Extension Integration

### Extension Detection
The app listens for a `message` event from the extension:
```javascript
window.addEventListener('message', (event) => {
  if (event.data.type === 'RHYTHM_EXTENSION_DETECTED') {
    // Extension is installed
    store.setExtensionInstalled(true);
  }
});
```

### State Sync
- **Zustand store** manages extension state
- `isExtensionInstalled` boolean
- `isBlockerActive` toggle state
- Blocked sites list synced with extension

---

## 🚀 Getting Started

### Installation
```bash
cd rhythm-redesign
npm install
```

### Development
```bash
npm run dev
# Opens at http://localhost:3000
```

### Build
```bash
npm run build
# Output in dist/
```

---

## 🎨 Design Tokens

### Spacing
All spacing uses Tailwind's default scale:
```
p-4  = 1rem
p-6  = 1.5rem
p-8  = 2rem
p-12 = 3rem
```

### Sidebar Width
```
Desktop: w-sidebar (280px)
Mobile:  fullscreen with overlay
```

### Font Sizes
- Headings (h1): 2.25rem - 3rem
- Subheadings (h2-h3): 1.125rem - 1.5rem
- Body: 1rem (16px)
- Small: 0.875rem (14px)
- Tiny: 0.75rem (12px)

---

## 💡 Design Principles

1. **Minimalism:** Only what's necessary. Whitespace is not empty space.
2. **Nature-inspired:** Emerald greens, organic shapes, soft shadows (no hard lines).
3. **Calm:** Soft colors, smooth transitions, breathing room.
4. **Intentional:** Every visual choice serves purpose.
5. **Accessible:** High contrast text, clear interactive states, intuitive layout.
6. **Responsive:** Works beautifully on all devices.
7. **Premium:** Polished details, custom components, careful typography.

---

## 🔐 No Traditional Authentication

This app uses **no login page**. Instead:
- Seamless onboarding on first visit
- All data stored locally (via Zustand + localStorage)
- Chrome extension handles user identity
- Future: Could connect to account via extension

---

## 📱 Mobile Experience

- Hamburger menu on small screens
- Touch-friendly button sizes (minimum 44px)
- Responsive grid layouts
- Sidebar transforms to overlay
- Cards stack vertically on mobile

---

## 🎭 Component Showcase

Every component follows these patterns:

### Button
```jsx
<button className="px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
  Action
</button>
```

### Card
```jsx
<div className="bg-white rounded-2xl p-8 shadow-soft border border-emerald-100 hover:shadow-medium transition-all">
  Content
</div>
```

### Toggle Switch
```jsx
<button className="relative w-14 h-8 rounded-full transition-colors bg-emerald-500">
  <div className="absolute top-1 right-1 w-6 h-6 rounded-full bg-white shadow-lg" />
</button>
```

---

## 🌱 Future Enhancements

- [ ] Real-time sync between app and extension
- [ ] User accounts & cloud sync
- [ ] Custom themes beyond emerald
- [ ] Social challenges & friends
- [ ] Advanced analytics (heatmaps, patterns)
- [ ] AI-powered habit suggestions
- [ ] Integrations (Calendar, Health apps)
- [ ] Dark mode (careful not to break aesthetic)

---

## 📞 Support

For questions about design or architecture:
- Component usage is self-documenting via props
- Zustand store provides predictable state
- Tailwind config centralizes design tokens
- All pages follow consistent patterns

---

**Built with care for your digital wellness.** 🌿

*Rhythm: Sync with nature. Find your flow. Return to your natural pace.*
