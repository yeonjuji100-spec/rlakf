document.addEventListener('DOMContentLoaded', () => {
    // Determine the current page
    const currentPath = window.location.pathname;
    const menuLinks = document.querySelectorAll('.sidebar-menu a');
    
    menuLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Simple matching logic
        if (currentPath.includes(href) && href !== '/') {
            link.classList.add('active');
        } else if (currentPath.endsWith('/') && href === 'index.html') {
            link.classList.add('active');
        } else if (currentPath.endsWith('index.html') && href === 'index.html') {
            link.classList.add('active');
        }
    });

    // Navbar Toggle Logic (Mobile)
    const navbarMenu = document.querySelector('.navbar-menu');
    const toggleBtn = document.getElementById('sidebar-toggle');
    
    if (toggleBtn && navbarMenu) {
        toggleBtn.addEventListener('click', () => {
            navbarMenu.classList.toggle('active');
        });
    }
});
