/* ── Admin Dashboard ─────────────────────────────────────
 * CRUD for Projects, Blog Posts, Specializations
 * Admin gate: marcdanielbassgounou@gmail.com
 * ──────────────────────────────────────────────────────── */

const Admin = {
  init() {
    // Gate: redirect if not admin
    if (window.sbClient) {
      sbClient.auth.getSession().then(({ data }) => {
        const s = data?.session;
        if (!s || s.user.email !== 'marcdanielbassgounou@gmail.com') {
          window.location.href = 'index.html';
          return;
        }
      });
    }

    this.bindTabButtons();
    this.loadProjects();
    this.loadBlogPosts();
    this.loadSpecializations();
    this.populateCategoryDropdowns();

    // Bind add buttons
    document.getElementById('btn-add-project')?.addEventListener('click', () => this.openProjectModal());
    document.getElementById('btn-add-blog')?.addEventListener('click', () => this.openBlogModal());
    document.getElementById('btn-add-spec')?.addEventListener('click', () => this.openSpecModal());

    // Bind save buttons
    document.getElementById('btn-save-project')?.addEventListener('click', () => this.saveProject());
    document.getElementById('btn-save-blog')?.addEventListener('click', () => this.saveBlog());
    document.getElementById('btn-save-spec')?.addEventListener('click', () => this.saveSpec());

    // Bind logout
    document.getElementById('btn-logout')?.addEventListener('click', () => {
      if (window.handleLogout) handleLogout();
    });
  },

  bindTabButtons() {
    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.dataset.tab;
        document.querySelectorAll('.admin-tab-panel').forEach(p => p.style.display = 'none');
        const panel = document.getElementById(`admin-panel-${tab}`);
        if (panel) panel.style.display = '';
      });
    });
  },

  populateCategoryDropdowns() {
    SpecsAPI.getAll().then(specs => {
      ['project-category', 'blog-category'].forEach(id => {
        const sel = document.getElementById(id);
        if (!sel) return;
        sel.innerHTML = '<option value="">Select category</option>' +
          specs.map(s => `<option value="${s.title}">${s.title}</option>`).join('');
      });
    });
  },

  // ===== PROJECTS =====
  async loadProjects() {
    const tbody = document.getElementById('admin-projects-tbody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="4" style="padding:2rem;text-align:center"><div class="spinner-ring" style="margin:auto"></div></td></tr>';
    try {
      const projects = await ProjectsAPI.getAll();
      function esc(s) { const d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; }
      tbody.innerHTML = projects.map(p => `
        <tr style="border-bottom:1px solid var(--glass-border)">
          <td style="padding:0.8rem 1rem"><img src="${esc(p.image_url)}" style="width:60px;height:40px;object-fit:cover;border-radius:var(--radius-sm)"></td>
          <td style="padding:0.8rem 1rem;font-weight:500">${esc(p.title)}</td>
          <td style="padding:0.8rem 1rem"><span class="badge-accent">${esc(p.category)}</span></td>
          <td style="padding:0.8rem 1rem">
            <button class="btn btn-sm btn-ghost" onclick="Admin.editProject('${p.id}')"><i class="fas fa-edit"></i></button>
            <button class="btn btn-sm btn-ghost" style="color:var(--danger)" onclick="Admin.deleteProject('${p.id}')"><i class="fas fa-trash"></i></button>
          </td>
        </tr>
      `).join('');
    } catch (e) {
      tbody.innerHTML = '<tr><td colspan="4" style="padding:2rem;text-align:center;color:var(--danger)">Error loading projects</td></tr>';
    }
  },

  openProjectModal() {
    document.getElementById('p-id').value = '';
    document.getElementById('p-title').value = '';
    document.getElementById('project-category').value = '';
    document.getElementById('p-image').value = '';
    document.getElementById('p-tech').value = '';
    document.getElementById('p-url').value = '';
    document.getElementById('p-desc').value = '';
    if (window.bootstrap) new bootstrap.Modal(document.getElementById('projectModal')).show();
  },

  async editProject(id) {
    try {
      const p = await ProjectsAPI.getSingle(id);
      document.getElementById('p-id').value = p.id;
      document.getElementById('p-title').value = p.title;
      document.getElementById('project-category').value = p.category;
      document.getElementById('p-tech').value = p.tech_stack || '';
      document.getElementById('p-url').value = p.project_url || '';
      document.getElementById('p-desc').value = p.description || '';
      if (window.bootstrap) new bootstrap.Modal(document.getElementById('projectModal')).show();
    } catch (e) { console.error(e); }
  },

  async saveProject() {
    const id = document.getElementById('p-id').value;
    const data = {
      title: document.getElementById('p-title').value,
      category: document.getElementById('project-category').value,
      tech_stack: document.getElementById('p-tech').value,
      project_url: document.getElementById('p-url').value,
      description: document.getElementById('p-desc').value,
    };

    const fileInput = document.getElementById('p-image');
    if (fileInput.files.length > 0) {
      const res = await UploadAPI.image(fileInput.files[0]);
      data.image_url = res.imageUrl;
    } else if (!id) {
      alert('Please select a cover image for new projects.');
      return;
    }

    if (id) {
      await ProjectsAPI.update(id, data);
    } else {
      await ProjectsAPI.create(data);
    }

    if (window.bootstrap) bootstrap.Modal.getInstance(document.getElementById('projectModal')).hide();
    this.loadProjects();
  },

  async deleteProject(id) {
    if (!confirm('Delete this project?')) return;
    await ProjectsAPI.delete(id);
    this.loadProjects();
  },

  // ===== BLOG POSTS =====
  async loadBlogPosts() {
    const tbody = document.getElementById('admin-blog-tbody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="4" style="padding:2rem;text-align:center"><div class="spinner-ring" style="margin:auto"></div></td></tr>';
    try {
      const posts = await PostsAPI.getAll();
      function esc(s) { const d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; }
      tbody.innerHTML = posts.map(p => {
        const date = new Date(p.created_at).toLocaleDateString();
        return `
        <tr style="border-bottom:1px solid var(--glass-border)">
          <td style="padding:0.8rem 1rem"><img src="${esc(p.image_url)}" style="width:60px;height:40px;object-fit:cover;border-radius:var(--radius-sm)"></td>
          <td style="padding:0.8rem 1rem;font-weight:500">${esc(p.title)}</td>
          <td style="padding:0.8rem 1rem;color:var(--text-muted);font-size:0.82rem">${date}</td>
          <td style="padding:0.8rem 1rem">
            <button class="btn btn-sm btn-ghost" onclick="Admin.editBlogPost('${p.id}')"><i class="fas fa-edit"></i></button>
            <button class="btn btn-sm btn-ghost" style="color:var(--danger)" onclick="Admin.deleteBlogPost('${p.id}')"><i class="fas fa-trash"></i></button>
          </td>
        </tr>`;
      }).join('');
    } catch (e) {
      tbody.innerHTML = '<tr><td colspan="4" style="padding:2rem;text-align:center;color:var(--danger)">Error loading posts</td></tr>';
    }
  },

  openBlogModal() {
    document.getElementById('b-id').value = '';
    document.getElementById('b-title').value = '';
    document.getElementById('b-slug').value = '';
    document.getElementById('blog-category').value = '';
    document.getElementById('b-image').value = '';
    document.getElementById('b-excerpt').value = '';
    document.getElementById('b-content').value = '';
    if (window.bootstrap) new bootstrap.Modal(document.getElementById('blogModal')).show();
  },

  async editBlogPost(id) {
    try {
      const p = await PostsAPI.getSingle(id);
      document.getElementById('b-id').value = p.id;
      document.getElementById('b-title').value = p.title;
      document.getElementById('b-slug').value = p.slug || '';
      document.getElementById('blog-category').value = p.category || '';
      document.getElementById('b-excerpt').value = p.excerpt || '';
      document.getElementById('b-content').value = p.content || '';
      if (window.bootstrap) new bootstrap.Modal(document.getElementById('blogModal')).show();
    } catch (e) { console.error(e); }
  },

  async saveBlogPost() {
    const id = document.getElementById('b-id').value;
    const data = {
      title: document.getElementById('b-title').value,
      slug: document.getElementById('b-slug').value,
      category: document.getElementById('blog-category').value,
      excerpt: document.getElementById('b-excerpt').value,
      content: document.getElementById('b-content').value,
    };

    const fileInput = document.getElementById('b-image');
    if (fileInput.files.length > 0) {
      const res = await UploadAPI.image(fileInput.files[0]);
      data.image_url = res.imageUrl;
    } else if (!id) {
      alert('Please select a cover image.');
      return;
    }

    if (id) {
      await PostsAPI.update(id, data);
    } else {
      await PostsAPI.create(data);
    }

    if (window.bootstrap) bootstrap.Modal.getInstance(document.getElementById('blogModal')).hide();
    this.loadBlogPosts();
  },

  async deleteBlogPost(id) {
    if (!confirm('Delete this post?')) return;
    await PostsAPI.delete(id);
    this.loadBlogPosts();
  },

  // ===== SPECIALIZATIONS =====
  async loadSpecializations() {
    const tbody = document.getElementById('admin-specs-tbody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="4" style="padding:2rem;text-align:center"><div class="spinner-ring" style="margin:auto"></div></td></tr>';
    try {
      const specs = await SpecsAPI.getAll();
      function esc(s) { const d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; }
      tbody.innerHTML = specs.map(s => `
        <tr style="border-bottom:1px solid var(--glass-border)">
          <td style="padding:0.8rem 1rem"><i class="${esc(s.icon)}" style="font-size:1.2rem;color:var(--accent-2)"></i></td>
          <td style="padding:0.8rem 1rem;font-weight:500">${esc(s.title)}</td>
          <td style="padding:0.8rem 1rem;color:var(--text-muted);font-size:0.82rem">${esc(s.slug)}</td>
          <td style="padding:0.8rem 1rem">
            <button class="btn btn-sm btn-ghost" onclick="Admin.editSpec('${s.id}')"><i class="fas fa-edit"></i></button>
            <button class="btn btn-sm btn-ghost" style="color:var(--danger)" onclick="Admin.deleteSpec('${s.id}')"><i class="fas fa-trash"></i></button>
          </td>
        </tr>
      `).join('');
    } catch (e) {
      tbody.innerHTML = '<tr><td colspan="4" style="padding:2rem;text-align:center;color:var(--danger)">Error loading specs</td></tr>';
    }
  },

  openSpecModal() {
    document.getElementById('s-id').value = '';
    document.getElementById('s-title').value = '';
    document.getElementById('s-slug').value = '';
    document.getElementById('s-icon').value = '';
    document.getElementById('s-desc').value = '';
    if (window.bootstrap) new bootstrap.Modal(document.getElementById('specModal')).show();
  },

  async editSpec(id) {
    try {
      const specs = await SpecsAPI.getAll();
      const s = specs.find(x => x.id === id);
      if (!s) return;
      document.getElementById('s-id').value = s.id;
      document.getElementById('s-title').value = s.title;
      document.getElementById('s-slug').value = s.slug;
      document.getElementById('s-icon').value = s.icon;
      document.getElementById('s-desc').value = s.description || '';
      if (window.bootstrap) new bootstrap.Modal(document.getElementById('specModal')).show();
    } catch (e) { console.error(e); }
  },

  async saveSpec() {
    const id = document.getElementById('s-id').value;
    const data = {
      title: document.getElementById('s-title').value,
      slug: document.getElementById('s-slug').value,
      icon: document.getElementById('s-icon').value,
      description: document.getElementById('s-desc').value,
    };

    if (id) {
      await SpecsAPI.update(id, data);
    } else {
      await SpecsAPI.create(data);
    }

    if (window.bootstrap) bootstrap.Modal.getInstance(document.getElementById('specModal')).hide();
    this.loadSpecializations();
    this.populateCategoryDropdowns();
  },

  async deleteSpec(id) {
    if (!confirm('Delete this specialization?')) return;
    await SpecsAPI.delete(id);
    this.loadSpecializations();
    this.populateCategoryDropdowns();
  }
};

window.Admin = Admin;
document.addEventListener('DOMContentLoaded', () => Admin.init());
