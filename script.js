const loginContainer = document.getElementById('login-container');
const signupContainer = document.getElementById('signup-container');
const showSignupBtn = document.getElementById('show-signup');
const showLoginBtn = document.getElementById('show-login');

showSignupBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginContainer.style.display = 'none';
    signupContainer.style.display = 'flex';
});

showLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    signupContainer.style.display = 'none';
    loginContainer.style.display = 'flex';
});

// Login button color change logic
const loginUsernameInput = document.querySelector('#login-form input[type="text"]');
const loginPasswordInput = document.querySelector('#login-form input[type="password"]');
const loginBtn = document.getElementById('login-btn');

function updateLoginButtonState() {
    if (loginUsernameInput.value.trim() !== '' && loginPasswordInput.value.trim() !== '') {
        loginBtn.classList.add('active');
    } else {
        loginBtn.classList.remove('active');
    }
}

loginUsernameInput.addEventListener('input', updateLoginButtonState);
loginPasswordInput.addEventListener('input', updateLoginButtonState);

// Basic form logic
const loginForm = document.getElementById('login-form');
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login Successfully');
});

const signupForm = document.getElementById('signup-form');
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Sign up Successfully');
});
