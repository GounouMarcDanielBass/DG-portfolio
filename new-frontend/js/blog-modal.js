document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('blogSingleModal');
  if (!modal) return;
  let currentPostId = null;

  modal.addEventListener('show.bs.modal', async event => {
    const trigger = event.relatedTarget;
    currentPostId = trigger.dataset.id;

    document.getElementById('blog-modal-title').textContent = trigger.dataset.title || '';

    const metaHtml = `
      <span><i class="far fa-user"></i> ${trigger.dataset.author || ''}</span>
      <span><i class="far fa-calendar"></i> ${trigger.dataset.date || ''}</span>
      <span><i class="far fa-heart"></i> ${trigger.dataset.likes || 0} likes</span>
    `;
    document.getElementById('blog-modal-meta').innerHTML = metaHtml;

    const img = document.getElementById('blog-modal-image');
    if (img) img.src = trigger.dataset.image || '';

    document.getElementById('b-modal-like-count').textContent = trigger.dataset.likes || '0';
    document.getElementById('blog-modal-content').innerHTML = trigger.dataset.content || '';

    // Load comments
    await loadComments(currentPostId);

    // Auth gate for comments
    if (window.sbClient) {
      const { data } = await sbClient.auth.getSession();
      if (data?.session) {
        document.getElementById('comment-form').style.display = 'block';
        document.getElementById('comment-auth-gate').style.display = 'none';
      } else {
        document.getElementById('comment-form').style.display = 'none';
        document.getElementById('comment-auth-gate').style.display = 'block';
      }
    }
  });

  // Submit comment
  const submitBtn = document.getElementById('btn-submit-comment');
  if (submitBtn) {
    submitBtn.addEventListener('click', async () => {
      const textarea = document.getElementById('c-text');
      if (!textarea || !textarea.value.trim()) return;
      try {
        const { data } = await sbClient.auth.getSession();
        const sess = data?.session;
        await CommentsAPI.create(currentPostId, {
          author_name: sess.user.user_metadata?.full_name || sess.user.email,
          content: textarea.value.trim(),
          user_id: sess.user.id
        });
        textarea.value = '';
        await loadComments(currentPostId);
      } catch (err) {
        console.error('Failed to post comment:', err);
      }
    });
  }

  // Like button
  const likeBtn = document.getElementById('b-modal-like');
  if (likeBtn) {
    likeBtn.addEventListener('click', async () => {
      if (!currentPostId) return;
      try {
        const res = await PostsAPI.like(currentPostId);
        const countEl = document.getElementById('b-modal-like-count');
        if (countEl) countEl.textContent = res.new_count;
        likeBtn.classList.toggle('btn-primary');
      } catch (e) {
        console.error('Failed to like post:', e);
      }
    });
  }

  async function loadComments(postId) {
    const comments = await CommentsAPI.getByPost(postId);
    const list = document.getElementById('b-modal-comments-list');
    const countEl = document.getElementById('b-modal-comments-count');
    if (countEl) countEl.textContent = comments.length;

    if (!comments.length) {
      list.innerHTML = '<p style="font-size:0.85rem;color:var(--text-muted)">No comments yet. Be the first!</p>';
    } else {
      function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
      list.innerHTML = comments.map(c => `
        <div style="padding:0.6rem 0;border-bottom:1px solid var(--glass-border)">
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted);margin-bottom:0.25rem">
            <strong>${esc(c.user_name)}</strong>
            <span>${new Date(c.created_at).toLocaleDateString()}</span>
          </div>
          <p style="font-size:0.85rem;color:var(--text-secondary)">${esc(c.content)}</p>
        </div>
      `).join('');
    }
  }
});
