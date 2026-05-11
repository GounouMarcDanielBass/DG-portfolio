/* ── Shared UI Components ────────────────────────────────
 * Renders: side nav, mobile header, footer, modals
 * ───────────────────────────────────────────────────────── */

const Components = {
  init() {
    this.renderSideNav();
    this.renderMobileHeader();
    this.renderFooter();
    this.renderModals();
  },

  /* -------------------------------------------------------
     1. Side Navigation
     ------------------------------------------------------ */
  renderSideNav() {
    const el = document.getElementById("shared-sidenav");
    if (!el) return;

    const path = window.location.pathname;
    const currentFile = path.split("/").pop() || "index.html";
    const isAdmin = window.isAdmin === true;

    const makeLink = (href, iconClass, label, hash) => {
      const fullHref = hash ? `${href}${hash}` : href;
      const activeClass =
        currentFile === href || (href === "index.html" && (currentFile === "" || currentFile === "index.html"))
          ? "active"
          : "";
      return `<li><a href="${fullHref}" class="${activeClass}"><i class="${iconClass}"></i>${label}</a></li>`;
    };

    let navItems = "";
    navItems += makeLink("index.html", "fas fa-home", "Home");
    navItems += makeLink("index.html", "fas fa-briefcase", "Services", "#services");
    navItems += makeLink("index.html", "fas fa-user", "About", "#about");
    navItems += makeLink("projects.html", "fas fa-laptop-code", "Projects");
    navItems += makeLink("blog.html", "fas fa-pen-nib", "Blog");

    if (isAdmin) {
      navItems += makeLink("admin.html", "fas fa-shield-alt", "Admin");
      navItems += makeLink("settings.html", "fas fa-cog", "Settings");
    }

    el.innerHTML = `
      <nav id="side-navbar" class="side-navbar">
        <a href="index.html" class="logo">MD</a>
        <ul class="side-nav-links">${navItems}</ul>
        <div class="social-links">
          <a href="https://linkedin.com/in/gounou-marc-daniel" target="_blank" rel="noopener" title="LinkedIn"
            ><i class="fab fa-linkedin-in"></i></a>
          <a href="https://github.com/GounouMarcDanielBass" target="_blank" rel="noopener" title="GitHub"
            ><i class="fab fa-github"></i></a>
          <a href="https://wa.me/237695469798" target="_blank" rel="noopener" title="WhatsApp"
            ><i class="fab fa-whatsapp"></i></a>
          <a href="mailto:marcdanielbassgounou@gmail.com" title="Email"
            ><i class="fas fa-envelope"></i></a>
        </div>
      </nav>
    `;
  },

  /* -------------------------------------------------------
     2. Mobile Header
     ------------------------------------------------------ */
  renderMobileHeader() {
    const el = document.getElementById("mobile-header");
    if (!el) return;

    el.innerHTML = `
      <header class="mobile-header">
        <a href="index.html" class="mobile-logo">MD</a>
        <button class="mobile-menu-toggle" id="mobile-menu-btn" aria-label="Toggle navigation" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <button class="btn btn-icon btn-ghost" data-theme-toggle aria-label="Toggle theme">
          <i class="fas fa-moon"></i>
        </button>
      </header>
    `;

    const btn = document.getElementById("mobile-menu-btn");
    if (btn) {
      btn.addEventListener("click", () => {
        const nav = document.getElementById("side-navbar");
        if (nav) {
          nav.classList.toggle("open");
          btn.setAttribute("aria-expanded", nav.classList.contains("open"));
        }
      });
    }
  },

  /* -------------------------------------------------------
     3. Footer
     ------------------------------------------------------ */
  renderFooter() {
    const el = document.getElementById("shared-footer");
    if (!el) return;

    const year = new Date().getFullYear();

    el.innerHTML = `
      <footer class="site-footer">
        <p>&copy; ${year} Gounou Marc Daniel. All rights reserved.</p>
        <div class="footer-socials">
          <a href="https://linkedin.com/in/gounou-marc-daniel" target="_blank" rel="noopener" title="LinkedIn"
            ><i class="fab fa-linkedin-in"></i></a>
          <a href="https://github.com/GounouMarcDanielBass" target="_blank" rel="noopener" title="GitHub"
            ><i class="fab fa-github"></i></a>
          <a href="https://wa.me/237695469798" target="_blank" rel="noopener" title="WhatsApp"
            ><i class="fab fa-whatsapp"></i></a>
        </div>
      </footer>
    `;
  },

  /* -------------------------------------------------------
     4. Modals
     ------------------------------------------------------ */
  renderModals() {
    const el = document.getElementById("shared-modals");
    if (!el) return;

    el.innerHTML = this._authModal() + this._projectModal() + this._blogModal();

    this._wireAuthModal();
  },

  /* ── Auth Modal HTML ── */
  _authModal() {
    return `
      <!-- Auth Modal -->
      <div class="modal fade" id="authModal" tabindex="-1" aria-labelledby="authModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content glass-panel">
            <div class="modal-header">
              <h5 class="modal-title" id="authModalLabel">Welcome</h5>
              <button type="button" class="btn-close btn-close-theme" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <!-- Tab buttons -->
              <div class="auth-tabs">
                <button class="btn btn-sm btn-primary" id="auth-tab-login">Login</button>
                <button class="btn btn-sm btn-ghost" id="auth-tab-signup">Sign Up</button>
              </div>

              <!-- Login Form -->
              <form id="login-form" class="auth-form">
                <div class="mb-3">
                  <label for="login-email" class="form-label">Email</label>
                  <input type="email" id="login-email" class="input-field" placeholder="you@example.com" required>
                </div>
                <div class="mb-3">
                  <label for="login-password" class="form-label">Password</label>
                  <input type="password" id="login-password" class="input-field" placeholder="Your password" required>
                </div>
                <div id="login-error" class="auth-error" style="display:none;color:var(--danger);font-size:.85rem;margin-bottom:.75rem"></div>
                <button type="submit" class="btn btn-primary" style="width:100%">Login →</button>
              </form>

              <!-- Signup Form (hidden by default) -->
              <form id="signup-form" class="auth-form" style="display:none">
                <div class="mb-3">
                  <label for="signup-name" class="form-label">Name</label>
                  <input type="text" id="signup-name" class="input-field" placeholder="Your name" required>
                </div>
                <div class="mb-3">
                  <label for="signup-email" class="form-label">Email</label>
                  <input type="email" id="signup-email" class="input-field" placeholder="you@example.com" required>
                </div>
                <div class="mb-3">
                  <label for="signup-password" class="form-label">Password</label>
                  <input type="password" id="signup-password" class="input-field" placeholder="Min 6 characters" required minlength="6">
                </div>
                <div id="signup-success" class="auth-success" style="display:none;color:var(--success);font-size:.85rem;margin-bottom:.75rem"></div>
                <div id="signup-error" class="auth-error" style="display:none;color:var(--danger);font-size:.85rem;margin-bottom:.75rem"></div>
                <button type="submit" class="btn btn-primary" style="width:100%">Sign Up →</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  /* ── Project Single Modal HTML ── */
  _projectModal() {
    return `
      <!-- Project Single Modal -->
      <div class="modal fade" id="projectSingleModal" tabindex="-1" aria-labelledby="projectSingleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div class="modal-content glass-panel">
            <div class="modal-header">
              <h5 class="modal-title" id="projectSingleModalLabel">Project Details</h5>
              <button type="button" class="btn-close btn-close-theme" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body" id="project-modal-body"></div>
          </div>
        </div>
      </div>
    `;
  },

  /* ── Blog Single Modal HTML ── */
  _blogModal() {
    return `
      <!-- Blog Single Modal -->
      <div class="modal fade" id="blogSingleModal" tabindex="-1" aria-labelledby="blogSingleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div class="modal-content glass-panel">
            <div class="modal-header border-bottom-0">
              <h5 class="modal-title" id="b-modal-title"></h5>
              <span id="b-modal-likes-count" class="badge-count" style="margin-left:auto;margin-right:var(--space-3)">0 likes</span>
              <button type="button" class="btn-close btn-close-theme" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <!-- Meta -->
              <div class="blog-meta" style="margin-bottom:1rem;display:flex;gap:var(--space-4);font-size:.85rem;color:var(--text-secondary);flex-wrap:wrap">
                <span id="b-modal-author"><i class="fas fa-user" style="margin-right:4px"></i></span>
                <span id="b-modal-date"><i class="fas fa-calendar" style="margin-right:4px"></i></span>
                <span id="b-modal-likes-inline"><i class="fas fa-heart" style="margin-right:4px;color:var(--danger)"></i></span>
              </div>

              <!-- Body image -->
              <img id="b-modal-image" src="" alt="Post image"
                   style="width:100%;max-height:400px;object-fit:cover;border-radius:var(--radius-sm);margin-bottom:1.5rem;display:none">

              <!-- Content -->
              <div id="b-modal-content" class="blog-content" style="margin-bottom:2rem"></div>

              <!-- Like button -->
              <div style="margin-bottom:2rem">
                <button id="b-modal-like" class="btn btn-sm btn-ghost" style="cursor:pointer">
                  <i class="fas fa-heart" style="margin-right:6px;color:var(--danger)"></i>
                  <span id="b-modal-like-count">Like</span>
                </button>
              </div>

              <!-- Comments Section -->
              <div id="blog-comments-section" style="border-top:1px solid var(--glass-border);padding-top:1.5rem">
                <h4 style="font-size:1rem;margin-bottom:1rem">
                  Comments (<span id="b-modal-comments-count">0</span>)
                </h4>

                <!-- Auth gate -->
                <div id="comment-auth-gate" style="display:none">
                  <p style="font-size:.9rem;color:var(--text-secondary);margin-bottom:.75rem">Login to post a comment</p>
                  <button class="btn btn-sm btn-primary" onclick="jQuery('#authModal').modal('show')">Login →</button>
                </div>

                <!-- Comment form (shown only when logged in) -->
                <div id="b-modal-comment-form-wrap" style="display:none">
                  <form id="comment-form" style="margin-bottom:1.5rem">
                    <textarea id="c-text" class="input-field" placeholder="Write a comment..." rows="3" required style="margin-bottom:.5rem"></textarea>
                    <button type="submit" id="btn-submit-comment" class="btn btn-sm btn-primary">Post Comment →</button>
                  </form>
                </div>

                <!-- Comments list -->
                <ul id="b-modal-comments-list" style="list-style:none;padding:0;margin:0"></ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  /* -------------------------------------------------------
     Internal: wire auth modal event listeners
     ------------------------------------------------------ */
  _wireAuthModal() {
    /* Tab switching */
    const loginTab = document.getElementById("auth-tab-login");
    const signupTab = document.getElementById("auth-tab-signup");
    const loginForm = document.getElementById("login-form");
    const signupForm = document.getElementById("signup-form");

    function showLogin() {
      if (loginTab) loginTab.classList.replace("btn-ghost", "btn-primary");
      if (signupTab) signupTab.classList.replace("btn-primary", "btn-ghost");
      if (loginForm) loginForm.style.display = "";
      if (signupForm) signupForm.style.display = "none";
    }

    function showSignup() {
      if (signupTab) signupTab.classList.replace("btn-ghost", "btn-primary");
      if (loginTab) loginTab.classList.replace("btn-primary", "btn-ghost");
      if (signupForm) signupForm.style.display = "";
      if (loginForm) loginForm.style.display = "none";
    }

    if (loginTab) loginTab.addEventListener("click", showLogin);
    if (signupTab) signupTab.addEventListener("click", showSignup);

    /* Login form submit — handleLogin reads from DOM by ID */
    if (loginForm) {
      loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const errorEl = document.getElementById("login-error");
        if (errorEl) errorEl.style.display = "none";
        try {
          await window.handleLogin();
        } catch (err) {
          if (errorEl) {
            errorEl.textContent = err.message || "Login failed. Please try again.";
            errorEl.style.display = "block";
          }
        }
      });
    }

    /* Signup form submit — handleSignup reads from DOM by ID */
    if (signupForm) {
      signupForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const successEl = document.getElementById("signup-success");
        const errorEl = document.getElementById("signup-error");
        if (successEl) successEl.style.display = "none";
        if (errorEl) errorEl.style.display = "none";
        try {
          await window.handleSignup();
        } catch (err) {
          if (errorEl) {
            errorEl.textContent = err.message || "Signup failed. Please try again.";
            errorEl.style.display = "block";
          }
        }
      });
    }
  },
};

/* ── Auto-init when DOM is ready ── */
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => Components.init());
} else {
  Components.init();
}
