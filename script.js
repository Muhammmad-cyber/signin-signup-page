// DOM elements
const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

// Utility: Add click animation and debounce
function handleButtonClick(action) {
    container.classList.add('transitioning');

    setTimeout(() => {
        if (action === 'register') {
            container.classList.add('active');
            console.log("Switched to Register mode ✅");
        } else if (action === 'login') {
            container.classList.remove('active');
            console.log("Switched to Login mode 🔐");
        }

        container.classList.remove('transitioning');
    }, 200); // Add slight delay for smooth effect
}

// Register event
registerBtn.addEventListener('click', () => handleButtonClick('register'));

// Login event
loginBtn.addEventListener('click', () => handleButtonClick('login'));
