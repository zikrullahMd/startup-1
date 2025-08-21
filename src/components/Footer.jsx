import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin,
  Twitter,
  Linkedin,
  Instagram,
  Facebook,
  ArrowUp
} from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "How it Works", href: "#how-it-works" },
    { name: "Features", href: "#features" },
    { name: "Mentors", href: "#mentors" },
    { name: "Contact", href: "#contact" }
  ];

  const supportLinks = [
    { name: "Help Center", href: "#" },
    { name: "FAQ", href: "#faq" },
    { name: "Safety Guidelines", href: "#" },
    { name: "Community Standards", href: "#" },
    { name: "Contact Support", href: "#contact" }
  ];

  const legalLinks = [
    { name: "Terms of Service", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Cookie Policy", href: "#" },
    { name: "Data Protection", href: "#" }
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="footer-section company-info"
          >
            <div className="footer-logo">
              <h3>Study<span className="highlight">Bridge</span></h3>
            </div>
            <p className="company-description">
              Bridging dreams with guidance. We connect aspiring international students 
              with current students abroad for authentic mentorship and real experiences.
            </p>
            
            <div className="contact-info">
              <div className="contact-item">
                <Mail size={16} />
                <span>hello@studybridge.com</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>San Francisco, CA</span>
              </div>
            </div>

            <div className="social-links">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="social-link"
                    aria-label={social.label}
                  >
                    <IconComponent size={18} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="footer-section"
          >
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="footer-link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="footer-section"
          >
            <h4 className="footer-title">Support</h4>
            <ul className="footer-links">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="footer-link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="footer-section"
          >
            <h4 className="footer-title">Legal</h4>
            <ul className="footer-links">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="footer-link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="footer-section newsletter"
          >
            <h4 className="footer-title">Stay Updated</h4>
            <p>Subscribe to get the latest updates, tips, and success stories.</p>
            
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-button">
                Subscribe
              </button>
            </form>
            
            <p className="newsletter-note">
              Get weekly insights and success stories delivered to your inbox.
            </p>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="footer-bottom"
        >
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; 2024 StudyBridge. All rights reserved.</p>
              <p className="tagline">
                Empowering students worldwide through authentic peer mentorship.
              </p>
            </div>

            <div className="footer-badges">
              <div className="badge">
                <span className="badge-text">Trusted by</span>
                <span className="badge-number">10,000+</span>
                <span className="badge-label">Students</span>
              </div>
              <div className="badge">
                <span className="badge-text">Mentors from</span>
                <span className="badge-number">200+</span>
                <span className="badge-label">Universities</span>
              </div>
              <div className="badge">
                <span className="badge-text">Active in</span>
                <span className="badge-number">50+</span>
                <span className="badge-label">Countries</span>
              </div>
            </div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="scroll-to-top"
              aria-label="Scroll to top"
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </motion.div>

        {/* Additional Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="footer-extra"
        >
          <div className="extra-info">
            <div className="info-item">
              <strong>For Students:</strong> Free mentorship connections, premium features available
            </div>
            <div className="info-item">
              <strong>For Universities:</strong> Partner with us to enhance student support
            </div>
            <div className="info-item">
              <strong>For Mentors:</strong> Earn recognition, certificates, and networking opportunities
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;