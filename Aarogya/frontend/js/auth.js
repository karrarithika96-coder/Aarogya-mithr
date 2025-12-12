// Simple client-side authentication (demo only) - stores users in localStorage
document.addEventListener('DOMContentLoaded', function() {
    renderAuthButtons();
    attachAuthFormHandlers();
});

function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    renderAuthButtons();
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

function logout() {
    localStorage.removeItem('currentUser');
    renderAuthButtons();
    const page = window.location.pathname.split('/').pop();
    if (page === 'profile.html' || page === 'dashboard.html') {
        window.location.href = 'login.html';
    }
}

function signup(event) {
    event.preventDefault();
    const name = (document.getElementById('signupName') || {}).value || '';
    const email = (document.getElementById('signupEmail') || {}).value || '';
    const password = (document.getElementById('signupPassword') || {}).value || '';

    if (!email || !password || !name) {
        alert('Please fill all fields');
        return;
    }

    const users = getUsers();
    if (users.find(u => u.email === email)) {
        alert('User already exists with this email. Please login.');
        return;
    }

    const user = { id: Date.now(), name, email, password: btoa(password) };
    users.push(user);
    saveUsers(users);
    setCurrentUser({ id: user.id, name: user.name, email: user.email });
    window.location.href = 'dashboard.html';
}

function login(event) {
    event.preventDefault();
    const email = (document.getElementById('loginEmail') || {}).value || '';
    const password = (document.getElementById('loginPassword') || {}).value || '';

    if (!email || !password) {
        alert('Please enter email and password');
        return;
    }

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === btoa(password));
    if (!user) {
        alert('Invalid credentials');
        return;
    }

    setCurrentUser({ id: user.id, name: user.name, email: user.email });
    window.location.href = 'dashboard.html';
}

function attachAuthFormHandlers() {
    const signupForm = document.getElementById('signupForm');
    if (signupForm) signupForm.addEventListener('submit', signup);

    const loginForm = document.getElementById('loginForm');
    if (loginForm) loginForm.addEventListener('submit', login);

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);

    const profileForm = document.getElementById('profileForm');
    if (profileForm) profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('profileName').value || '';
        const current = getCurrentUser();
        if (!current) return window.location.href = 'login.html';
        const users = getUsers();
        const user = users.find(u => u.id === current.id);
        if (user) {
            user.name = name;
            saveUsers(users);
            setCurrentUser({ id: user.id, name: user.name, email: user.email });
            alert('Profile updated');
        }
    });
}

function renderAuthButtons() {
    const headerRight = document.querySelector('.header-right');
    if (!headerRight) return;
    const current = getCurrentUser();
    headerRight.innerHTML = '';

    const aboutLink = document.createElement('a');
    aboutLink.href = 'about.html';
    aboutLink.className = 'header-btn';
    aboutLink.innerHTML = '<span class="icon">ℹ️</span><span class="sr-only">Help & About</span>';
    headerRight.appendChild(aboutLink);

    const notifBtn = document.createElement('button');
    notifBtn.className = 'header-btn notif-btn';
    notifBtn.title = 'Notifications';
    notifBtn.innerHTML = '<span class="icon">🔔</span><span class="notif-badge" aria-hidden="true">New</span>';
    headerRight.appendChild(notifBtn);

    if (current) {
        const profileLink = document.createElement('a');
        profileLink.href = 'profile.html';
        profileLink.className = 'header-btn';
        profileLink.innerHTML = `<span class="icon">👤</span><span>${escapeHtml(current.name.split(' ')[0] || current.email)}</span>`;
        headerRight.appendChild(profileLink);

        const logoutButton = document.createElement('button');
        logoutButton.id = 'logoutBtn';
        logoutButton.className = 'header-btn';
        logoutButton.innerHTML = '<span class="icon">🚪</span><span class="sr-only">Logout</span>';
        headerRight.appendChild(logoutButton);
        if (document.getElementById('logoutBtn')) document.getElementById('logoutBtn').addEventListener('click', logout);
    } else {
        const loginLink = document.createElement('a');
        loginLink.href = 'login.html';
        loginLink.className = 'header-btn';
        loginLink.innerHTML = '<span class="icon">🔐</span><span class="sr-only">Login</span>';
        headerRight.appendChild(loginLink);

        const signupLink = document.createElement('a');
        signupLink.href = 'signup.html';
        signupLink.className = 'header-btn';
        signupLink.innerHTML = '<span class="icon">✍️</span><span class="sr-only">Sign up</span>';
        headerRight.appendChild(signupLink);
    }
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"]+/g, function(s) { return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[s]; });
}

function requireAuth() {
    if (!getCurrentUser()) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}
