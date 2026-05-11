const ThemeManager = {
  current: 'dark',

  init() {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved) this.current = saved;
    this.updateDOM();
    this.bindEvents();
  },

  toggle() {
    this.current = this.current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', this.current);
    this.updateDOM();
  },

  updateDOM() {
    document.documentElement.setAttribute('data-theme', this.current);
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.textContent = this.current === 'dark' ? '☀' : '☽';
    });
  },

  bindEvents() {
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', () => this.toggle());
    });
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => ThemeManager.init());
} else {
  ThemeManager.init();
}
