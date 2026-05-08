// ============================================
// RHYTHM - API COMMUNICATION
// Handles all backend requests
// ============================================

// ============================================
// DEFAULT BLOCKED SITES
// ============================================

async function getDefaultBlockedSites() {
    try {
        const response = await fetch(`${API_BASE}/default-blocked-sites`);
        return response.ok ? await response.json() : [];
    } catch (error) {
        console.error('Error fetching default blocked sites:', error);
        return [];
    }
}

// ============================================
// USER BLOCKED SITES
// ============================================

async function getUserBlockedSites() {
    try {
        const response = await fetch(`${API_BASE}/blocked-sites/${DEVICE_ID}`);
        return response.ok ? await response.json() : [];
    } catch (error) {
        console.error('Error fetching user blocked sites:', error);
        return [];
    }
}

async function addBlockedSite(url, category) {
    try {
        const response = await fetch(`${API_BASE}/blocked-sites`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ deviceId: DEVICE_ID, url, category })
        });
        return response.ok ? await response.json() : null;
    } catch (error) {
        console.error('Error adding blocked site:', error);
        return null;
    }
}

async function checkIfSiteBlocked(hostname) {
    try {
        const response = await fetch(`${API_BASE}/check-blocked/${DEVICE_ID}/${encodeURIComponent(hostname)}`);
        return response.ok ? await response.json() : { blocked: false };
    } catch (error) {
        console.error('Error checking blocked site:', error);
        return { blocked: false };
    }
}

async function recordBlockedAttempt(url) {
    try {
        await fetch(`${API_BASE}/blocked-attempts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ deviceId: DEVICE_ID, url })
        });
    } catch (error) {
        console.error('Error recording blocked attempt:', error);
    }
}

// ============================================
// HABITS
// ============================================

async function getHabits() {
    try {
        const response = await fetch(`${API_BASE}/habits/${DEVICE_ID}`);
        return response.ok ? await response.json() : [];
    } catch (error) {
        console.error('Error fetching habits:', error);
        return [];
    }
}

async function createHabit(name, category, goal) {
    try {
        const response = await fetch(`${API_BASE}/habits`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ deviceId: DEVICE_ID, name, category, goal })
        });
        return response.ok ? await response.json() : null;
    } catch (error) {
        console.error('Error creating habit:', error);
        return null;
    }
}

async function completeHabit(habitId) {
    try {
        const response = await fetch(`${API_BASE}/habits/${habitId}/complete`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });
        return response.ok ? await response.json() : null;
    } catch (error) {
        console.error('Error completing habit:', error);
        return null;
    }
}

async function getCompletions(habitId) {
    try {
        const response = await fetch(`${API_BASE}/completions/${habitId}`);
        return response.ok ? await response.json() : [];
    } catch (error) {
        console.error('Error fetching completions:', error);
        return [];
    }
}

async function deleteHabit(habitId) {
    try {
        const response = await fetch(`${API_BASE}/habits/${habitId}`, {
            method: 'DELETE'
        });
        return response.ok ? await response.json() : null;
    } catch (error) {
        console.error('Error deleting habit:', error);
        return null;
    }
}

// ============================================
// ANALYTICS
// ============================================

async function getAnalytics() {
    try {
        const response = await fetch(`${API_BASE}/analytics/${DEVICE_ID}`);
        return response.ok ? await response.json() : null;
    } catch (error) {
        console.error('Error fetching analytics:', error);
        return null;
    }
}

// ============================================
// TESTIMONIALS
// ============================================

async function getTestimonials() {
    try {
        const response = await fetch(`${API_BASE}/testimonials`);
        return response.ok ? await response.json() : [];
    } catch (error) {
        console.error('Error fetching testimonials:', error);
        return [];
    }
}
