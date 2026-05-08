# ♫ RHYTHM - Master Your Digital Life

**A simple, beautiful habit tracker with smart site blocking**

---

## 🎯 What is Rhythm?

Rhythm is a web-based habit tracking platform with automatic site blocking. No login required - just start using it immediately.

**Key Features:**
- 🎯 **Habit Tracking** - Create and monitor your daily habits
- 🚫 **Smart Site Blocking** - Block distracting sites automatically
- 📖 **Recovery Stories** - Read inspiring stories from real people
- 📊 **Analytics** - Track your streaks and progress
- 🔧 **Chrome Extension** - Install directly from the app for automatic blocking

---

## 🎨 Design

- **Colors:** Emerald Green & White only
- **No Authentication:** All data stored locally on your device
- **Mobile Responsive:** Works on all devices

---

## 🚀 Quick Start (3 Steps)

### 1. Install Dependencies
```bash
cd rhythm
npm install
```

### 2. Start the Server
```bash
npm start
```

Server runs on: `http://localhost:5000`

### 3. Open in Browser
Visit `http://localhost:5000` and start creating habits!

---

## 📋 Requirements

- **Node.js** v14+ (download from nodejs.org)
- **Google Chrome** (for extension)
- ~300MB disk space
- 1GB RAM

---

## 📁 Project Structure

```
rhythm/
├── server.js                 # Express backend
├── package.json              # Dependencies
├── .env.example              # Configuration
│
├── public/                   # Website files
│   ├── index.html            # All pages
│   ├── css/
│   │   └── styles.css        # Emerald & white styling
│   └── js/
│       ├── config.js         # Configuration
│       ├── storage.js        # localStorage management
│       ├── api.js            # API communication
│       └── app.js            # Main logic
│
└── extension/                # Chrome extension
    ├── manifest.json         # Extension config
    └── background.js         # Silent blocking
```

---

## 🎯 Features

### Pages

1. **Welcome Page**
   - Beautiful landing page
   - "Welcome to Rhythm: Master Your Digital Life"
   - Call-to-action button

2. **Dashboard**
   - Quick stats (active habits, completions, blocked sites)
   - Quick action buttons

3. **Habits Page**
   - Create new habits
   - Track daily completions
   - Monitor streaks
   - Delete habits

4. **Site Blocking Page**
   - View 30+ default blocked adult sites
   - Add custom sites to block
   - **Install Chrome Extension button**
   - Shows extension status

5. **Read Page**
   - Recovery stories from real people
   - Inspiring testimonials
   - Motivational content

6. **Analytics Page**
   - Habit streaks
   - Completion statistics
   - Progress tracking

7. **Blocked Page**
   - Shown when user tries to access blocked site
   - Motivational message
   - Links to recovery stories

### Chrome Extension

- **No Popup Interface** - Just a toolbar icon
- **Silent Blocking** - Works in the background
- **Automatic Redirection** - Blocks configured sites and shows block page
- **On/Off Toggle** - Can be disabled from the website

---

## 💾 Data Storage

**No Authentication:**
- All data stored in browser's localStorage
- Each device has a unique ID
- All habits and blocked sites are device-specific
- No cloud sync (completely private and offline)

**Database:**
- SQLite for default sites and testimonials
- localStorage for user's habits and blocked sites

---

## 🔧 API Endpoints

### Blocked Sites
- `GET /api/default-blocked-sites` - Get 30+ default adult sites
- `GET /api/blocked-sites/:deviceId` - Get user's custom blocked sites
- `POST /api/blocked-sites` - Add a site to block
- `GET /api/check-blocked/:deviceId/:hostname` - Check if site is blocked
- `POST /api/blocked-attempts` - Record blocked attempts

### Habits
- `GET /api/habits/:deviceId` - Get user's habits
- `POST /api/habits` - Create new habit
- `POST /api/habits/:habitId/complete` - Mark habit complete
- `GET /api/completions/:habitId` - Get completions for a habit
- `DELETE /api/habits/:habitId` - Delete a habit

### Analytics
- `GET /api/analytics/:deviceId` - Get user statistics

### Testimonials
- `GET /api/testimonials` - Get all recovery stories

---

## 🛠️ Installation

### Manual Installation

1. **Extract files**
   - Download and extract the rhythm folder

2. **Install dependencies**
   ```bash
   cd rhythm
   npm install
   ```

3. **Start server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:5000
   ```

5. **Load Chrome Extension**
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `extension` folder
   - Icon will appear in toolbar

---

## 🎮 Usage

### Creating Habits

1. Click "Dashboard"
2. Click "+ Create Habit"
3. Enter habit name, category, and daily goal
4. Click "Create Habit"
5. Track by clicking "✓ Complete" daily

### Blocking Sites

1. Click "Blocking" tab
2. Click "+ Add Site"
3. Enter website URL
4. Select category
5. Click "Block Site"

### Installing Extension

1. Click "Blocking" tab
2. Click "Install Extension"
3. Complete the installation
4. Extension icon appears in toolbar
5. Sites are automatically blocked

### Viewing Progress

1. Click "Analytics"
2. See your habit streaks
3. Track completions and progress

---

## ⚙️ Configuration

Edit `.env` file:

```env
PORT=5000
NODE_ENV=development
```

---

## 🚫 Default Blocked Sites

The system comes with 30+ default adult sites blocked:

- pornhub.com
- xvideos.com
- xnxx.com
- redtube.com
- youporn.com
- xhamster.com
- ...and 24 more

Users can add more sites manually.

---

## 📈 Analytics

Track:
- **Habit Streaks** - Consecutive days completed
- **Completions** - Total number of times completed
- **Blocked Attempts** - Times you tried to access blocked sites
- **Active Habits** - Number of active habits
- **Completion Rate** - Average completions per habit

---

## 🔐 Privacy & Security

✅ **No Login Required**
✅ **All Data Local** - Stored on your device only
✅ **No Cloud Sync** - Everything stays private
✅ **No Tracking** - No analytics sent anywhere
✅ **Offline Ready** - Works without internet

---

## 🐛 Troubleshooting

### "npm not found"
Install Node.js from nodejs.org

### "Cannot connect to localhost:5000"
Make sure server is running: `npm start`

### "Extension not blocking"
- Make sure server is running
- Check that extension is installed
- Refresh the page
- Check site is in blocked list

### "Habits not saving"
- Clear browser cache
- Check localStorage isn't full
- Try a different browser

---

## 📱 Mobile Experience

- Fully responsive design
- Works on tablets and phones
- Touch-friendly buttons
- Mobile-optimized interface

---

## 🎨 Colors

**Emerald Green:** `#2ecc71`
**Dark Emerald:** `#27ae60`
**Light Emerald:** `#52d96d`
**White:** `#ffffff`

---

## 📝 Default Testimonials

Included recovery stories from:
- People overcoming porn addiction
- People recovering from gambling
- Real impact stories

---

## 🚀 Next Steps

1. **Install Node.js** - https://nodejs.org/
2. **Extract files** - Unzip the rhythm folder
3. **Run npm install** - Install dependencies
4. **Run npm start** - Start the server
5. **Open localhost:5000** - Start using Rhythm!
6. **Load extension** - Add blocking to your browser

---

## 📄 License

MIT

---

## 🌿 Tagline

**"Welcome to Rhythm: Master Your Digital Life"**

Start your journey to better digital habits today.

---

Built with 💚 for digital wellness.
