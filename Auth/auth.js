// Authentication utility functions

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

// Get current user
function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    
    return user ? JSON.parse(user) : null;
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('sessionExpiry');
    window.location.href = './auth/login.html';
}

// Protect page - redirect to login if not authenticated
function protectPage() {
    if (!isLoggedIn()) {
        window.location.href = './auth/login.html';
        return false;
    }
    return true;
}

// Update navigation based on auth status
function updateNavigation() {
    const currentUser = getCurrentUser();
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const userProfile = document.getElementById('userProfile');
    const userName = document.getElementById('userName');
    
    if (currentUser) {
        // User is logged in
        if (loginBtn) loginBtn.style.display = 'none';
        if (registerBtn) registerBtn.style.display = 'none';
        if (userProfile) {
            userProfile.style.display = 'flex';
            if (userName) {
                userName.textContent = currentUser.fullName.split(' ')[0];
            }
        }
    } else {
        // User is not logged in
        if (loginBtn) loginBtn.style.display = 'flex';
        if (registerBtn) registerBtn.style.display = 'flex';
        if (userProfile) userProfile.style.display = 'none';
    }
}

// Check session expiry
function checkSessionExpiry() {
    const expiry = localStorage.getItem('sessionExpiry');
    if (expiry) {
        const expiryDate = new Date(expiry);
        if (new Date() > expiryDate) {
            logout();
        }
    }
}

// Initialize auth on page load
function initializeAuth() {
    updateNavigation();
    checkSessionExpiry();
    
    // Check expiry every minute
    setInterval(checkSessionExpiry, 60000);
}

// Export functions for use in other files
window.auth = {
    isLoggedIn,
    getCurrentUser,
    logout,
    protectPage,
    updateNavigation,
    initializeAuth
};