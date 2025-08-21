import { motion } from 'framer-motion';
import { ArrowRight, Users, Globe, BookOpen } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-text"
        >
          <h1 className="hero-title">
            Study<span className="highlight">Bridge</span>
          </h1>
          <p className="hero-tagline">
            Bridging dreams with guidance – Connect with students abroad who've been in your shoes.
          </p>
          <p className="hero-description">
            We empower aspiring international students by connecting them with current students worldwide 
            for authentic mentorship, real experiences, and practical guidance.
          </p>
          
          <div className="hero-cta">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cta-primary"
            >
              <Users className="cta-icon" />
              Find a Mentor
              <ArrowRight className="cta-arrow" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cta-secondary"
            >
              <BookOpen className="cta-icon" />
              Become a Mentor
            </motion.button>
          </div>
          
          <div className="hero-stats">
            <div className="stat">
              <Globe className="stat-icon" />
              <div className="stat-text">
                <span className="stat-number">50+</span>
                <span className="stat-label">Countries</span>
              </div>
            </div>
            <div className="stat">
              <Users className="stat-icon" />
              <div className="stat-text">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Students Connected</span>
              </div>
            </div>
            <div className="stat">
              <BookOpen className="stat-icon" />
              <div className="stat-text">
                <span className="stat-number">200+</span>
                <span className="stat-label">Universities</span>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-visual"
        >
          <div className="hero-image-placeholder">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
              alt="Students studying abroad"
              className="hero-image"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;