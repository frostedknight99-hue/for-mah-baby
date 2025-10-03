// App State
let appData = {
    startDate: null,
    openedBottles: [],
    favorites: [],
    totalMessages: 0,
    streak: 0
};

// DOM Elements
const bottlesContainer = document.getElementById('bottlesContainer');
const messageCard = document.getElementById('messageCard');
const messageText = document.getElementById('messageText');
const messageDate = document.getElementById('messageDate');
const closeBtn = document.getElementById('closeBtn');
const shareBtn = document.getElementById('shareBtn');
const streakCount = document.getElementById('streakCount');
const totalMessages = document.getElementById('totalMessages');
const daysActive = document.getElementById('daysActive');
const favoritesCount = document.getElementById('favoritesCount');
const archiveGrid = document.getElementById('archiveGrid');
const confettiContainer = document.getElementById('confettiContainer');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadAppData();
    initializeApp();
    setupEventListeners();
});

// Load app data from localStorage
function loadAppData() {
    const saved = localStorage.getItem('loveAppData');
    if (saved) {
        appData = JSON.parse(saved);
    } else {
        // First time user
        appData.startDate = new Date().toISOString();
        saveAppData();
    }
}

// Save app data to localStorage
function saveAppData() {
    localStorage.setItem('loveAppData', JSON.stringify(appData));
}

// Initialize the app
function initializeApp() {
    const daysSinceStart = getDaysSinceStart();
    const totalBottlesToShow = (daysSinceStart + 1) * 5; // 5 bottles per day
    createBottles(Math.min(totalBottlesToShow, 35)); // Show up to 35 bottles (7 days worth)
    updateStats();
    loadArchive();
}

// Get days since app started
function getDaysSinceStart() {
    const start = new Date(appData.startDate);
    const now = new Date();
    const diff = now - start;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
}

// Create bottle elements
function createBottles(count) {
    bottlesContainer.innerHTML = '';
    const daysSinceStart = getDaysSinceStart();
    
    for (let i = 0; i < count; i++) {
        const bottleIndex = i;
        const currentDay = Math.floor(i / 5); // Which day this bottle belongs to
        const bottleOfDay = (i % 5) + 1; // Which bottle of the day (1-5)
        const isToday = currentDay === daysSinceStart;
        
        const bottle = createBottleElement(bottleIndex, isToday, bottleOfDay, currentDay);
        bottlesContainer.appendChild(bottle);
    }
}

// Create single bottle element
function createBottleElement(bottleIndex, isToday, bottleOfDay, dayNumber) {
    const bottle = document.createElement('div');
    bottle.className = 'bottle';
    
    if (isToday) {
        bottle.classList.add('today');
    }
    
    const isOpened = appData.openedBottles.includes(bottleIndex);
    if (isOpened) {
        bottle.classList.add('opened');
    }
    
    const bottleEmoji = isOpened ? '📭' : '💌';
    const statusText = isToday ? '✨ Today!' : isOpened ? '✓ Opened' : '🔒 Locked';
    
    bottle.innerHTML = `
        <div class="bottle-inner">
            <span class="bottle-emoji">${bottleEmoji}</span>
            <div class="bottle-label">Day ${dayNumber + 1} - #${bottleOfDay}</div>
            <div class="bottle-status">${statusText}</div>
        </div>
    `;
    
    bottle.style.animationDelay = `${bottleIndex * 0.05}s`;
    
    if (!isOpened || isToday) {
        bottle.addEventListener('click', () => openBottle(bottleIndex));
    }
    
    return bottle;
}

// Open a bottle
function openBottle(bottleIndex) {
    const message = getMessageForDay(bottleIndex);
    const dayNumber = Math.floor(bottleIndex / 5);
    const bottleOfDay = (bottleIndex % 5) + 1;
    const date = new Date(appData.startDate);
    date.setDate(date.getDate() + dayNumber);
    
    // Show message
    messageText.textContent = message;
    messageDate.textContent = `${date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    })} - Message ${bottleOfDay} of 5`;
    
    // Mark as opened
    if (!appData.openedBottles.includes(bottleIndex)) {
        appData.openedBottles.push(bottleIndex);
        appData.totalMessages++;
        saveAppData();
    }
    
    // Show card with animation
    messageCard.classList.remove('hidden');
    setTimeout(() => {
        messageCard.classList.add('show');
    }, 10);
    
    // Create overlay
    createOverlay();
    
    // Trigger confetti
    createConfetti();
    
    // Update UI
    initializeApp();
}

