/**
 * Dynamic Blog Loading for Marc Daniel's Portfolio
 * Targets the #blog-posts-container element
 */

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust port if needed

async function fetchBlogPosts() {
    const container = document.getElementById('blog-posts-container');
    if (!container) return;

    try {
        const response = await fetch(`${API_BASE_URL}/posts`);
        if (!response.ok) throw new Error('Failed to fetch posts');
        
        const posts = await response.json();
        if (posts.length === 0) return;

        // Clear existing static items
        container.innerHTML = '';

        posts.forEach(post => {
            const date = new Date(post.created_at);
            const day = date.getDate();
            const month = date.toLocaleString('default', { month: 'short' });
            const year = date.getFullYear();

            const postHtml = `
                <div class="blog-style-one mb-30 col-xl-4 col-md-6">
                    <div class="item">
                        <div class="thumb">
                            <a href="blog-single-with-sidebar.html?slug=${post.slug}">
                                <img src="${post.image_url || 'assets/img/blog/v1.jpg'}" alt="${post.title}">
                            </a>
                            <div class="inner-date">
                                <strong>${day}</strong> ${month}, ${year}
                            </div>
                        </div>
                        <div class="info">
                            <h4>
                                <a href="blog-single-with-sidebar.html?slug=${post.slug}">${post.title}</a>
                            </h4>
                            <div class="meta">
                                <ul>
                                    <li>
                                        <a href="#">${post.author || 'Marc Daniel'}</a>
                                    </li>
                                    <li>
                                        <a href="#">${post.likes_count || 0} Likes</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', postHtml);
        });
    } catch (error) {
        console.error('Error loading dynamic blog posts:', error);
        // Keep static items as fallback if any error occurs
    }
}

document.addEventListener('DOMContentLoaded', fetchBlogPosts);
