// ============================================
// RHYTHM - CONFIGURATION
// ============================================

const API_BASE = 'http://localhost:3002/api';

// Generate unique device ID
function getDeviceId() {
    let deviceId = localStorage.getItem('rhythm_device_id');
    if (!deviceId) {
        deviceId = 'device_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('rhythm_device_id', deviceId);
    }
    return deviceId;
}

const DEVICE_ID = getDeviceId();

// Habit categories
const HABIT_CATEGORIES = [
    { value: 'health', label: 'Health & Fitness' },
    { value: 'productivity', label: 'Productivity' },
    { value: 'learning', label: 'Learning' },
    { value: 'mindfulness', label: 'Mindfulness' },
    { value: 'other', label: 'Other' }
];

// Site blocking categories
const BLOCKING_CATEGORIES = [
    { value: 'social', label: 'Social Media' },
    { value: 'gaming', label: 'Gaming' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'other', label: 'Other' }
];
