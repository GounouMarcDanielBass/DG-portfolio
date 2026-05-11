const SUPABASE_URL = 'https://irojjbgaikmtbjtjftnm.supabase.co';
const ANON_KEY = 'YOUR_ANON_KEY_HERE'; // placeholder — read from env or .env not needed since this is frontend

const ADMIN_EMAIL = 'marcdanielbassgounou@gmail.com';

const sbClient = supabase.createClient(SUPABASE_URL, ANON_KEY);
window.sbClient = sbClient;
window.isAdmin = false;

async function checkSession() {
  const { data: { session } } = await sbClient.auth.getSession();
  return session;
}

async function handleLogin(email, password) {
  const { data, error } = await sbClient.auth.signInWithPassword({ email, password });
  if (error) throw error;
  if (data.session.user.email === ADMIN_EMAIL) {
    window.isAdmin = true;
    window.location.href = 'admin.html';
  } else {
    window.isAdmin = false;
    updateAuthUI();
  }
}

async function handleSignup(email, password, name) {
  const { data, error } = await sbClient.auth.signUp({
    email, password,
    options: { data: { full_name: name } }
  });
  if (error) throw error;
  return data;
}

async function handleLogout() {
  await sbClient.auth.signOut();
  window.isAdmin = false;
  window.location.href = 'index.html';
}

function updateAuthUI() {
  const session = sbClient.auth.getSession();
  const loginBtn = document.getElementById('auth-tab-login');
  const userInitials = document.getElementById('user-initials');
  const signupBtn2 = document.getElementById('auth-tab-signup');

  session.then(({ data }) => {
    const sess = data?.session;
    if (sess) {
      const isAdmin = sess.user.email === ADMIN_EMAIL;
      const initials = (sess.user.user_metadata?.full_name || sess.user.email).charAt(0).toUpperCase();
      if (loginBtn) loginBtn.style.display = 'none';
      if (signupBtn2) signupBtn2.style.display = 'none';
      if (userInitials) {
        userInitials.style.display = 'flex';
        userInitials.textContent = initials;
        userInitials.href = isAdmin ? 'admin.html' : 'settings.html';
      }
      window.isAdmin = isAdmin;
    } else {
      if (loginBtn) loginBtn.style.display = 'flex';
      if (signupBtn2) signupBtn2.style.display = 'flex';
      if (userInitials) userInitials.style.display = 'none';
    }
  });
}

(async () => {
  const session = await checkSession();
  if (session) {
    window.isAdmin = session.user.email === ADMIN_EMAIL;
    updateAuthUI();
  }
})();
