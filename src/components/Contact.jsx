import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Send,
  Twitter,
  Linkedin,
  Instagram,
  Facebook
} from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    userType: 'mentee'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form after submission
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      userType: 'mentee'
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hello@studybridge.com",
      link: "mailto:hello@studybridge.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: MapPin,
      label: "Address",
      value: "123 Innovation St, San Francisco, CA 94102",
      link: "#"
    },
    {
      icon: MessageSquare,
      label: "Live Chat",
      value: "Available 24/7",
      link: "#"
    }
  ];

  const socialLinks = [
    { icon: Twitter, link: "#", label: "Twitter" },
    { icon: Linkedin, link: "#", label: "LinkedIn" },
    { icon: Instagram, link: "#", label: "Instagram" },
    { icon: Facebook, link: "#", label: "Facebook" }
  ];

  const quickLinks = [
    { label: "WhatsApp Support", link: "#", badge: "Quick Response" },
    { label: "Telegram Channel", link: "#", badge: "Updates" },
    { label: "Discord Community", link: "#", badge: "Chat with Students" },
    { label: "Student Forum", link: "#", badge: "Q&A" }
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Ready to start your study abroad journey? We're here to help every step of the way.
          </p>
        </motion.div>

        <div className="contact-content">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-form-container"
          >
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-header">
                <h3>Send us a message</h3>
                <p>We'll get back to you within 24 hours</p>
              </div>

              <div className="form-group">
                <label htmlFor="userType">I am a:</label>
                <select
                  id="userType"
                  name="userType"
                  value={formData.userType}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="mentee">Aspiring Student (Looking for mentorship)</option>
                  <option value="mentor">Current Student (Want to become a mentor)</option>
                  <option value="university">University Representative</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name*</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address*</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject*</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="What's this about?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message*</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className="form-textarea"
                  rows="5"
                  placeholder="Tell us more about how we can help you..."
                ></textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="form-submit"
              >
                <Send size={18} />
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-info-container"
          >
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>Multiple ways to reach us for support and inquiries</p>

              <div className="contact-details">
                {contactInfo.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <motion.a
                      key={index}
                      href={item.link}
                      whileHover={{ x: 5 }}
                      className="contact-item"
                    >
                      <div className="contact-icon">
                        <IconComponent size={20} />
                      </div>
                      <div className="contact-text">
                        <span className="contact-label">{item.label}</span>
                        <span className="contact-value">{item.value}</span>
                      </div>
                    </motion.a>
                  );
                })}
              </div>

              <div className="social-links">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  {socialLinks.map((social, index) => {
                    const IconComponent = social.icon;
                    return (
                      <motion.a
                        key={index}
                        href={social.link}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="social-link"
                        aria-label={social.label}
                      >
                        <IconComponent size={20} />
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              <div className="quick-links">
                <h4>Quick Support</h4>
                <div className="quick-links-list">
                  {quickLinks.map((link, index) => (
                    <motion.a
                      key={index}
                      href={link.link}
                      whileHover={{ x: 5 }}
                      className="quick-link"
                    >
                      <span className="quick-link-text">{link.label}</span>
                      <span className="quick-link-badge">{link.badge}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            <div className="contact-hours">
              <h4>Support Hours</h4>
              <div className="hours-list">
                <div className="hours-item">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM PST</span>
                </div>
                <div className="hours-item">
                  <span>Saturday</span>
                  <span>10:00 AM - 4:00 PM PST</span>
                </div>
                <div className="hours-item">
                  <span>Sunday</span>
                  <span>Emergency support only</span>
                </div>
              </div>
              <p className="hours-note">
                For urgent matters, use our live chat or WhatsApp for faster response times.
              </p>
            </div>
          </motion.div>
        </div>

        {/* FAQ Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="contact-faq"
        >
          <h3>Need answers fast?</h3>
          <p>Check out our FAQ section for instant answers to common questions</p>
          <button className="faq-link-button">
            Browse FAQ
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;