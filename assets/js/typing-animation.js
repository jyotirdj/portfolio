// Typing Animation functionality
function initTypingAnimation() {
    const textElement = document.querySelector('#home h1');
    const originalText = textElement.innerHTML;
    const nameSpan = textElement.querySelector('.gradient-text');
    const name = nameSpan.textContent;
    
    // Clear the text
    textElement.innerHTML = 'Hi, I\'m <span class="gradient-text"></span>';
    const typingSpan = textElement.querySelector('.gradient-text');
    
    let i = 0;
    const typeWriter = () => {
        if (i < name.length) {
            typingSpan.textContent += name.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        } else {
            // Add cursor blink effect
            typingSpan.innerHTML += '<span class="animate-pulse">|</span>';
        }
    };
    
    // Start typing animation after a short delay
    setTimeout(typeWriter, 1000);
}

