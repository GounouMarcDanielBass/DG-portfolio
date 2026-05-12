
with open(r'f:\DG portfolio\Ventix v1.0\souce\projects.html', 'r', encoding='utf-8') as f:
    p = f.read()
with open(r'f:\DG portfolio\Ventix v1.0\souce\blog.html', 'r', encoding='utf-8') as f:
    b = f.read()

print('=== projects.html ===')
print('Has archive-breadcrumb:', 'archive-breadcrumb' in p)
print('Has filter-btn:', 'filter-btn' in p)
print('Has projects-container:', 'projects-container' in p)
print('Has projects-pagination:', 'projects-pagination' in p)
print('Has archive.css:', 'archive.css' in p)
print('Has dynamic-projects.js:', 'dynamic-projects.js' in p)
print()
print('=== blog.html ===')
print('Has archive-breadcrumb:', 'archive-breadcrumb' in b)
print('Has blog-filter-btn:', 'blog-filter-btn' in b)
print('Has blog-posts-container:', 'blog-posts-container' in b)
print('Has blog-pagination:', 'blog-pagination' in b)
print('Has archive.css:', 'archive.css' in b)
print('Has dynamic-blog.js:', 'dynamic-blog.js' in b)
