// ============================================
// RHYTHM - EXPRESS BACKEND SERVER
// No authentication - localStorage based
// ============================================

const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3002;

// ============================================
// MIDDLEWARE
// ============================================

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ============================================
// DATABASE SETUP
// ============================================

const db = new sqlite3.Database('./rhythm.db', (err) => {
    if (err) console.error(err.message);
    else console.log('Connected to SQLite database');
});

// Create tables
db.serialize(() => {
    // Default blocked sites table
    db.run(`
        CREATE TABLE IF NOT EXISTS defaultBlockedSites (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            url TEXT UNIQUE NOT NULL,
            category TEXT NOT NULL
        )
    `);

    // User habits (stored by device ID, no auth)
    db.run(`
        CREATE TABLE IF NOT EXISTS habits (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            deviceId TEXT NOT NULL,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            goal INTEGER DEFAULT 1,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            status TEXT DEFAULT 'active'
        )
    `);

    // Habit completions
    db.run(`
        CREATE TABLE IF NOT EXISTS completions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            habitId INTEGER NOT NULL,
            completedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (habitId) REFERENCES habits(id)
        )
    `);

    // User blocked sites (manual additions)
    db.run(`
        CREATE TABLE IF NOT EXISTS userBlockedSites (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            deviceId TEXT NOT NULL,
            url TEXT NOT NULL,
            category TEXT NOT NULL,
            blockedAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Site visit attempts
    db.run(`
        CREATE TABLE IF NOT EXISTS blockedAttempts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            deviceId TEXT NOT NULL,
            url TEXT NOT NULL,
            attemptedAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Testimonials
    db.run(`
        CREATE TABLE IF NOT EXISTS testimonials (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            author TEXT NOT NULL,
            story TEXT NOT NULL,
            impact TEXT,
            category TEXT NOT NULL,
            source TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    console.log('Database tables created/verified');
});

// ============================================
// DEFAULT BLOCKED SITES - PORN SITES
// ============================================

const pornSites = [
    'pornhub.com', 'xvideos.com', 'xnxx.com', 'redtube.com', 'youporn.com',
    'tube8.com', 'xhamster.com', 'spankwire.com', 'porntube.com', 'drtuber.com',
    'extremetube.com', 'hardsextube.com', 'hotmovs.com', 'tnaflix.com', 'eporner.com',
    'beeg.com', 'xbabe.com', 'pinkrod.com', 'thumbzilla.com', 'motherless.com',
    'adultfreak.com', 'freeporn.com', 'xxxbunker.com', 'porn.com', 'sex.com',
    'porn2.com', 'freepornvideos.com', 'pornos.com', 'porns.xxx', 'xxxvideos.com'
];

// Seed default blocked sites
db.all('SELECT COUNT(*) as count FROM defaultBlockedSites', [], (err, result) => {
    if (err || result[0].count === 0) {
        pornSites.forEach(site => {
            db.run(
                'INSERT OR IGNORE INTO defaultBlockedSites (url, category) VALUES (?, ?)',
                [site, 'adult']
            );
        });
        console.log('Seeded default blocked sites');
    }
});

// ============================================
// API ROUTES
// ============================================

// Get default blocked sites
app.get('/api/default-blocked-sites', (req, res) => {
    db.all('SELECT * FROM defaultBlockedSites', [], (err, sites) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(sites);
    });
});

// Get user blocked sites
app.get('/api/blocked-sites/:deviceId', (req, res) => {
    const { deviceId } = req.params;
    db.all(
        'SELECT * FROM userBlockedSites WHERE deviceId = ? ORDER BY blockedAt DESC',
        [deviceId],
        (err, sites) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(sites);
        }
    );
});

// Add user blocked site
app.post('/api/blocked-sites', (req, res) => {
    const { deviceId, url, category } = req.body;
    db.run(
        'INSERT INTO userBlockedSites (deviceId, url, category) VALUES (?, ?, ?)',
        [deviceId, url, category],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID, url, category });
        }
    );
});

// Check if site is blocked
app.get('/api/check-blocked/:deviceId/:hostname', (req, res) => {
    const { deviceId, hostname } = req.params;
    const cleanHostname = hostname.replace('www.', '').toLowerCase();

    // Check default blocked sites
    db.get(
        'SELECT * FROM defaultBlockedSites WHERE url LIKE ?',
        [`%${cleanHostname}%`],
        (err, defaultSite) => {
            if (defaultSite) {
                return res.json({ blocked: true, site: cleanHostname, category: 'adult' });
            }

            // Check user blocked sites
            db.get(
                'SELECT * FROM userBlockedSites WHERE deviceId = ? AND url LIKE ?',
                [deviceId, `%${cleanHostname}%`],
                (err, userSite) => {
                    if (userSite) {
                        return res.json({ blocked: true, site: cleanHostname, category: userSite.category });
                    }
                    res.json({ blocked: false });
                }
            );
        }
    );
});

// Record blocked attempt
app.post('/api/blocked-attempts', (req, res) => {
    const { deviceId, url } = req.body;
    db.run(
        'INSERT INTO blockedAttempts (deviceId, url) VALUES (?, ?)',
        [deviceId, url],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true });
        }
    );
});

// ============================================
// HABITS ROUTES
// ============================================

app.get('/api/habits/:deviceId', (req, res) => {
    const { deviceId } = req.params;
    db.all(
        'SELECT * FROM habits WHERE deviceId = ? AND status = "active" ORDER BY createdAt DESC',
        [deviceId],
        (err, habits) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(habits);
        }
    );
});

app.post('/api/habits', (req, res) => {
    const { deviceId, name, category, goal } = req.body;
    db.run(
        'INSERT INTO habits (deviceId, name, category, goal) VALUES (?, ?, ?, ?)',
        [deviceId, name, category, goal],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID, name, category, goal });
        }
    );
});

app.post('/api/habits/:habitId/complete', (req, res) => {
    const { habitId } = req.params;
    db.run(
        'INSERT INTO completions (habitId) VALUES (?)',
        [habitId],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true, completionId: this.lastID });
        }
    );
});

app.get('/api/completions/:habitId', (req, res) => {
    const { habitId } = req.params;
    db.all(
        'SELECT * FROM completions WHERE habitId = ? ORDER BY completedAt DESC',
        [habitId],
        (err, completions) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(completions);
        }
    );
});

app.delete('/api/habits/:habitId', (req, res) => {
    const { habitId } = req.params;
    db.run(
        'UPDATE habits SET status = "deleted" WHERE id = ?',
        [habitId],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true });
        }
    );
});

// ============================================
// ANALYTICS
// ============================================

app.get('/api/analytics/:deviceId', (req, res) => {
    const { deviceId } = req.params;

    db.get(
        `SELECT 
            COUNT(DISTINCT h.id) as totalHabits,
            COUNT(c.id) as totalCompletions,
            (SELECT COUNT(*) FROM userBlockedSites WHERE deviceId = ?) as userBlockedCount,
            (SELECT COUNT(*) FROM defaultBlockedSites) as defaultBlockedCount,
            (SELECT COUNT(*) FROM blockedAttempts WHERE deviceId = ?) as blockedAttempts
         FROM habits h
         LEFT JOIN completions c ON h.id = c.habitId
         WHERE h.deviceId = ?`,
        [deviceId, deviceId, deviceId],
        (err, analytics) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(analytics);
        }
    );
});

// ============================================
// TESTIMONIALS
// ============================================

app.get('/api/testimonials', (req, res) => {
    db.all(
        'SELECT * FROM testimonials ORDER BY createdAt DESC',
        [],
        (err, testimonials) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(testimonials);
        }
    );
});

// Seed testimonials
const seedTestimonials = () => {
    const testimonials = [
        {
            author: 'James M.',
            story: 'I struggled for years, tried everything. Found Rhythm and finally took control. 6 months clean now.',
            impact: 'Regained confidence and self-respect',
            category: 'porn',
            source: 'covenanteyes.com'
        },
        {
            author: 'Sarah K.',
            story: 'Never thought I could break free. With Rhythm blocking my triggers, I finally did it.',
            impact: 'Saved my marriage',
            category: 'porn',
            source: 'fightthenewdrug.org'
        },
        {
            author: 'David R.',
            story: '10 years of addiction ended. The tools matter, but so does wanting change. Both happened for me.',
            impact: 'Found real purpose',
            category: 'porn',
            source: 'yourbrainrebalanced.com'
        },
        {
            author: 'Michael T.',
            story: 'Lost $50k to gambling before I stopped. Rhythm helped me stay accountable and rebuild.',
            impact: 'Financial recovery and peace',
            category: 'gambling',
            source: 'gamblershelp.com.au'
        },
        {
            author: 'Lisa J.',
            story: 'My brother helped me install Rhythm. Having that friction made all the difference.',
            impact: 'Healthy family relationships restored',
            category: 'porn',
            source: 'generic'
        }
    ];

    testimonials.forEach(t => {
        db.run(
            'INSERT OR IGNORE INTO testimonials (author, story, impact, category, source) VALUES (?, ?, ?, ?, ?)',
            [t.author, t.story, t.impact, t.category, t.source]
        );
    });
};

db.all('SELECT COUNT(*) as count FROM testimonials', [], (err, result) => {
    if (err || result[0].count === 0) {
        seedTestimonials();
        console.log('Seeded testimonials');
    }
});

// ============================================
// ERROR HANDLING
// ============================================

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
    console.log(`Rhythm server running on http://localhost:${PORT}`);
});

process.on('exit', () => {
    db.close();
});

module.exports = app;
