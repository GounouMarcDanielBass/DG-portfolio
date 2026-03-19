// Supabase Configuration
const SUPABASE_URL = "https://irojjbgaikmtbjtjftnm.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlyb2pqYmdhaWttdGJqdGpmdG5tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM0NTc3NjMsImV4cCI6MjA4OTAzMzc2M30.MDhpQavq9IgaSazaxdb9vZDRc8toZth-wB-GYo2fTVA";
const ADMIN_EMAIL = "marcdanielbassgounou@gmail.com";

// Initialize Supabase Client
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Auth UI Logic
async function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    });

    if (error) {
        alert("Login Error: " + error.message);
        return;
    }

    if (data.user) {
        if (data.user.email === ADMIN_EMAIL) {
            window.location.href = "admin.html";
        } else {
            updateAuthUI(data.user);
            toggleAuthModal();
        }
    }
}

async function handleSignup() {
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
    });

    if (error) {
        alert("Signup Error: " + error.message);
        return;
    }

    if (data.user) {
        alert("Verification email sent! Please check your inbox.");
        toggleAuthModal();
    }
}

async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
        alert("Logout Error: " + error.message);
    } else {
        window.location.reload();
    }
}

function updateAuthUI(user) {
    const authBtn = document.getElementById('auth-btn-container');
    const userInitials = document.getElementById('user-initials-container');
    const initialsText = document.getElementById('user-initials-text');

    if (user) {
        const initials = user.email.substring(0, 2).toUpperCase();
        initialsText.innerText = initials;
        authBtn.style.display = 'none';
        userInitials.style.display = 'flex';
    } else {
        authBtn.style.display = 'block';
        userInitials.style.display = 'none';
    }
}

// Check session on load
window.addEventListener('load', async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
        if (session.user.email === ADMIN_EMAIL && !window.location.pathname.includes('admin.html')) {
             // Optional: Redirect admin automatically if not on admin page
             // window.location.href = "admin.html";
        }
        updateAuthUI(session.user);
    }
});
