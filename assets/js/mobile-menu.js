// Mobile Menu functionality
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = menuToggle.querySelector('i');
    
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        
        // Animate menu icon
        if (mobileMenu.classList.contains('hidden')) {
            menuIcon.className = 'fas fa-bars text-2xl';
        } else {
            menuIcon.className = 'fas fa-times text-2xl';
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
            mobileMenu.classList.add('hidden');
            menuIcon.className = 'fas fa-bars text-2xl';
        }
    });
}

