// UI.js - Navigation and UI handling

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', function() {
    loadSettings();
    initializePage();
});

function loadSettings() {
    // Load dark mode
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.setAttribute('data-theme', 'dark');
        const toggle = document.getElementById('darkModeToggle');
        if (toggle) toggle.checked = true;
    }

    // Load font size
    const fontSize = localStorage.getItem('fontSize') || 'medium';
    applyFontSize(fontSize);
    const fontSizeSelect = document.getElementById('fontSizeSelect');
    if (fontSizeSelect) fontSizeSelect.value = fontSize;

    // Load language
    const language = localStorage.getItem('language') || 'en';
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) languageSelect.value = language;
}

function initializePage() {
    // Initialize page-specific functionality
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'hospitals.html' || currentPage === 'hospitals') {
        loadHospitals();
    } else if (currentPage === 'schemes.html' || currentPage === 'schemes') {
        loadSchemes();
    } else if (currentPage === 'records.html' || currentPage === 'records') {
        loadHealthRecords();
    }
}

function toggleDarkMode(enabled) {
    if (enabled) {
        document.body.setAttribute('data-theme', 'dark');
        localStorage.setItem('darkMode', 'true');
    } else {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('darkMode', 'false');
    }
}

function changeFontSize(size) {
    localStorage.setItem('fontSize', size);
    applyFontSize(size);
}

function applyFontSize(size) {
    const root = document.documentElement;
    switch(size) {
        case 'small':
            root.style.fontSize = '14px';
            break;
        case 'medium':
            root.style.fontSize = '16px';
            break;
        case 'large':
            root.style.fontSize = '18px';
            break;
    }
}

function changeLanguage(lang) {
    localStorage.setItem('language', lang);
    // In a real app, this would trigger language translation
    alert(`Language changed to ${lang === 'en' ? 'English' : lang === 'te' ? 'Telugu' : 'Hindi'}`);
}

// Show/hide sections
function showSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.remove('hidden');
    }
}

function hideSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('hidden');
    }
}

