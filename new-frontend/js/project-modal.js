document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('projectSingleModal');
  if (!modal) return;

  modal.addEventListener('show.bs.modal', function(event) {
    const trigger = event.relatedTarget;
    const body = document.getElementById('project-modal-body');
    if (!body) return;

    const title = trigger.dataset.title || '';
    const category = trigger.dataset.category || '';
    const image = trigger.dataset.image || '';
    const desc = trigger.dataset.desc || '';
    const tech = trigger.dataset.tech || '';
    const live = trigger.dataset.live || '#';
    const github = trigger.dataset.github || '#';

    function esc(str) { const d = document.createElement('div'); d.textContent = str; return d.innerHTML; }

    body.innerHTML = `
      <div style="padding:1.5rem">
        ${image ? `<img src="${esc(image)}" alt="${esc(title)}" style="width:100%;max-height:400px;object-fit:cover;border-radius:var(--radius-md);margin-bottom:1.5rem">` : ''}
        <span class="badge-accent">${esc(category)}</span>
        <h2 style="font-family:var(--font-display);margin:0.5rem 0">${esc(title)}</h2>
        <p style="color:var(--text-secondary);line-height:1.8;margin-bottom:1.5rem">${esc(desc)}</p>
        <div class="tech-tags" style="gap:0.5rem;margin-bottom:1.5rem">
          ${tech.split(',').map(t => `<span class="tech-tag">${esc(t.trim())}</span>`).join('')}
        </div>
        <div style="display:flex;gap:1rem">
          ${live && live !== '#' ? `<a href="${esc(live)}" target="_blank" class="btn btn-sm btn-primary">Live Demo &rarr;</a>` : ''}
          ${github && github !== '#' ? `<a href="${esc(github)}" target="_blank" class="btn btn-sm btn-ghost">GitHub</a>` : ''}
        </div>
      </div>
    `;
  });
});
