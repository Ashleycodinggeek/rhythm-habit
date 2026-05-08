// ============================================
// RHYTHM - MAIN APP LOGIC
// ============================================

// ============================================
// PAGE MANAGEMENT
// ============================================

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');

    // Update nav links
    document.querySelectorAll('[data-page]').forEach(link => {
        link.classList.remove('active');
    });
    const activeLink = document.querySelector(`[data-page="${pageId.replace('Page', '')}"]`);
    if (activeLink) activeLink.classList.add('active');

    // Load page-specific data
    if (pageId === 'dashboardPage') {
        loadDashboard();
    } else if (pageId === 'habitsPage') {
        loadHabits();
    } else if (pageId === 'blockingPage') {
        loadBlockingPage();
    } else if (pageId === 'readPage') {
        loadTestimonials();
    } else if (pageId === 'analyticsPage') {
        loadAnalytics();
    }
}

function startRhythm() {
    showPage('dashboardPage');
    loadDashboard();
}

// ============================================
// DASHBOARD
// ============================================

async function loadDashboard() {
    const analytics = await getAnalytics();
    if (analytics) {
        document.getElementById('activeHabits').textContent = analytics.totalHabits || 0;
        document.getElementById('completions').textContent = analytics.totalCompletions || 0;
        document.getElementById('blockedCount').textContent = (analytics.userBlockedCount || 0) + (analytics.defaultBlockedCount || 0);
        document.getElementById('blockedAttempts').textContent = analytics.blockedAttempts || 0;
    }
}

// ============================================
// HABITS
// ============================================

