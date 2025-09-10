# EmailJS Setup Guide

## Quick Setup (5 minutes)

### Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

### Step 2: Add Email Service
1. In your EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions for your provider
5. Note down your **Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template:

```
From: {{from_name}} <{{from_email}}>
To: ravikiranjyoti2000@gmail.com
Subject: Portfolio Contact: {{subject}}

Message:
{{message}}

---
Sent from Portfolio Contact Form
```

4. Note down your **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key
1. Go to **Account** → **API Keys**
2. Copy your **Public Key** (e.g., `user_abc123def456`)

### Step 5: Update Configuration
1. Open `js/email-config.js`
2. Replace the placeholder values:

```javascript
const EMAIL_CONFIG = {
    PUBLIC_KEY: "your_actual_public_key_here",
    SERVICE_ID: "your_actual_service_id_here", 
    TEMPLATE_ID: "your_actual_template_id_here",
    TO_EMAIL: "ravikiranjyoti2000@gmail.com"
};
```

### Step 6: Test
1. Save the file
2. Refresh your portfolio website
3. Try sending a test message through the contact form

## Current Fallback Behavior

Until you set up EmailJS, the contact form will:
- Show a modal with the message details
- Allow you to copy the message to clipboard
- Provide instructions for EmailJS setup

## Troubleshooting

### "Failed to send message" Error
- Check if EmailJS credentials are correct
- Verify the template variables match exactly
- Ensure your email service is active

### Template Variables
Make sure your template uses these exact variable names:
- `{{from_name}}` - Sender's name
- `{{from_email}}` - Sender's email
- `{{subject}}` - Message subject
- `{{message}}` - Message content

### Free Tier Limits
- EmailJS free tier: 200 emails/month
- Perfect for portfolio contact forms
- Upgrade if you need more emails

## Need Help?

If you encounter any issues:
1. Check the browser console for error messages
2. Verify all credentials are correct
3. Test with a simple template first
4. Contact EmailJS support if needed

---

**Note**: The contact form will work perfectly once EmailJS is configured. Until then, it provides a helpful fallback that shows the message details.
