import { motion } from 'framer-motion';
import { Target, Heart, Lightbulb, Users } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="about-section" id="about">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="about-content"
        >
          <motion.div variants={itemVariants} className="section-header">
            <h2 className="section-title">About StudyBridge</h2>
            <p className="section-subtitle">
              Connecting dreams with reality through authentic student mentorship
            </p>
          </motion.div>

          <div className="about-grid">
            <motion.div variants={itemVariants} className="about-card vision">
              <div className="card-icon">
                <Target />
              </div>
              <h3>Our Vision</h3>
              <p>
                We envision a world where every aspiring international student has access to 
                authentic guidance and support from peers who have successfully navigated the 
                same journey. No barriers, no intermediaries – just real students helping real students.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="about-card mission">
              <div className="card-icon">
                <Heart />
              </div>
              <h3>Our Mission</h3>
              <p>
                To empower students by making study abroad journeys easier through peer-to-peer 
                mentorship. We connect aspiring students with current students worldwide, fostering 
                a global community of support and shared experiences.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="about-card problem">
              <div className="card-icon">
                <Lightbulb />
              </div>
              <h3>The Problem</h3>
              <p>
                Too many students struggle with incomplete information, expensive consultancy fees, 
                and lack of authentic guidance. Traditional agencies often provide generic advice 
                without the personal touch of real student experiences.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="about-card solution">
              <div className="card-icon">
                <Users />
              </div>
              <h3>Our Solution</h3>
              <p>
                Real students helping students – not agents or consultants. Our platform connects 
                you directly with peers who understand your challenges, offering genuine insights, 
                practical tips, and emotional support throughout your journey.
              </p>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="about-cta">
            <p className="cta-text">
              Join thousands of students who have found their path through authentic peer mentorship.
            </p>
            <button className="cta-button">
              Start Your Journey
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;