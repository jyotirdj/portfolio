# Modern Portfolio - Ravikiran Jyoti

A modern, responsive portfolio website built with HTML, CSS, JavaScript, and Tailwind CSS.

## Features

- 🎨 **Modern Design**: Clean, professional design with dark theme
- 📱 **Responsive**: Fully responsive design for all devices
- ⚡ **Interactive**: Smooth animations and transitions
- 🌙 **Theme Toggle**: Dark/Light theme switcher
- 📧 **Contact Form**: Working contact form with email integration
- 🎯 **Smooth Scrolling**: Enhanced navigation experience
- ✨ **Animations**: Scroll-triggered animations and effects
- 🎭 **Particle Effects**: Subtle background particle animation

## Project Structure

```
Modern-Portfolio/
├── Images/
│   ├── Background image 1.png
│   ├── BackGround image.jpeg
│   ├── fevicon.png
│   ├── Ravikiran_Jyoti_resume1.pdf
│   └── Ravikiran1.jpg
├── js/
│   ├── main.js                 # Main application entry point
│   ├── mobile-menu.js          # Mobile menu functionality
│   ├── smooth-scroll.js        # Smooth scrolling navigation
│   ├── scroll-animations.js    # Scroll-triggered animations
│   ├── typing-animation.js     # Typing animation for hero section
│   ├── form-validation.js      # Contact form validation and submission
│   ├── theme-toggle.js         # Dark/Light theme toggle
│   ├── particle-effect.js      # Background particle animation
│   ├── loading-animation.js    # Page loading animation
│   ├── interactive-elements.js # Interactive hover effects
│   ├── styles.js               # Dynamic CSS styles
│   └── email-config.js         # EmailJS configuration
├── index.html                  # Main HTML file
└── README.md                   # This file
```

## Setup Instructions

### 1. EmailJS Configuration

To enable the contact form to send emails directly to your inbox:

1. **Sign up for EmailJS**: Go to [https://www.emailjs.com/](https://www.emailjs.com/) and create a free account

2. **Create an Email Service**:
   - Go to Email Services and add your email provider (Gmail, Outlook, etc.)
   - Follow the setup instructions for your email provider

3. **Create an Email Template**:
   - Go to Email Templates and create a new template
   - Use these template variables:
     ```
     From: {{from_name}} <{{from_email}}>
     Subject: {{subject}}
     Message: {{message}}
     ```

4. **Get Your Credentials**:
   - Go to Account > API Keys to get your Public Key
   - Note your Service ID and Template ID

5. **Update Configuration**:
   - Open `js/email-config.js`
   - Replace the placeholder values:
     ```javascript
     const EMAIL_CONFIG = {
         PUBLIC_KEY: "your_actual_public_key",
         SERVICE_ID: "your_actual_service_id", 
         TEMPLATE_ID: "your_actual_template_id",
         TO_EMAIL: "ravikiranjyoti2000@gmail.com"
     };
     ```

### 2. Customization

#### Personal Information
- Update your name, title, and bio in `index.html`
- Replace profile images in the `Images/` folder
- Update social media links and contact information

#### Styling
- Modify colors in the Tailwind config section
- Update CSS custom properties in `js/styles.js`
- Customize animations and transitions

#### Content
- Update project descriptions and links
- Modify skills and experience sections
- Add or remove sections as needed

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom styles and animations
- **JavaScript (ES6+)**: Modern JavaScript features
- **Tailwind CSS**: Utility-first CSS framework
- **Font Awesome**: Icon library
- **EmailJS**: Email service integration

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Features

- Optimized images
- Lazy loading animations
- Throttled scroll events
- Efficient DOM manipulation
- Modular JavaScript architecture

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

**Ravikiran Jyoti**
- Email: ravikiranjyoti2000@gmail.com
- LinkedIn: [ravikiran-jyoti-5ba357251](https://www.linkedin.com/in/ravikiran-jyoti-5ba357251)
- GitHub: [jyotirdj](https://github.com/jyotirdj)
- LeetCode: [ravikiranjyoti2000](https://leetcode.com/u/ravikiranjyoti2000/)

---

Made with ❤️ and lots of ☕

