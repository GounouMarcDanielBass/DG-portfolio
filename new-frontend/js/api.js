const API_BASE = 'http://localhost:4000/api';

async function api(method, endpoint, body = null, formData = false) {
  const url = `${API_BASE}${endpoint}`;
  const opts = { method, headers: {} };

  if (formData && body instanceof FormData) {
    opts.body = body;
    // Don't set Content-Type — browser sets it with the boundary
  } else if (body) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }

  const res = await fetch(url, opts);
  if (!res.ok) {
    let msg = res.statusText;
    try {
      const data = await res.json();
      if (data.error) msg = data.error;
    } catch (_) {}
    throw new Error(msg);
  }
  return res.json();
}

// ---------- Projects ----------
const ProjectsAPI = {
  getAll: () => api('GET', '/projects'),
  getSingle: (id) => api('GET', `/projects/single/${id}`),
  create: (data) => api('POST', '/projects', data),
  update: (id, data) => api('PUT', `/projects/${id}`, data),
  delete: (id) => api('DELETE', `/projects/${id}`),
};

// ---------- Posts ----------
const PostsAPI = {
  getAll: () => api('GET', '/posts'),
  getBySlug: (slug) => api('GET', `/posts/${slug}`),
  getSingle: (id) => api('GET', `/posts/single/${id}`),
  create: (data) => api('POST', '/posts', data),
  update: (id, data) => api('PUT', `/posts/${id}`, data),
  delete: (id) => api('DELETE', `/posts/${id}`),
  like: (id) => api('POST', `/posts/${id}/like`),
};

// ---------- Comments ----------
const CommentsAPI = {
  getByPost: (postId) => api('GET', `/posts/${postId}/comments`),
  create: (postId, data) => api('POST', `/posts/${postId}/comments`, data),
};

// ---------- Specializations ----------
const SpecsAPI = {
  getAll: () => api('GET', '/specializations'),
  getWithStats: () => api('GET', '/specializations/stats'),
  create: (data) => api('POST', '/specializations', data),
  update: (id, data) => api('PUT', `/specializations/${id}`, data),
  delete: (id) => api('DELETE', `/specializations/${id}`),
};

// ---------- Profiles ----------
const ProfilesAPI = {
  getById: (id) => api('GET', `/profiles/${id}`),
  update: (id, data) => api('PUT', `/profiles/${id}`, data),
};

// ---------- Upload ----------
const UploadAPI = {
  image: (file) => {
    const fd = new FormData();
    fd.append('image', file);
    return api('POST', '/upload', fd, true);
  },
};

window.API = {
  ProjectsAPI,
  PostsAPI,
  CommentsAPI,
  SpecsAPI,
  ProfilesAPI,
  UploadAPI,
};

window.ProjectsAPI = ProjectsAPI;
window.PostsAPI = PostsAPI;
window.CommentsAPI = CommentsAPI;
window.SpecsAPI = SpecsAPI;
window.ProfilesAPI = ProfilesAPI;
window.UploadAPI = UploadAPI;
