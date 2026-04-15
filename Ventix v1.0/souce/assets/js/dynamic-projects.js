/**
 * Dynamic Projects Loading for Marc Daniel's Portfolio
 */

const API_BASE_URL = 'http://localhost:4000/api';

async function fetchProjects() {
    console.log('Fetching projects...');
    const container = document.getElementById('projects-container');
    if (!container) {
        console.warn('Projects container not found on this page');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/projects`);
        console.log('Projects API response status:', response.status);
        if (!response.ok) throw new Error('Failed to fetch projects');
        
        const projects = await response.json();
        console.log('Projects loaded:', projects.length);
        if (projects.length === 0) return;

        // Clear existing static items
        container.innerHTML = '';

        // Check if we should limit items (Home or OnePage version)
        const isHome = document.body.classList.contains('home') || document.body.classList.contains('onepage-version');
        console.log('Is home/onepage:', isHome);
        const displayProjects = isHome ? projects.slice(0, 3) : projects;

        displayProjects.forEach(project => {
            const projectHtml = `
                <div class="col-lg-6 item-center mb-30 filter-item ${project.category.toLowerCase().replace(/[\s/]/g, '-')}">
                    <div class="portfolio-style-one">
                        <div class="thumb-zoom">
                            <img src="${project.image_url}" alt="${project.title}">
                        </div>
                        <div class="pf-item-info">
                            <div class="content-info">
                                <span>${project.category}</span>
                                <h2><a href="#" data-bs-toggle="modal" data-bs-target="#projectSingleModal" 
                                    data-title="${project.title}" 
                                    data-category="${project.category}" 
                                    data-image="${project.image_url}"
                                    data-desc="${project.description}"
                                    data-tech="${project.tech_stack || ''}"
                                    data-live="${project.project_url || '#'}" 
                                    data-github="#">${project.title}</a></h2>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', projectHtml);
        });
        
        // Re-initialize Isotope
        setTimeout(() => {
            if (window.jQuery && $.fn.imagesLoaded && $.fn.isotope) {
                var $gallery = $('.gallery-masonry');
                if ($gallery.length) {
                    $gallery.imagesLoaded(function () {
                        $gallery.isotope('reloadItems').isotope({ sortBy: 'original-order' });
                    });
                }
            }
        }, 500);

    } catch (error) {
        console.error('Error loading dynamic projects:', error);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Init Projects');
    fetchProjects();
});
