import { motion } from 'framer-motion';
import { Search, MapPin, GraduationCap, MessageCircle, Star } from 'lucide-react';

const MentorProfiles = () => {
  const mentors = [
    {
      id: 1,
      name: "Alex Thompson",
      university: "Stanford University",
      field: "Computer Science",
      country: "🇺🇸 USA",
      year: "3rd Year",
      rating: 4.9,
      reviews: 47,
      languages: ["English", "Spanish"],
      specialties: ["CS Applications", "Silicon Valley Internships", "Campus Life"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80",
      bio: "Helping students navigate CS admissions and Silicon Valley culture. Former Google intern."
    },
    {
      id: 2,
      name: "Emma Schmidt",
      university: "ETH Zurich",
      field: "Mechanical Engineering",
      country: "🇨🇭 Switzerland",
      year: "Masters",
      rating: 4.8,
      reviews: 32,
      languages: ["English", "German", "French"],
      specialties: ["Engineering Programs", "European Universities", "Research Opportunities"],
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80",
      bio: "Engineering mentor with experience in Swiss university system and research projects."
    },
    {
      id: 3,
      name: "Kenji Tanaka",
      university: "University of Tokyo",
      field: "International Business",
      country: "🇯🇵 Japan",
      year: "2nd Year",
      rating: 4.9,
      reviews: 28,
      languages: ["English", "Japanese", "Mandarin"],
      specialties: ["Japanese Universities", "Business Programs", "Language Requirements"],
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80",
      bio: "International student helping others navigate Japanese university admissions and culture."
    },
    {
      id: 4,
      name: "Sophie Laurent",
      university: "Sorbonne University",
      field: "International Relations",
      country: "🇫🇷 France",
      year: "Final Year",
      rating: 4.7,
      reviews: 41,
      languages: ["English", "French", "Italian"],
      specialties: ["French Universities", "EU Applications", "Political Science"],
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80",
      bio: "Passionate about helping students discover opportunities in European higher education."
    },
    {
      id: 5,
      name: "Lucas Silva",
      university: "University of Melbourne",
      field: "Medicine",
      country: "🇦🇺 Australia",
      year: "4th Year",
      rating: 4.9,
      reviews: 35,
      languages: ["English", "Portuguese"],
      specialties: ["Medical School", "Australian Education", "Visa Process"],
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80",
      bio: "Medical student sharing insights about Australian healthcare education and student life."
    },
    {
      id: 6,
      name: "Aisha Patel",
      university: "University of Oxford",
      field: "Philosophy & Economics",
      country: "🇬🇧 UK",
      year: "2nd Year",
      rating: 4.8,
      reviews: 29,
      languages: ["English", "Hindi", "Gujarati"],
      specialties: ["Oxbridge Applications", "PPE Programs", "Interview Prep"],
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80",
      bio: "Oxford student helping with competitive UK university applications and interview preparation."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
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
    <section className="mentor-profiles-section" id="mentors">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2 className="section-title">Meet Our Mentors</h2>
          <p className="section-subtitle">
            Connect with current students from top universities worldwide
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mentor-search"
        >
          <div className="search-container">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search mentors by university, country, or field of study..."
              className="search-input"
            />
            <button className="search-button">Search</button>
          </div>
          
          <div className="filter-tags">
            <span className="filter-tag active">All Countries</span>
            <span className="filter-tag">🇺🇸 USA</span>
            <span className="filter-tag">🇬🇧 UK</span>
            <span className="filter-tag">🇨🇦 Canada</span>
            <span className="filter-tag">🇩🇪 Germany</span>
            <span className="filter-tag">🇦🇺 Australia</span>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mentors-grid"
        >
          {mentors.map((mentor) => (
            <motion.div
              key={mentor.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="mentor-card"
            >
              <div className="mentor-header">
                <img 
                  src={mentor.image} 
                  alt={mentor.name}
                  className="mentor-image"
                />
                <div className="mentor-rating">
                  <Star size={14} className="rating-star" />
                  <span>{mentor.rating}</span>
                  <span className="review-count">({mentor.reviews})</span>
                </div>
              </div>

              <div className="mentor-info">
                <h3 className="mentor-name">{mentor.name}</h3>
                <div className="mentor-education">
                  <GraduationCap size={16} />
                  <span>{mentor.field}</span>
                </div>
                <div className="mentor-location">
                  <MapPin size={16} />
                  <span>{mentor.country}</span>
                  <span className="university">{mentor.university}</span>
                </div>
                <div className="mentor-year">{mentor.year}</div>
              </div>

              <p className="mentor-bio">{mentor.bio}</p>

              <div className="mentor-specialties">
                <h4>Specialties:</h4>
                <div className="specialty-tags">
                  {mentor.specialties.map((specialty, index) => (
                    <span key={index} className="specialty-tag">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mentor-languages">
                <strong>Languages:</strong> {mentor.languages.join(", ")}
              </div>

              <div className="mentor-actions">
                <button className="contact-button">
                  <MessageCircle size={16} />
                  Contact Mentor
                </button>
                <button className="view-profile-button">
                  View Full Profile
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mentor-cta"
        >
          <div className="cta-content">
            <h3>Don't see your ideal mentor?</h3>
            <p>We're constantly adding new mentors from universities worldwide</p>
            <div className="cta-buttons">
              <button className="cta-primary">Request a Mentor</button>
              <button className="cta-secondary">Join as Mentor</button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MentorProfiles;