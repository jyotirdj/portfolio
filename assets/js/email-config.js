// EmailJS Configuration
// Replace these values with your actual EmailJS credentials

const EMAIL_CONFIG = {
    // Get these from https://www.emailjs.com/
    PUBLIC_KEY: "YOUR_PUBLIC_KEY", // Replace with your EmailJS public key
    SERVICE_ID: "YOUR_SERVICE_ID", // Replace with your EmailJS service ID
    TEMPLATE_ID: "YOUR_TEMPLATE_ID", // Replace with your EmailJS template ID
    TO_EMAIL: "ravikiranjyoti2000@gmail.com" // Your email address
};

// Initialize EmailJS
function initEmailJS() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAIL_CONFIG.PUBLIC_KEY);
        console.log('EmailJS initialized successfully');
    } else {
        console.error('EmailJS library not loaded');
    }
}

// Export configuration
window.EMAIL_CONFIG = EMAIL_CONFIG;
window.initEmailJS = initEmailJS;

