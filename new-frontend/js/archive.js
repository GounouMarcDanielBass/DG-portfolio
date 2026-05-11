/**
 * Archive.js - Shared pagination + filter + card grid logic
 * Used by both projects archive and blog archive pages
 */

const Archive = {
  items: [],
  filtered: [],
  perPage: 6,
  currentPage: 1,
  type: null, // 'projects' or 'blog'

  async init(type) {
    this.type = type;
    await this.fetchItems();
    this.populateFilter();
    this.readURLFilter();
    this.bindFilter();
    this.render();
  },

  async fetchItems() {
    const res = this.type === 'projects' ? await ProjectsAPI.getAll() : await PostsAPI.getAll();
    this.items = res || [];
    this.filtered = [...this.items];
  },

  populateFilter() {
    const filterId = this.type === 'projects' ? 'category-filter' : 'blog-category-filter';
    const select = document.getElementById(filterId);
    if (!select) return;
    SpecsAPI.getWithStats().then(specs => {
      specs.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.slug;
        opt.textContent = s.title;
        select.appendChild(opt);
      });
    });
  },

  bindFilter() {
    const filterId = this.type === 'projects' ? 'category-filter' : 'blog-category-filter';
    const select = document.getElementById(filterId);
    if (!select) return;
    select.addEventListener('change', () => {
      this.currentPage = 1;
      this.applyFilter();
    });
  },

  readURLFilter() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat) {
      const filterId = this.type === 'projects' ? 'category-filter' : 'blog-category-filter';
      const select = document.getElementById(filterId);
      if (select) select.value = cat;
      this.applyFilter();
    }
  },

  applyFilter() {
    const filterId = this.type === 'projects' ? 'category-filter' : 'blog-category-filter';
    const select = document.getElementById(filterId);
    const val = select ? select.value : '';
    this.filtered = val
      ? this.items.filter(item =>
          (item.category || '').toLowerCase() === val.toLowerCase() ||
          (item.slug || '').toLowerCase() === val)
      : [...this.items];
    this.render();
  },

  render() {
    const start = (this.currentPage - 1) * this.perPage;
    const page = this.filtered.slice(start, start + this.perPage);
    const gridId = this.type === 'projects' ? 'projects-archive-grid' : 'blog-archive-grid';
    const grid = document.getElementById(gridId);
    if (!grid) return;

    if (page.length === 0) {
      grid.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:2rem">No items found.</p>';
    } else {
      grid.innerHTML = page.map(item => this.renderCard(item)).join('');
    }

    // Update count
    const countId = this.type === 'projects' ? 'projects-count' : 'blog-count';
    const countEl = document.getElementById(countId);
    if (countEl) {
      countEl.textContent = `${this.filtered.length} ${this.type === 'projects' ? 'Projects' : 'Articles'}`;
    }

    this.renderPagination();
  },

  renderCard(item) {
    const esc = window.Home ? Home.esc : (str => str || '');
    if (this.type === 'projects') {
      return `<div class="glass-card project-card hover-lift reveal" data-toggle="modal" data-target="#projectSingleModal" data-title="${esc(item.title)}" data-category="${esc(item.category)}" data-image="${esc(item.image_url)}" data-desc="${esc(item.description)}" data-tech="${esc(item.tech_stack)}" data-live="${esc(item.project_url || '#')}" data-github="${esc(item.github_url || '#')}">
        <div class="project-thumb"><img src="${esc(item.image_url)}" alt="${esc(item.title)}"></div>
        <div class="project-body">
          <span class="badge-accent">${esc(item.category)}</span>
          <h3>${esc(item.title)}</h3>
          <div class="tech-tags">${item.tech_stack ? item.tech_stack.split(',').map(t => `<span class="tech-tag">${t.trim()}</span>`).join('') : ''}</div>
        </div>
      </div>`;
    } else {
      const date = new Date(item.created_at);
      const day = date.getDate();
      const month = date.toLocaleString('en', { month: 'short' }).toUpperCase();
      return `<div class="glass-card blog-card hover-lift reveal" data-toggle="modal" data-target="#blogSingleModal" data-id="${item.id}" data-title="${esc(item.title)}" data-date="${date.toLocaleDateString()}" data-author="${esc(item.author)}" data-likes="${item.likes_count || 0}" data-image="${esc(item.image_url)}" data-content="${esc(item.content)}">
        <div class="blog-thumb">
          <img src="${esc(item.image_url)}" alt="${esc(item.title)}">
          <div class="blog-date-badge"><span class="day">${day}</span><span class="month">${month}</span></div>
        </div>
        <div class="blog-body">
          <span class="badge-accent">${esc(item.category)}</span>
          <h3>${esc(item.title)}</h3>
          <div class="blog-meta">
            <span>${esc(item.author)}</span><span class="likes">&#10084; ${item.likes_count || 0}</span>
          </div>
        </div>
      </div>`;
    }
  },

  renderPagination() {
    const ul = document.getElementById('pagination');
    if (!ul) return;
    const totalPages = Math.ceil(this.filtered.length / this.perPage);
    if (totalPages <= 1) { ul.innerHTML = ''; return; }

    let html = '';
    for (let i = 1; i <= totalPages; i++) {
      html += `<button class="page-btn ${i === this.currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    ul.innerHTML = html;
    ul.querySelectorAll('.page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.currentPage = parseInt(btn.dataset.page);
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }
};

window.Archive = Archive;
