// Authentication system using localStorage

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('geopathUser') !== null;
}

// Get current user
function getCurrentUser() {
    const userJson = localStorage.getItem('geopathUser');
    return userJson ? JSON.parse(userJson) : null;
}

// Login user
function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('geopathUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        const userSession = {
            name: user.name,
            email: user.email,
            loginTime: new Date().toISOString()
        };
        localStorage.setItem('geopathUser', JSON.stringify(userSession));
        return true;
    }
    return false;
}

// Register user
function registerUser(userData) {
    const users = JSON.parse(localStorage.getItem('geopathUsers') || '[]');
    
    // Check if email already exists
    if (users.some(u => u.email === userData.email)) {
        return false;
    }
    
    users.push(userData);
    localStorage.setItem('geopathUsers', JSON.stringify(users));
    return true;
}

// Logout user
function logoutUser() {
    localStorage.removeItem('geopathUser');
    window.location.href = 'index.html';
}

// Handle login form
if (document.getElementById('loginForm') && document.querySelector('.auth-container')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('errorMessage');
        
        if (loginUser(email, password)) {
            // Check if there's a redirect URL
            const urlParams = new URLSearchParams(window.location.search);
            const redirect = urlParams.get('redirect') || 'index.html';
            window.location.href = redirect;
        } else {
            if (errorMessage) {
                errorMessage.textContent = 'Invalid email or password. Please try again.';
                errorMessage.style.display = 'block';
            }
        }
    });
}

// Handle register form
if (document.getElementById('registerForm') && document.querySelector('.auth-container')) {
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        
        const userData = {
            name: document.getElementById('name').value,
            age: document.getElementById('age').value,
            email: document.getElementById('email').value,
            password: password,
            phone: document.getElementById('phone').value,
            gender: document.getElementById('gender').value
        };
        
        if (registerUser(userData)) {
            const successMessage = document.getElementById('successMessage');
            successMessage.style.display = 'block';
            
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        } else {
            alert('Email already registered. Please use a different email or login.');
        }
    });
}

// Update header navigation based on login status
function updateNavigation() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    const nav = header.querySelector('.nav');
    if (!nav) return;
    
    // Remove existing auth links
    const existingAuthLinks = nav.querySelectorAll('.auth-nav-link');
    existingAuthLinks.forEach(link => link.remove());
    
    if (isLoggedIn()) {
        const user = getCurrentUser();
        
        // Add user menu
        const userMenu = document.createElement('div');
        userMenu.className = 'auth-nav-link';
        userMenu.style.cssText = 'position: relative; cursor: pointer;';
        userMenu.innerHTML = `
            <span style="color: #f5a623; font-weight: 600;">👤 ${user.name}</span>
            <div class="user-dropdown" style="display: none; position: absolute; top: 100%; right: 0; background: white; box-shadow: 0 4px 12px rgba(0,0,0,0.15); border-radius: 8px; min-width: 150px; margin-top: 8px; z-index: 1000;">
                <a href="#" onclick="logoutUser()" style="display: block; padding: 12px 16px; color: #333; text-decoration: none; border-bottom: 1px solid #eee;">Logout</a>
            </div>
        `;
        
        userMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            const dropdown = this.querySelector('.user-dropdown');
            dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
        });
        
        document.addEventListener('click', function() {
            const dropdown = userMenu.querySelector('.user-dropdown');
            if (dropdown) dropdown.style.display = 'none';
        });
        
        nav.appendChild(userMenu);
    } else {
        // Add login/register links
        const loginLink = document.createElement('a');
        loginLink.href = 'login.html';
        loginLink.className = 'nav-link auth-nav-link';
        loginLink.textContent = 'Login';
        
        const registerLink = document.createElement('a');
        registerLink.href = 'register.html';
        registerLink.className = 'nav-link auth-nav-link';
        registerLink.style.cssText = 'background: #f5a623; color: white; padding: 8px 16px; border-radius: 6px;';
        registerLink.textContent = 'Register';
        
        nav.appendChild(loginLink);
        nav.appendChild(registerLink);
    }
}

// Run on page load
document.addEventListener('DOMContentLoaded', updateNavigation);
