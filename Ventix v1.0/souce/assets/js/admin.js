const API_BASE = 'http://localhost:4000/api';

document.addEventListener('DOMContentLoaded', () => {
    // Check auth status from auth.js if needed
    // Assuming auth logic handles the redirect if not admin

    fetchProjects();
    fetchBlogs();

    document.getElementById('project-form').addEventListener('submit', handleProjectSubmit);
    document.getElementById('blog-form').addEventListener('submit', handleBlogSubmit);
});

// --- API Calls ---
async function uploadImage(fileInput) {
    const file = fileInput.files[0];
    if (!file) throw new Error('No file selected');

    const formData = new FormData();
    formData.append('image', file);

    const res = await fetch(`${API_BASE}/upload`, {
        method: 'POST',
        body: formData
    });

    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to upload image');
    }

    const data = await res.json();
    return data.imageUrl; // Returns the public URL from Supabase
}

// --- PROJECTS ---
async function fetchProjects() {
    try {
        const res = await fetch(`${API_BASE}/projects`);
        const projects = await res.json();
        const tbody = document.getElementById('projects-table-body');
        tbody.innerHTML = '';

        projects.forEach(p => {
            tbody.innerHTML += `
                <tr>
                    <td><img src="${p.image_url}" class="thumbnail-img" alt="${p.title}"></td>
                    <td>${p.title}</td>
                    <td>${p.category}</td>
                    <td>
                        <button class="btn btn-sm btn-danger" onclick="deleteProject(${p.id})">Delete</button>
                    </td>
                </tr>
            `;
        });
    } catch (err) {
        console.error('Error fetching projects:', err);
    }
}

async function handleProjectSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('btn-save-project');
    const originalText = btn.innerText;
    btn.innerText = 'Uploading...';
    btn.disabled = true;

    try {
        const imageUrl = await uploadImage(document.getElementById('p-image'));
        btn.innerText = 'Saving...';

        const projectData = {
            title: document.getElementById('p-title').value,
            category: document.getElementById('p-category').value,
            description: document.getElementById('p-desc').value,
            project_url: document.getElementById('p-url').value,
            tech_stack: document.getElementById('p-tech').value,
            image_url: imageUrl
        };

        const res = await fetch(`${API_BASE}/projects`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(projectData)
        });

        if (res.ok) {
            alert('Project saved successfully!');
            document.getElementById('project-form').reset();
            $('#projectModal').modal('hide');
            fetchProjects();
        } else {
            const err = await res.json();
            throw new Error(err.error);
        }
    } catch (err) {
        alert(`Error: ${err.message}`);
    } finally {
        btn.innerText = originalText;
        btn.disabled = false;
    }
}

async function deleteProject(id) {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
        const res = await fetch(`${API_BASE}/projects/${id}`, { method: 'DELETE' });
        if (res.ok) {
            fetchProjects();
        } else {
            alert('Failed to delete project');
        }
    } catch (err) {
        console.error('Error deleting project', err);
    }
}

// --- BLOG POSTS ---
async function fetchBlogs() {
    try {
        const res = await fetch(`${API_BASE}/posts`);
        const posts = await res.json();
        const tbody = document.getElementById('posts-table-body');
        tbody.innerHTML = '';

        posts.forEach(p => {
            const date = new Date(p.created_at).toLocaleDateString();
            tbody.innerHTML += `
                <tr>
                    <td><img src="${p.image_url}" class="thumbnail-img" alt="${p.title}"></td>
                    <td>${p.title}</td>
                    <td>${date}</td>
                    <td>
                        <button class="btn btn-sm btn-danger" onclick="deleteBlog(${p.id})">Delete</button>
                    </td>
                </tr>
            `;
        });
    } catch (err) {
        console.error('Error fetching posts:', err);
    }
}

async function handleBlogSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('btn-save-blog');
    const originalText = btn.innerText;
    btn.innerText = 'Uploading...';
    btn.disabled = true;

    try {
        const imageUrl = await uploadImage(document.getElementById('b-image'));
        btn.innerText = 'Publishing...';

        const postData = {
            title: document.getElementById('b-title').value,
            slug: document.getElementById('b-slug').value,
            category: document.getElementById('b-category').value,
            excerpt: document.getElementById('b-excerpt').value,
            content: document.getElementById('b-content').value,
            author: 'Marc Daniel G.',
            image_url: imageUrl
        };

        const res = await fetch(`${API_BASE}/posts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(postData)
        });

        if (res.ok) {
            alert('Post published successfully!');
            document.getElementById('blog-form').reset();
            $('#blogModal').modal('hide');
            fetchBlogs();
        } else {
            const err = await res.json();
            throw new Error(err.error);
        }
    } catch (err) {
        alert(`Error: ${err.message}`);
    } finally {
        btn.innerText = originalText;
        btn.disabled = false;
    }
}

async function deleteBlog(id) {
    if (!confirm('Are you sure you want to delete this post?')) return;
    try {
        const res = await fetch(`${API_BASE}/posts/${id}`, { method: 'DELETE' });
        if (res.ok) {
            fetchBlogs();
        } else {
            alert('Failed to delete post');
        }
    } catch (err) {
        console.error('Error deleting post', err);
    }
}