// Close message card
function closeMessage() {
    messageCard.classList.remove('show');
    setTimeout(() => {
        messageCard.classList.add('hidden');
    }, 500);
    removeOverlay();
}

// Create overlay
function createOverlay() {
    let overlay = document.querySelector('.overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'overlay';
        overlay.addEventListener('click', closeMessage);
        document.body.appendChild(overlay);
    }
    setTimeout(() => overlay.classList.add('show'), 10);
}

// Remove overlay
function removeOverlay() {
    const overlay = document.querySelector('.overlay');
    if (overlay) {
        overlay.classList.remove('show');
        setTimeout(() => overlay.remove(), 300);
    }
}

// Create confetti animation
function createConfetti() {
    const colors = ['#FFB6C1', '#FFC0CB', '#FF69B4', '#FF1493', '#C71585'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confettiContainer.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}

// Update statistics
function updateStats() {
    const daysSinceStart = getDaysSinceStart() + 1;
    
    streakCount.textContent = appData.openedBottles.length;
    totalMessages.textContent = appData.totalMessages;
    daysActive.textContent = daysSinceStart;
    favoritesCount.textContent = appData.favorites.length;
}

// Load archive
function loadArchive() {
    archiveGrid.innerHTML = '';
    
    if (appData.openedBottles.length === 0) {
        archiveGrid.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">No messages opened yet. Click a bottle to start! 💕</p>';
        return;
    }
    
    // Sort by most recent first
    const sortedBottles = [...appData.openedBottles].sort((a, b) => b - a);
    
    sortedBottles.forEach(bottleIndex => {
        const message = getMessageForDay(bottleIndex);
        const dayNumber = Math.floor(bottleIndex / 5);
        const bottleOfDay = (bottleIndex % 5) + 1;
        const date = new Date(appData.startDate);
        date.setDate(date.getDate() + dayNumber);
        
        const isFavorite = appData.favorites.includes(bottleIndex);
        
        // Truncate message for preview
        const preview = message.length > 150 ? message.substring(0, 150) + '...' : message;
        
        const item = document.createElement('div');
        item.className = 'archive-item';
        item.innerHTML = `
            <div class="archive-item-header">
                <span class="archive-item-date">${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} - #${bottleOfDay}</span>
                <span class="archive-item-favorite" data-day="${bottleIndex}">${isFavorite ? '❤️' : '🤍'}</span>
            </div>
            <div class="archive-item-text">${preview}</div>
        `;
        
        // Click to view full message
        item.addEventListener('click', (e) => {
            if (!e.target.classList.contains('archive-item-favorite')) {
                openBottle(bottleIndex);
            }
        });
        
        // Toggle favorite
        const favoriteBtn = item.querySelector('.archive-item-favorite');
        favoriteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(bottleIndex);
        });
        
        archiveGrid.appendChild(item);
    });
}

// Toggle favorite
function toggleFavorite(dayIndex) {
    const index = appData.favorites.indexOf(dayIndex);
    if (index > -1) {
        appData.favorites.splice(index, 1);
    } else {
        appData.favorites.push(dayIndex);
    }
    saveAppData();
    updateStats();
    loadArchive();
}

// Share message
function shareMessage() {
    const message = messageText.textContent;
    
    if (navigator.share) {
        navigator.share({
            title: 'A Love Message for You',
            text: message + '\n\n— From someone who loves you 💕'
        }).catch(() => {
            copyToClipboard(message);
        });
    } else {
        copyToClipboard(message);
    }
}

// Copy to clipboard
function copyToClipboard(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    
    // Show feedback
    const originalText = shareBtn.textContent;
    shareBtn.textContent = '✓ Copied!';
    setTimeout(() => {
        shareBtn.textContent = originalText;
    }, 2000);
}

// Setup event listeners
function setupEventListeners() {
    closeBtn.addEventListener('click', closeMessage);
    shareBtn.addEventListener('click', shareMessage);
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && messageCard.classList.contains('show')) {
            closeMessage();
        }
    });
}

// Check for new day and update
setInterval(() => {
    const currentDays = getDaysSinceStart();
    const displayedBottles = bottlesContainer.children.length;
    
    if (currentDays + 1 > displayedBottles) {
        initializeApp();
    }
}, 60000); // Check every minute
