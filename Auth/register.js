// DOM Elements
const registerForm = document.getElementById('registerForm');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const strengthBar = document.querySelector('.strength-bar');
const strengthValue = document.getElementById('strengthValue');
const messageDiv = document.getElementById('message');

// Password strength checker
passwordInput.addEventListener('input', function() {
    const password = this.value;
    const strength = checkPasswordStrength(password);
    
    // Update strength bar
    const strengthPercent = strength.percent + '%';
    strengthBar.style.width = strengthPercent;
    strengthBar.style.background = strength.color;
    
    // Update strength text
    strengthValue.textContent = strength.text;
    strengthValue.style.color = strength.color;
});

// Password strength calculation
function checkPasswordStrength(password) {
    let score = 0;
    let feedback = {
        hasLength: false,
        hasUpper: false,
        hasLower: false,
        hasNumber: false,
        hasSpecial: false
    };
    
    // Length check
    if (password.length >= 8) {
        score += 20;
        feedback.hasLength = true;
    }
    
    // Uppercase check
    if (/[A-Z]/.test(password)) {
        score += 20;
        feedback.hasUpper = true;
    }
    
    // Lowercase check
    if (/[a-z]/.test(password)) {
        score += 20;
        feedback.hasLower = true;
    }
    
    // Number check
    if (/\d/.test(password)) {
        score += 20;
        feedback.hasNumber = true;
    }
    
    // Special character check
    if (/[^A-Za-z0-9]/.test(password)) {
        score += 20;
        feedback.hasSpecial = true;
    }
    
    // Determine strength level
    let strength = { percent: score, text: 'Weak', color: '#ef4444' };
    
    if (score >= 80) {
        strength.text = 'Strong';
        strength.color = '#10b981';
    } else if (score >= 60) {
        strength.text = 'Good';
        strength.color = '#f59e0b';
    } else if (score >= 40) {
        strength.text = 'Fair';
        strength.color = '#fbbf24';
    }
    
    return strength;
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
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
    
    // Auto hide after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    }
}

// Form submission
registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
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
    
    // Phone validation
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
    
    // Check password strength
    const strength = checkPasswordStrength(password);
    if (strength.text === 'Weak') {
        showMessage('Please choose a stronger password', 'error');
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
        password: btoa(password), // Simple encoding (in production, use proper hashing)
        createdAt: new Date().toISOString(),
        cart: [],
        orders: []
    };
    
    // Save to localStorage
    existingUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(existingUsers));
    
    // Save current user session
    localStorage.setItem('currentUser', JSON.stringify({
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email
    }));
    
    // Show success message
    showMessage('Account created successfully! Redirecting to home page...', 'success');
    
    // Redirect to home page after 2 seconds
    setTimeout(() => {
        window.location.href = '../home.html';
    }, 2000);
});

// Social login buttons (placeholder)
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        showMessage('Social login will be implemented soon!', 'success');
    });
});

// Initialize strength bar
strengthBar.style.width = '20%';
strengthBar.style.background = '#ef4444';