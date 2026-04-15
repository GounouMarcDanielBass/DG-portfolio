/**
 * Dynamic Blog Loading for Marc Daniel's Portfolio
 */

const API_BASE_URL = 'http://localhost:4000/api';

async function fetchBlogPosts() {
    console.log('Fetching blog posts...');
    const container = document.getElementById('blog-posts-container');
    if (!container) {
        console.warn('Blog container not found');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/posts`);
        console.log('Blog API response status:', response.status);
        if (!response.ok) throw new Error('Failed to fetch posts');
        
        const posts = await response.json();
        console.log('Posts loaded:', posts.length);
        if (posts.length === 0) return;

        // Clear existing static items
        container.innerHTML = '';

        // If on home page, limit to 3 items
        const isHome = document.body.classList.contains('home') || document.body.classList.contains('onepage-version');
        console.log('Is home/onepage (blog):', isHome);
        const displayPosts = isHome ? posts.slice(0, 3) : posts;

        displayPosts.forEach(post => {
            const dateObj = new Date(post.created_at);
            const day = dateObj.getDate();
            const month = dateObj.toLocaleString('default', { month: 'short' });
            const year = dateObj.getFullYear();
            const formattedDate = `${day} ${month}, ${year}`;

            // Handle category classes for Isotope filtering (if on archive page)
            const catClass = post.category ? post.category.toLowerCase().replace(/[\s/]/g, '-') : 'tech';

            // Escape quotes in content
            const safeContent = (post.content || '').replace(/"/g, '&quot;');

            const postHtml = `
                <div class="blog-style-one mb-30 col-xl-4 col-md-6 blog-item ${catClass}">
                    <div class="item">
                        <div class="thumb">
                            <a href="#" data-bs-toggle="modal" data-bs-target="#blogSingleModal"
                                data-title="${post.title}"
                                data-date="${formattedDate}"
                                data-author="${post.author || 'Marc Daniel'}"
                                data-likes="${post.likes_count || 0}"
                                data-image="${post.image_url}"
                                data-content="${safeContent}">
                                <img src="${post.image_url}" alt="${post.title}">
                            </a>
                            <div class="inner-date">
                                <strong>${day}</strong> ${month}, ${year}
                            </div>
                        </div>
                        <div class="info">
                            <h4>
                                <a href="#" data-bs-toggle="modal" data-bs-target="#blogSingleModal"
                                    data-title="${post.title}"
                                    data-date="${formattedDate}"
                                    data-author="${post.author || 'Marc Daniel'}"
                                    data-likes="${post.likes_count || 0}"
                                    data-image="${post.image_url}"
                                    data-content="${safeContent}">${post.title}</a>
                            </h4>
                            <div class="meta">
                                <ul>
                                    <li><a href="#"><i class="fas fa-user-circle"></i> ${post.author || 'Marc Daniel'}</a></li>
                                    <li><a href="#"><i class="fas fa-heart"></i> ${post.likes_count || 0} Likes</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', postHtml);
        });

        // Re-initialize Isotope if it exists on the page
        setTimeout(() => {
            if ($.fn.imagesLoaded && $.fn.isotope) {
                var $blogMasonry = $('.blog-masonry');
                $blogMasonry.imagesLoaded(function () {
                    $blogMasonry.isotope('reloadItems').isotope({ sortBy: 'original-order' });
                });
            }
        }, 500);

    } catch (error) {
        console.error('Error loading dynamic blog posts:', error);
    }
}

document.addEventListener('DOMContentLoaded', fetchBlogPosts);
