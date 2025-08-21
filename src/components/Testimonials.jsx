import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Computer Science Student",
      university: "MIT, USA",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80",
      quote: "My mentor at MIT helped me navigate the entire application process and even guided me on finding affordable housing in Boston. Without StudyBridge, I would have been completely lost!",
      rating: 5,
      country: "🇺🇸"
    },
    {
      id: 2,
      name: "Ahmed Hassan",
      role: "Engineering Student",
      university: "TU Munich, Germany",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80",
      quote: "I got into TU Munich with help from my mentor who guided me on housing, visa requirements, and even connected me with other international students. The support was incredible!",
      rating: 5,
      country: "🇩🇪"
    },
    {
      id: 3,
      name: "Priya Sharma",
      role: "Business Student",
      university: "University of Toronto, Canada",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80",
      quote: "The mentorship I received was invaluable. My mentor shared real insights about Canadian university culture and helped me prepare for interviews. I felt so much more confident!",
      rating: 5,
      country: "🇨🇦"
    },
    {
      id: 4,
      name: "James Wilson",
      role: "Medical Student",
      university: "University of Edinburgh, UK",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80",
      quote: "StudyBridge connected me with a current medical student who helped me understand the UK healthcare system and academic expectations. It made my transition so much smoother!",
      rating: 5,
      country: "🇬🇧"
    },
    {
      id: 5,
      name: "Maria Rodriguez",
      role: "Art & Design Student",
      university: "UNSW Sydney, Australia",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80",
      quote: "As an international art student, I needed specific advice about portfolio requirements and art supplies in Australia. My mentor provided exactly what I needed and more!",
      rating: 5,
      country: "🇦🇺"
    },
    {
      id: 6,
      name: "David Kim",
      role: "PhD Researcher",
      university: "ETH Zurich, Switzerland",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80",
      quote: "The research mentorship I received helped me understand the academic culture in Switzerland and connect with professors in my field. It accelerated my research journey significantly!",
      rating: 5,
      country: "🇨🇭"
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

  const testimonialVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  const renderStars = (rating) => {
    return [...Array(rating)].map((_, i) => (
      <Star key={i} size={16} className="star-filled" />
    ));
  };

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2 className="section-title">Student Success Stories</h2>
          <p className="section-subtitle">
            Real experiences from students who found their path through StudyBridge
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="testimonials-grid"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={testimonialVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="testimonial-card"
            >
              <div className="testimonial-header">
                <Quote className="quote-icon" size={24} />
                <div className="rating">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
              
              <p className="testimonial-quote">"{testimonial.quote}"</p>
              
              <div className="testimonial-author">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="author-image"
                />
                <div className="author-info">
                  <h4 className="author-name">{testimonial.name}</h4>
                  <p className="author-role">{testimonial.role}</p>
                  <div className="author-university">
                    <span className="country-flag">{testimonial.country}</span>
                    <span className="university-name">{testimonial.university}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="testimonials-cta"
        >
          <h3>Ready to write your success story?</h3>
          <p>Join thousands of students who have achieved their study abroad dreams</p>
          <div className="cta-buttons">
            <button className="cta-primary">Start Your Journey</button>
            <button className="cta-secondary">Share Your Story</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;