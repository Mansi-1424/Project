// DOM Elements
const registerForm = document.getElementById('registerForm');
const passwordInput = document.getElementById('password');
const strengthBar = document.querySelector('.strength-bar');
const strengthValue = document.getElementById('strengthValue');
const messageDiv = document.getElementById('message');

// Password strength checker
passwordInput.addEventListener('input', function() {
    const password = this.value;
    const strength = checkPasswordStrength(password);
    
    // Update strength bar
    strengthBar.style.width = strength.percent + '%';
    strengthBar.style.background = strength.color;
    
    // Update strength text
    strengthValue.textContent = strength.text;
    strengthValue.style.color = strength.color;
});

// Password strength calculation
function checkPasswordStrength(password) {
    let score = 0;
    
    // Length check
    if (password.length >= 8) score += 20;
    // Uppercase check
    if (/[A-Z]/.test(password)) score += 20;
    // Lowercase check
    if (/[a-z]/.test(password)) score += 20;
    // Number check
    if (/\d/.test(password)) score += 20;
    // Special character check
    if (/[^A-Za-z0-9]/.test(password)) score += 20;
    
    // Determine strength level
    if (score >= 80) {
        return { percent: 100, text: 'Strong', color: '#10b981' };
    } else if (score >= 60) {
        return { percent: 75, text: 'Good', color: '#f59e0b' };
    } else if (score >= 40) {
        return { percent: 50, text: 'Fair', color: '#fbbf24' };
    } else {
        return { percent: 25, text: 'Weak', color: '#ef4444' };
    }
}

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
    
    // Auto hide after duration
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, duration);
}

// Form submission
registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = passwordInput.value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    if (!fullName || !email || !phone || !password || !confirmPassword) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // Phone validation (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
        showMessage('Please enter a valid 10-digit phone number', 'error');
        return;
    }
    
    // Password validation
    if (password.length < 8) {
        showMessage('Password must be at least 8 characters long', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match', 'error');
        return;
    }
    
    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = existingUsers.find(user => user.email === email);
    
    if (userExists) {
        showMessage('An account with this email already exists', 'error');
        return;
    }
    
    // Create new user object
    const newUser = {
        id: Date.now().toString(),
        fullName,
        email,
        phone,
        password: btoa(password), // Simple encoding for demo
        createdAt: new Date().toISOString(),
        cart: [],
        orders: []
    };
    
    // Save to localStorage
    existingUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(existingUsers));
    
    // Show success message
    showMessage('Account created successfully! Redirecting to login page...', 'success', 2000);
    
    // Redirect to login page after 2 seconds
    setTimeout(() => {
        window.location.href = './login.html';
    }, 2000);
});

// Social login buttons (placeholder)
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        showMessage('Social login feature coming soon!', 'success');
    });
});

// Initialize strength bar
strengthBar.style.width = '25%';
strengthBar.style.background = '#ef4444';