async function loadHabits() {
    const habits = await getHabits();
    const habitsList = document.getElementById('habitsList');

    if (habits.length === 0) {
        habitsList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🎯</div>
                <p>No habits yet. Create your first one!</p>
            </div>
        `;
        return;
    }

    habitsList.innerHTML = await Promise.all(habits.map(async (habit) => {
        const completions = await getCompletions(habit.id);
        const todayCompletions = completions.filter(c => {
            const date = new Date(c.completedAt);
            const today = new Date();
            return date.toDateString() === today.toDateString();
        }).length;

        const totalStreak = calculateStreak(completions);

        return `
            <div class="habit-card">
                <div class="habit-title">${habit.name}</div>
                <div class="habit-meta">${habit.category} • Goal: ${habit.goal}x daily</div>
                <div class="habit-meta">📅 Streak: ${totalStreak} days</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${Math.min((todayCompletions / habit.goal) * 100, 100)}%"></div>
                </div>
                <div class="habit-meta">Today: ${todayCompletions}/${habit.goal}</div>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="completeHabitAction(${habit.id})">✓ Complete</button>
                    <button class="btn btn-secondary" onclick="deleteHabitAction(${habit.id})">Delete</button>
                </div>
            </div>
        `;
    })).then(cards => cards.join(''));
}

async function createHabit(e) {
    e.preventDefault();
    const name = document.getElementById('habitName').value;
    const category = document.getElementById('habitCategory').value;
    const goal = parseInt(document.getElementById('habitGoal').value);

    const result = await createHabit(name, category, goal);
    if (result) {
        closeModal('habitModal');
        document.getElementById('habitForm').reset();
        loadHabits();
        loadDashboard();
    }
}

async function completeHabitAction(habitId) {
    await completeHabit(habitId);
    loadHabits();
    loadDashboard();
}

async function deleteHabitAction(habitId) {
    if (confirm('Delete this habit?')) {
        await deleteHabit(habitId);
        loadHabits();
        loadDashboard();
    }
}

function calculateStreak(completions) {
    if (completions.length === 0) return 0;

    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    for (let i = 0; i < 365; i++) {
        const dateStr = currentDate.toDateString();
        const hasCompletion = completions.some(c => {
            const date = new Date(c.completedAt);
            return date.toDateString() === dateStr;
        });

        if (hasCompletion) {
            streak++;
            currentDate.setDate(currentDate.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
}

// ============================================
// SITE BLOCKING
// ============================================

async function loadBlockingPage() {
    // Load default blocked sites
    const defaultSites = await getDefaultBlockedSites();
    const defaultList = document.getElementById('defaultSitesList');
    defaultList.innerHTML = defaultSites.map(site => `
        <div class="site-card">
            <div class="site-url">${site.url}</div>
            <div class="site-meta">${site.category}</div>
        </div>
    `).join('');

    // Load custom blocked sites
    const customSites = await getUserBlockedSites();
    const customList = document.getElementById('customSitesList');
    if (customSites.length === 0) {
        customList.innerHTML = '<p class="empty-state"><div class="empty-state-icon">📋</div>No custom sites added yet</p>';
    } else {
        customList.innerHTML = customSites.map(site => `
            <div class="site-card">
                <div class="site-url">${site.url}</div>
                <div class="site-meta">${site.category}</div>
            </div>
        `).join('');
    }

    // Check extension status
    const isInstalled = storage.isExtensionInstalled();
    const installBtn = document.querySelector('.blocking-section button');
    if (isInstalled) {
        installBtn.textContent = '✓ Extension Installed';
        installBtn.disabled = true;
    }
}

async function addBlockedSite(e) {
    e.preventDefault();
    const url = document.getElementById('blockUrl').value;
    const category = document.getElementById('blockCategory').value;

    const result = await addBlockedSite(url, category);
    if (result) {
        closeModal('blockModal');
        document.getElementById('blockForm').reset();
        loadBlockingPage();
    }
}

function installExtension() {
    // In a real scenario, this would trigger Chrome extension installation
    // For now, we'll mark it as installed locally
    storage.setExtensionInstalled(true);
    alert('Extension installation initiated. Please complete the installation in your browser.');
    loadBlockingPage();
}

// ============================================
// TESTIMONIALS / READ PAGE
// ============================================

async function loadTestimonials() {
    const testimonials = await getTestimonials();
    const list = document.getElementById('testimonialsList');

    if (testimonials.length === 0) {
        list.innerHTML = '<p class="empty-state"><div class="empty-state-icon">📖</div>No stories yet</p>';
        return;
    }

    list.innerHTML = testimonials.map(t => `
        <div class="testimonial-card">
            <div class="testimonial-author">— ${t.author}</div>
            <div class="testimonial-story">"${t.story}"</div>
            <div class="testimonial-impact"><strong>Impact:</strong> ${t.impact}</div>
            <div class="testimonial-category">Recovery Type: ${t.category === 'porn' ? 'Porn Addiction' : 'Gambling Addiction'}</div>
        </div>
    `).join('');
}

// ============================================
// ANALYTICS / STREAKS
// ============================================

async function loadAnalytics() {
    const habits = await getHabits();
    const analyticsList = document.getElementById('streaksList');

    if (habits.length === 0) {
        analyticsList.innerHTML = '<p class="empty-state"><div class="empty-state-icon">📊</div>Create habits to see analytics</p>';
        return;
    }

    let html = '';
    for (const habit of habits) {
        const completions = await getCompletions(habit.id);
        const streak = calculateStreak(completions);
        const totalCompleted = completions.length;

        html += `
            <div class="streak-item">
                <div class="streak-habit">${habit.name}</div>
                <div class="streak-days">${streak}</div>
                <div class="streak-label">Day Streak | ${totalCompleted} Total Completions</div>
            </div>
        `;
    }

    analyticsList.innerHTML = html || '<p class="empty-state">No completions yet</p>';

    // Load completion stats
    const analytics = await getAnalytics();
    if (analytics) {
        const statsDiv = document.getElementById('completionStats');
        const avgCompletions = habits.length > 0 ? (analytics.totalCompletions / habits.length).toFixed(1) : 0;
        statsDiv.innerHTML = `
            <p><strong>Total Completions:</strong> ${analytics.totalCompletions}</p>
            <p><strong>Average per Habit:</strong> ${avgCompletions}</p>
            <p><strong>Active Habits:</strong> ${analytics.totalHabits}</p>
        `;
    }
}

// ============================================
// MODAL MANAGEMENT
// ============================================

function showModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}

// ============================================
// NAVIGATION
// ============================================

function goBack() {
    showPage('dashboardPage');
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Attach form handlers
    const habitForm = document.getElementById('habitForm');
    if (habitForm) habitForm.addEventListener('submit', createHabit);

    const blockForm = document.getElementById('blockForm');
    if (blockForm) blockForm.addEventListener('submit', addBlockedSite);

    // Check for blocked page (when extension redirects)
    const params = new URLSearchParams(window.location.search);
    if (params.has('blocked')) {
        const site = params.get('site');
        const category = params.get('category');
        document.getElementById('blockedSiteName').textContent = `${site} (${category})`;
        recordBlockedAttempt(site);
        showPage('blockedPage');
    }
});
