// Main JavaScript file - Portfolio Application
// Author: Ravikiran Jyoti
// Description: Modern Portfolio with interactive features

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize all components
    initMobileMenu();
    initSmoothScrolling();
    initScrollAnimations();
    initTypingAnimation();
    initFormValidation();
    initThemeToggle();
    initParticleEffect();
    initLoadingAnimation();
    initInteractiveElements();
}

// Export functions for use in other modules
window.PortfolioApp = {
    initializeApp,
    initMobileMenu,
    initSmoothScrolling,
    initScrollAnimations,
    initTypingAnimation,
    initFormValidation,
    initThemeToggle,
    initParticleEffect,
    initLoadingAnimation,
    initInteractiveElements
};

