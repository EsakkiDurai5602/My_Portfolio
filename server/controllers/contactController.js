const Contact = require('../models/Contact');

// Helper to escape HTML to prevent XSS (cross-site scripting)
const sanitizeInput = (str) => {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

exports.submitContactForm = async (req, res) => {
  try {
    let { name, email, message } = req.body;

    // Validate presence
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all fields (name, email, message).'
      });
    }

    // Sanitize input
    name = sanitizeInput(name.trim());
    email = email.trim().toLowerCase();
    message = sanitizeInput(message.trim());

    // Validation checks
    if (name.length < 2 || name.length > 50) {
      return res.status(400).json({
        success: false,
        message: 'Name must be between 2 and 50 characters.'
      });
    }

    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    if (message.length < 10 || message.length > 1500) {
      return res.status(400).json({
        success: false,
        message: 'Message must be between 10 and 1500 characters.'
      });
    }

    // Create and save database record
    const newContact = new Contact({
      name,
      email,
      message
    });

    await newContact.save();

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been saved. I will respond as soon as possible.'
    });

  } catch (error) {
    console.error('Contact submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong on our end. Please try again later.'
    });
  }
};
