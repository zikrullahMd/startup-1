import { motion } from 'framer-motion';
import { Linkedin, Twitter, Mail, GraduationCap } from 'lucide-react';

const Team = () => {
  const founders = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Co-Founder & CEO",
      education: "MBA, Harvard Business School",
      background: "Former international student from Canada who studied at Harvard. Experienced the challenges of navigating study abroad processes firsthand.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80",
      linkedin: "#",
      twitter: "#",
      email: "sarah@studybridge.com"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Co-Founder & CTO",
      education: "MS Computer Science, MIT",
      background: "Tech entrepreneur and former international student from Singapore. Built multiple EdTech platforms and understands the power of peer-to-peer learning.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80",
      linkedin: "#",
      twitter: "#",
      email: "michael@studybridge.com"
    },
    {
      id: 3,
      name: "Dr. Elena Rodriguez",
      role: "Co-Founder & Head of Education",
      education: "PhD Education Psychology, Oxford",
      background: "Former academic advisor with 10+ years helping international students. Passionate about mentorship and cross-cultural education.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80",
      linkedin: "#",
      twitter: "#",
      email: "elena@studybridge.com"
    }
  ];

  const advisors = [
    {
      id: 1,
      name: "Prof. James Wilson",
      role: "Academic Advisor",
      affiliation: "Former Dean, University of Cambridge",
      expertise: "International Education Strategy"
    },
    {
      id: 2,
      name: "Lisa Park",
      role: "Industry Advisor",
      affiliation: "VP of Growth, Coursera",
      expertise: "EdTech Scale & Operations"
    },
    {
      id: 3,
      name: "David Kim",
      role: "Student Success Advisor",
      affiliation: "Director, International Student Services, Stanford",
      expertise: "Student Support Systems"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const memberVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="team-section" id="team">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">
            Passionate educators and former international students building the future of mentorship
          </p>
        </motion.div>

        {/* Founders Section */}
        <div className="founders-section">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="subsection-title"
          >
            Our Founders
          </motion.h3>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="founders-grid"
          >
            {founders.map((founder) => (
              <motion.div
                key={founder.id}
                variants={memberVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="founder-card"
              >
                <div className="founder-image-container">
                  <img 
                    src={founder.image} 
                    alt={founder.name}
                    className="founder-image"
                  />
                </div>
                
                <div className="founder-info">
                  <h4 className="founder-name">{founder.name}</h4>
                  <p className="founder-role">{founder.role}</p>
                  
                  <div className="founder-education">
                    <GraduationCap size={16} />
                    <span>{founder.education}</span>
                  </div>
                  
                  <p className="founder-background">{founder.background}</p>
                  
                  <div className="founder-social">
                    <a href={founder.linkedin} className="social-link linkedin">
                      <Linkedin size={18} />
                    </a>
                    <a href={founder.twitter} className="social-link twitter">
                      <Twitter size={18} />
                    </a>
                    <a href={`mailto:${founder.email}`} className="social-link email">
                      <Mail size={18} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Advisors Section */}
        <div className="advisors-section">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="subsection-title"
          >
            Our Advisors
          </motion.h3>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="advisors-grid"
          >
            {advisors.map((advisor) => (
              <motion.div
                key={advisor.id}
                variants={memberVariants}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="advisor-card"
              >
                <h4 className="advisor-name">{advisor.name}</h4>
                <p className="advisor-role">{advisor.role}</p>
                <p className="advisor-affiliation">{advisor.affiliation}</p>
                <div className="advisor-expertise">
                  <span className="expertise-label">Expertise:</span>
                  <span className="expertise-value">{advisor.expertise}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Team Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="team-values"
        >
          <h3>Our Values</h3>
          <div className="values-grid">
            <div className="value-item">
              <h4>Authenticity</h4>
              <p>We believe in real experiences over generic advice</p>
            </div>
            <div className="value-item">
              <h4>Accessibility</h4>
              <p>Quality mentorship should be available to everyone</p>
            </div>
            <div className="value-item">
              <h4>Community</h4>
              <p>Building lasting connections that extend beyond mentorship</p>
            </div>
            <div className="value-item">
              <h4>Empowerment</h4>
              <p>Giving students the confidence to pursue their dreams</p>
            </div>
          </div>
        </motion.div>

        {/* Join Our Team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="team-cta"
        >
          <h3>Want to join our mission?</h3>
          <p>We're always looking for passionate individuals who believe in the power of peer mentorship</p>
          <div className="cta-buttons">
            <button className="cta-primary">View Open Positions</button>
            <button className="cta-secondary">Contact Us</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;