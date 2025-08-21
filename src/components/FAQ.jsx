import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "Is StudyBridge free to use?",
      answer: "Basic mentorship connections are completely free! We believe in making guidance accessible to all students. We offer premium features like priority matching, extended chat history, and specialized workshops for a small fee to support our platform operations."
    },
    {
      id: 2,
      question: "How do you select and verify mentors?",
      answer: "All mentors go through a verification process where we confirm their current student status or recent graduation. We verify university enrollment, check academic credentials, and conduct brief interviews. Our community rating system also helps maintain quality standards."
    },
    {
      id: 3,
      question: "Can I connect with multiple mentors?",
      answer: "Absolutely! You can connect with multiple mentors to get diverse perspectives. Different mentors might offer unique insights about specific aspects like academics, campus life, internships, or social experiences."
    },
    {
      id: 4,
      question: "Is this an alternative to education agencies?",
      answer: "StudyBridge complements traditional services by providing authentic peer-to-peer insights that agencies often can't offer. While agencies help with paperwork and applications, our mentors share real experiences, emotional support, and insider knowledge about university life."
    },
    {
      id: 5,
      question: "What if I can't find a mentor for my specific university or program?",
      answer: "If you can't find an exact match, you can request a mentor and we'll notify you when one becomes available. We also have mentors from similar programs or universities in the same region who can provide valuable guidance."
    },
    {
      id: 6,
      question: "How does the mentorship communication work?",
      answer: "Mentors and mentees communicate through our secure messaging platform. You can exchange text messages, share documents, and schedule video calls. All conversations are private and secure."
    },
    {
      id: 7,
      question: "What kind of guidance can mentors provide?",
      answer: "Mentors can help with application tips, visa processes, housing advice, course selection, campus culture, social life, internship opportunities, local tips, and emotional support during your transition."
    },
    {
      id: 8,
      question: "How long does a mentorship relationship typically last?",
      answer: "There's no set duration! Some relationships last a few months during the application process, while others continue throughout your entire academic journey. Many mentorships evolve into lasting friendships."
    },
    {
      id: 9,
      question: "Can I become a mentor while still being a mentee?",
      answer: "Yes! Many students start as mentees and later become mentors to help incoming students. It's a great way to give back to the community and develop leadership skills."
    },
    {
      id: 10,
      question: "What safety measures do you have in place?",
      answer: "We have strict community guidelines, reporting mechanisms, and moderation systems. All communications are logged, and we have a support team to address any concerns. We also provide safety tips for all users."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const faqVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.4
      }
    }
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Got questions? We've got answers! Here are the most common questions about StudyBridge.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="faq-container"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              variants={faqVariants}
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <span className="question-text">{faq.question}</span>
                <span className="question-icon">
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{
                  duration: 0.3,
                  ease: 'easeInOut'
                }}
                className="faq-answer-container"
              >
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="faq-cta"
        >
          <div className="cta-content">
            <h3>Still have questions?</h3>
            <p>Our support team is here to help you get started on your study abroad journey</p>
            <div className="cta-buttons">
              <button className="cta-primary">Contact Support</button>
              <button className="cta-secondary">Join Our Community</button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="help-resources"
        >
          <h3>Additional Resources</h3>
          <div className="resources-grid">
            <div className="resource-item">
              <h4>Getting Started Guide</h4>
              <p>Step-by-step guide to using StudyBridge effectively</p>
              <a href="#" className="resource-link">Read Guide →</a>
            </div>
            <div className="resource-item">
              <h4>Mentor Guidelines</h4>
              <p>Best practices for mentors to provide effective guidance</p>
              <a href="#" className="resource-link">View Guidelines →</a>
            </div>
            <div className="resource-item">
              <h4>Safety & Community Standards</h4>
              <p>Learn about our policies and community guidelines</p>
              <a href="#" className="resource-link">Read Policies →</a>
            </div>
            <div className="resource-item">
              <h4>Success Stories</h4>
              <p>Inspiring stories from our mentor-mentee community</p>
              <a href="#" className="resource-link">Read Stories →</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;