import { motion } from 'framer-motion';
import { UserPlus, Search, MessageCircle, GraduationCap } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: UserPlus,
      title: "Sign Up",
      description: "Create your profile as either a mentor or mentee. Tell us about your academic goals, interests, and preferred destinations.",
      color: "blue"
    },
    {
      icon: Search,
      title: "Search & Match",
      description: "Browse mentors by country, university, course, or use our smart matching system to find the perfect mentor for your needs.",
      color: "green"
    },
    {
      icon: MessageCircle,
      title: "Connect & Chat",
      description: "Start conversations with your matched mentors. Get authentic insights, ask questions, and build meaningful connections.",
      color: "purple"
    },
    {
      icon: GraduationCap,
      title: "Learn & Apply",
      description: "Apply what you've learned with confidence. Get guidance on applications, visas, housing, and settling into your new academic journey.",
      color: "orange"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2 className="section-title">How StudyBridge Works</h2>
          <p className="section-subtitle">
            Your journey to studying abroad simplified in four easy steps
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="steps-container"
        >
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={index}
                variants={stepVariants}
                className={`step-card step-${step.color}`}
              >
                <div className="step-number">{index + 1}</div>
                <div className="step-icon">
                  <IconComponent size={32} />
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
                
                {/* Connection line to next step */}
                {index < steps.length - 1 && (
                  <div className="connection-line"></div>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="how-it-works-cta"
        >
          <div className="cta-content">
            <h3>Ready to start your journey?</h3>
            <p>Join thousands of students who have successfully connected through StudyBridge</p>
            <div className="cta-buttons">
              <button className="cta-primary">Find Your Mentor</button>
              <button className="cta-secondary">Become a Mentor</button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="process-visual"
        >
          <div className="visual-placeholder">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              alt="Students collaborating and learning together"
              className="process-image"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;