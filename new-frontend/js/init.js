document.addEventListener('DOMContentLoaded', async () => {
  // Set theme attribute immediately from saved preference
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  // Detect current page from URL
  const path = window.location.pathname;
  const page = path.includes('admin') ? 'admin'
    : path.includes('settings') ? 'settings'
    : path.includes('projects') ? 'projects'
    : path.includes('blog') ? 'blog'
    : 'home';

  // Initialize shared components
  if (window.Components) Components.init();

  // Initialize page-specific logic
  switch (page) {
    case 'home':
      if (window.Home) await Home.init();
      break;
    case 'projects':
      if (window.Archive) await Archive.init('projects');
      break;
    case 'blog':
      if (window.Archive) await Archive.init('blog');
      break;
    case 'admin':
      if (window.Admin) Admin.init();
      break;
    case 'settings':
      if (window.Settings) Settings.init();
      break;
  }

  // Initialize scroll reveal animations
  initScrollReveal();
});

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
}
