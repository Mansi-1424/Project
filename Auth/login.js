// DOM Elements
const loginForm = document.getElementById('loginForm');
const forgotLink = document.querySelector('.forgot-link');
const forgotModal = document.getElementById('forgotModal');
const forgotForm = document.getElementById('forgotForm');
const messageDiv = document.getElementById('message');

// Toggle password visibility
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const toggleBtn = field.nextElementSibling;
    const icon = toggleBtn.querySelector('i');
    
    if (field.type === 'password') {
        field.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        field.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// Show message function
function showMessage(text, type, duration = 5000) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, duration);
}

// Check if user is already logged in
function checkLoggedIn() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        // Already logged in, redirect to home
        window.location.href = '../home.html';
    }
}

// Login form submission
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Validation
    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Find user by email
    const user = users.find(u => u.email === email);
    
    if (!user) {
        showMessage('No account found with this email', 'error');
        return;
    }
    
    // Check password (simple base64 encoding for demo)
    if (btoa(password) !== user.password) {
        showMessage('Invalid password', 'error');
        return;
    }
    
    // Create session
    const sessionData = {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        cart: user.cart || []
    };
    
    // Save to localStorage
    localStorage.setItem('currentUser', JSON.stringify(sessionData));
    
    // If remember me is checked, save for 30 days
    if (remember) {
        const expiration = new Date();
        expiration.setDate(expiration.getDate() + 30);
        localStorage.setItem('sessionExpiry', expiration.toISOString());
    }
    
    // Show success message
    showMessage('Login successful! Redirecting to home page...', 'success', 1500);
    
    // Redirect to home page after 1.5 seconds
    setTimeout(() => {
        window.location.href = '../home.html';
    }, 1500);
});

// Forgot password modal
forgotLink.addEventListener('click', function(e) {
    e.preventDefault();
    forgotModal.style.display = 'flex';
});

// Close modal
function closeModal() {
    forgotModal.style.display = 'none';
    forgotForm.reset();
}

// Forgot password form
forgotForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('resetEmail').value.trim();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    if (!email) {
        showMessage('Please enter your email', 'error');
        return;
    }
    
    const userExists = users.find(u => u.email === email);
    
    if (userExists) {
        // In a real app, you would send an email here
        showMessage('Password reset link has been sent to your email', 'success');
        closeModal();
    } else {
        showMessage('No account found with this email', 'error');
    }
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target === forgotModal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Social login buttons
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        showMessage('Social login feature coming soon!', 'success');
    });
});

// Initialize - Check if already logged in
checkLoggedIn();