import { motion } from 'framer-motion';
import { 
  Shield, 
  University, 
  FileText, 
  Users, 
  DollarSign, 
  Heart,
  Globe,
  MessageSquare,
  Award
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Authentic Mentorship",
      description: "Learn from real experiences, not generic advice. Our mentors are actual students who have walked the path you're about to take.",
      color: "blue"
    },
    {
      icon: University,
      title: "University Insights",
      description: "Get insider knowledge on campus life, academic culture, professors, and what it's really like to study at your dream university.",
      color: "purple"
    },
    {
      icon: FileText,
      title: "Application Guidance",
      description: "Receive practical tips on SOPs, essays, visa applications, and documentation from students who successfully got admitted.",
      color: "green"
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Build networks and friendships before you even arrive. Connect with future classmates and local student communities.",
      color: "orange"
    },
    {
      icon: DollarSign,
      title: "Affordable Access",
      description: "Peer-to-peer support without expensive consultancy fees. Most mentorship connections are free or low-cost.",
      color: "teal"
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Access mentors from universities worldwide. From Ivy League to European institutions, find guidance for any destination.",
      color: "red"
    },
    {
      icon: MessageSquare,
      title: "Direct Communication",
      description: "Chat directly with mentors through our secure platform. Ask questions, share concerns, and get instant responses.",
      color: "indigo"
    },
    {
      icon: Award,
      title: "Verified Mentors",
      description: "All mentors are verified current students or recent graduates. Quality assurance through our community rating system.",
      color: "pink"
    },
    {
      icon: Heart,
      title: "Personal Touch",
      description: "Unlike agencies, our mentors provide personalized guidance based on their genuine experiences and emotional support.",
      color: "yellow"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const featureVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="features-section" id="features">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2 className="section-title">Why Choose StudyBridge?</h2>
          <p className="section-subtitle">
            Experience the difference of authentic peer-to-peer mentorship
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="features-grid"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                variants={featureVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`feature-card feature-${feature.color}`}
              >
                <div className="feature-icon">
                  <IconComponent size={24} />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="features-highlight"
        >
          <div className="highlight-content">
            <h3>The StudyBridge Difference</h3>
            <div className="comparison-points">
              <div className="comparison-item">
                <span className="comparison-label">Traditional Agencies:</span>
                <span className="comparison-value">Generic advice, high fees, limited support</span>
              </div>
              <div className="comparison-item">
                <span className="comparison-label">StudyBridge:</span>
                <span className="comparison-value">Personal experiences, affordable access, ongoing community</span>
              </div>
            </div>
            <button className="highlight-cta">
              Experience the Difference
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;