// ============================================
// RHYTHM - LOCAL STORAGE MANAGEMENT
// No authentication - all data in localStorage
// ============================================

class RhythmStorage {
    constructor(deviceId) {
        this.deviceId = deviceId;
        this.prefix = `rhythm_${deviceId}_`;
    }

    // Habits
    getHabits() {
        const habits = localStorage.getItem(this.prefix + 'habits');
        return habits ? JSON.parse(habits) : [];
    }

    saveHabits(habits) {
        localStorage.setItem(this.prefix + 'habits', JSON.stringify(habits));
    }

    // Completions
    getCompletions(habitId) {
        const completions = localStorage.getItem(this.prefix + `completions_${habitId}`);
        return completions ? JSON.parse(completions) : [];
    }

    saveCompletions(habitId, completions) {
        localStorage.setItem(this.prefix + `completions_${habitId}`, JSON.stringify(completions));
    }

    // Blocked sites
    getBlockedSites() {
        const sites = localStorage.getItem(this.prefix + 'blocked_sites');
        return sites ? JSON.parse(sites) : [];
    }

    saveBlockedSites(sites) {
        localStorage.setItem(this.prefix + 'blocked_sites', JSON.stringify(sites));
    }

    // Extension installed
    isExtensionInstalled() {
        return localStorage.getItem(this.prefix + 'extension_installed') === 'true';
    }

    setExtensionInstalled(installed) {
        localStorage.setItem(this.prefix + 'extension_installed', installed ? 'true' : 'false');
    }

    // Extension enabled/disabled
    isExtensionEnabled() {
        return localStorage.getItem(this.prefix + 'extension_enabled') !== 'false';
    }

    setExtensionEnabled(enabled) {
        localStorage.setItem(this.prefix + 'extension_enabled', enabled ? 'true' : 'false');
    }

    // Clear all data
    clearAll() {
        const keys = Object.keys(localStorage);
        keys.forEach(key => {
            if (key.startsWith(this.prefix)) {
                localStorage.removeItem(key);
            }
        });
    }
}

const storage = new RhythmStorage(DEVICE_ID);
