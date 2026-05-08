// ============================================
// RHYTHM CHROME EXTENSION - BACKGROUND WORKER
// Silent blocking - no popup interface
// ============================================

const API_BASE = 'http://localhost:5000/api';

// Get device ID from website
let deviceId = null;
let extensionEnabled = true;

// Initialize extension
chrome.runtime.onInstalled.addListener(() => {
    console.log('Rhythm extension installed');
});

// ============================================
// WEB NAVIGATION INTERCEPTION
// ============================================

chrome.webNavigation.onBeforeNavigate.addListener(
    async (details) => {
        if (details.frameId !== 0 || !extensionEnabled) return;
        if (details.url.includes('localhost:5000')) return;

        try {
            const url = new URL(details.url);
            const hostname = url.hostname.replace('www.', '').toLowerCase();

            // Check if site is blocked
            const result = await checkIfSiteBlocked(hostname);
            
            if (result.blocked) {
                // Redirect to website's blocked page
                const redirectUrl = `http://localhost:5000?blocked=true&site=${encodeURIComponent(result.site)}&category=${encodeURIComponent(result.category)}`;
                chrome.tabs.update(details.tabId, { url: redirectUrl });
            }
        } catch (error) {
            console.error('Error checking blocked site:', error);
        }
    },
    { url: [{ urlPrefix: "http" }, { urlPrefix: "https" }] }
);

// ============================================
// BLOCKING CHECK
// ============================================

async function checkIfSiteBlocked(hostname) {
    // Try to get deviceId from website
    if (!deviceId) {
        deviceId = await getDeviceIdFromWebsite();
    }

    if (!deviceId) {
        return { blocked: false };
    }

    try {
        const response = await fetch(
            `${API_BASE}/check-blocked/${encodeURIComponent(deviceId)}/${encodeURIComponent(hostname)}`
        );

        if (response.ok) {
            return await response.json();
        }
    } catch (error) {
        console.error('Error checking blocked site:', error);
    }

    return { blocked: false };
}

async function getDeviceIdFromWebsite() {
    return new Promise((resolve) => {
        chrome.tabs.query({}, (tabs) => {
            // Try to get device ID from any open Rhythm tab
            const rhythmTab = tabs.find(tab => tab.url.includes('localhost:5000'));
            if (rhythmTab) {
                chrome.tabs.executeScript(rhythmTab.id, {
                    code: 'localStorage.getItem("rhythm_device_id")'
                }, (results) => {
                    resolve(results ? results[0] : null);
                });
            } else {
                resolve(null);
            }
        });
    });
}

// ============================================
// MESSAGE HANDLING
// ============================================

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'setDeviceId') {
        deviceId = message.deviceId;
        sendResponse({ success: true });
    }

    if (message.action === 'toggleExtension') {
        extensionEnabled = message.enabled;
        sendResponse({ success: true, enabled: extensionEnabled });
    }

    if (message.action === 'isEnabled') {
        sendResponse({ enabled: extensionEnabled });
    }
});

// ============================================
// PERIODIC CHECK
// ============================================

chrome.alarms.create('refreshDeviceId', { periodInMinutes: 5 });

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === 'refreshDeviceId') {
        deviceId = null; // Reset to fetch fresh
    }
});

console.log('Rhythm extension background worker loaded');
