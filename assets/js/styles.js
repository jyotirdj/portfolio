// Dynamic CSS styles for animations and effects
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .card-hover, .timeline-item, .project-card {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .field-error {
            animation: slideIn 0.3s ease;
        }
        
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        #back-to-top {
            transition: opacity 0.3s ease;
        }
        
        #theme-toggle {
            transition: all 0.3s ease;
        }
        
        #theme-toggle:hover {
            transform: scale(1.1);
        }
        
        /* Light theme styles */
        .light-theme {
            --bg-primary: #ffffff;
            --bg-secondary: #f8fafc;
            --text-primary: #1e293b;
            --text-secondary: #64748b;
            --border-color: #e2e8f0;
        }
        
        .light-theme body {
            background-color: var(--bg-primary);
            color: var(--text-primary);
        }
        
        .light-theme nav {
            background-color: rgba(255, 255, 255, 0.8);
        }
        
        .light-theme .project-card,
        .light-theme .timeline-item {
            background-color: var(--bg-secondary);
            border-color: var(--border-color);
        }
        
        /* Dark theme styles */
        .dark-theme {
            --bg-primary: #0f172a;
            --bg-secondary: #1e293b;
            --text-primary: #e2e8f0;
            --text-secondary: #94a3b8;
            --border-color: #334155;
        }
        
        .dark-theme body {
            background-color: var(--bg-primary);
            color: var(--text-primary);
        }
        
        .dark-theme nav {
            background-color: rgba(2, 6, 23, 0.8);
        }
        
        .dark-theme .project-card,
        .dark-theme .timeline-item {
            background-color: var(--bg-secondary);
            border-color: var(--border-color);
        }
    `;
    document.head.appendChild(style);
}

// Initialize styles when DOM is loaded
document.addEventListener('DOMContentLoaded', addDynamicStyles);

