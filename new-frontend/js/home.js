const Home = {
  async init() {
    await this.renderServiceCards();
    await this.renderProjectsPreview();
    this.renderTestimonials();
    this.renderTechMarquee();
    await this.renderBlogPreview();
  },

  esc(str) {
    if (!str) return '';
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  },

  /* ----- Services ----- */

  async renderServiceCards() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;

    grid.innerHTML = '<div class="spinner-ring"></div>';

    try {
      const specs = await SpecsAPI.getWithStats();

      grid.innerHTML = specs.map((spec) => `
        <div class="glass-card service-card hover-lift reveal" data-category="${this.esc(spec.slug)}">
          <div class="service-icon-wrap">
            <i class="${this.esc(spec.icon)}"></i>
          </div>
          <h3>${this.esc(spec.title)}</h3>
          <p class="service-desc">${this.esc(spec.description)}</p>
          <span class="badge-count">${spec.count} Project${spec.count !== 1 ? 's' : ''}</span>
        </div>
      `).join('');

      grid.querySelectorAll('.service-card').forEach((card) => {
        card.addEventListener('click', () => {
          const cat = card.getAttribute('data-category');
          window.location.href = `projects.html?category=${encodeURIComponent(cat || '')}`;
        });
      });
    } catch (err) {
      grid.innerHTML = `<p class="error-text">Failed to load services: ${this.esc(err.message)}</p>`;
    }
  },

  /* ----- Projects Preview ----- */

  async renderProjectsPreview() {
    const grid = document.getElementById('projects-preview-grid');
    if (!grid) return;

    grid.innerHTML = '<div class="spinner-ring"></div>';

    try {
      const projects = await ProjectsAPI.getAll();
      const latest = projects.slice(0, 3);

      grid.innerHTML = latest.map((p) => `
        <div
          class="glass-card project-card hover-lift reveal"
          data-target="#projectSingleModal"
          data-title="${this.esc(p.title)}"
          data-category="${this.esc(p.category)}"
          data-image="${this.esc(p.image_url)}"
          data-desc="${this.esc(p.description)}"
          data-tech="${this.esc(Array.isArray(p.tech_stack) ? p.tech_stack.join(',') : (p.tech_stack || ''))}"
          data-live="${this.esc(p.project_url || '')}"
          data-github="${this.esc(p.github_url || '')}"
        >
          <div class="project-thumb">
            <img src="${this.esc(p.image_url)}" alt="${this.esc(p.title)}" loading="lazy" />
          </div>
          <div class="project-body">
            <span class="badge-accent">${this.esc(p.category)}</span>
            <h3>${this.esc(p.title)}</h3>
            <div class="tech-tags">
              ${(Array.isArray(p.tech_stack) ? p.tech_stack : (p.tech_stack || '').split(',').filter(Boolean)).slice(0, 3).map((t) => `<span class="tech-tag">${this.esc(t.trim())}</span>`).join('')}
            </div>
          </div>
        </div>
      `).join('');
    } catch (err) {
      grid.innerHTML = `<p class="error-text">Failed to load projects: ${this.esc(err.message)}</p>`;
    }
  },

  /* ----- Testimonials ----- */

  renderTestimonials() {
    const wrapper = document.getElementById('testimonial-swiper-wrapper');
    if (!wrapper) return;

    const testimonials = [
      {
        name: 'Arnaud D.',
        role: 'Tech Lead, StartupInc',
        quote: 'Marc Daniel developed an incredibly responsive MVP for our e-commerce platform using Flutter and Node.js. His attention to detail and ability to deliver under tight deadlines was remarkable.',
        initials: 'AD',
      },
      {
        name: 'Michelle N.',
        role: 'Project Manager',
        quote: 'The AERIS air quality monitoring system he built is phenomenal. He took a complex IoT problem and delivered a clean, user-friendly solution with real-time data visualization.',
        initials: 'MN',
      },
      {
        name: 'Cedric B.',
        role: 'Data Scientist',
        quote: 'Marc is an exceptionally fast learner. I assigned him to implement a complex Python data pipeline for our machine learning dataset, and he delivered clean, fully documented, and robust code in record time.',
        initials: 'CB',
      },
    ];

    wrapper.innerHTML = testimonials
      .map(
        (t) => `
      <div class="swiper-slide">
        <div class="glass-card testimonial-card">
          <div class="testimonial-avatar">
            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(t.initials)}&background=6c63ff&color=fff&size=64" alt="${this.esc(t.name)}" width="64" height="64" />
          </div>
          <blockquote class="testimonial-quote">"${this.esc(t.quote)}"</blockquote>
          <div class="testimonial-info">
            <strong>${this.esc(t.name)}</strong>
            <span class="testimonial-role">${this.esc(t.role)}</span>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    if (typeof Swiper !== 'undefined') {
      new Swiper('.testimonial-slider', {
        loop: true,
        autoplay: { delay: 5000 },
        pagination: { el: '.swiper-pagination', clickable: true },
      });
    }
  },

  /* ----- Tech Marquee ----- */

  renderTechMarquee() {
    const track = document.getElementById('tech-marquee-track');
    if (!track) return;

    const techs = [
      { name: 'Flutter', icon: 'flutter/flutter-original.svg' },
      { name: 'React', icon: 'react/react-original.svg' },
      { name: 'Node.js', icon: 'nodejs/nodejs-original.svg' },
      { name: 'Python', icon: 'python/python-original.svg' },
      { name: 'MySQL', icon: 'mysql/mysql-original.svg' },
      { name: 'Supabase', icon: 'supabase/supabase-original.svg' },
      { name: 'Arduino', icon: 'arduino/arduino-original.svg' },
      { name: 'Docker', icon: 'docker/docker-original.svg' },
      { name: 'Firebase', icon: 'firebase/firebase-plain.svg' },
      { name: 'TailwindCSS', icon: 'tailwindcss/tailwindcss-original.svg' },
      { name: 'GitHub', icon: 'github/github-original.svg' },
      { name: 'AWS', icon: 'amazonwebservices/amazonwebservices-plain-wordmark.svg' },
    ];

    const items = techs
      .map(
        (t) => `
      <div class="tech-item">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${t.icon}"
          alt="${this.esc(t.name)}"
          width="48"
          height="48"
        />
        <span>${this.esc(t.name)}</span>
      </div>
    `
      )
      .join('');

    // Duplicate for seamless infinite scroll
    track.innerHTML = items + items;
  },

  /* ----- Blog Preview ----- */

  async renderBlogPreview() {
    const grid = document.getElementById('blog-preview-grid');
    if (!grid) return;

    grid.innerHTML = '<div class="spinner-ring"></div>';

    try {
      const posts = await PostsAPI.getAll();
      const latest = posts.slice(0, 3);

      grid.innerHTML = latest.map((p) => {
        const date = p.created_at ? new Date(p.created_at) : new Date();
        const day = date.getDate();
        const month = date.toLocaleString('en', { month: 'short' }).toUpperCase();
        const tech = Array.isArray(p.tech_stack)
          ? p.tech_stack.join(',')
          : p.tech_stack || '';

        return `
          <div
            class="glass-card blog-card hover-lift reveal"
            data-target="#blogSingleModal"
            data-id="${p.id}"
            data-title="${this.esc(p.title)}"
            data-date="${this.esc(date.toISOString())}"
            data-author="${this.esc(p.author || '')}"
            data-likes="${p.likes_count || 0}"
            data-image="${this.esc(p.image_url || '')}"
            data-content="${this.esc(p.content || '')}"
            data-excerpt="${this.esc(p.excerpt || '')}"
          >
            <div class="blog-thumb">
              <img src="${this.esc(p.image_url)}" alt="${this.esc(p.title)}" loading="lazy" />
              <div class="blog-date-badge">
                <span class="blog-day">${day}</span>
                <span class="blog-month">${month}</span>
              </div>
            </div>
            <div class="blog-body">
              <span class="badge-accent">${this.esc(p.category)}</span>
              <h3>${this.esc(p.title)}</h3>
              <p class="blog-excerpt">${this.esc(p.excerpt)}</p>
              <div class="blog-meta">
                <span class="blog-author">${this.esc(p.author)}</span>
                <span class="blog-likes">
                  <i class="fas fa-heart"></i> ${p.likes_count || 0}
                </span>
              </div>
            </div>
          </div>
        `;
      }).join('');
    } catch (err) {
      grid.innerHTML = `<p class="error-text">Failed to load blog posts: ${this.esc(err.message)}</p>`;
    }
  },
};

window.Home = Home;
