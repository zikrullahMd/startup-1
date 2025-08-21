import { BrowserRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import MentorProfiles from './components/MentorProfiles';
import Team from './components/Team';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <section id="home">
            <Hero />
          </section>
          <section id="about">
            <About />
          </section>
          <section id="how-it-works">
            <HowItWorks />
          </section>
          <section id="features">
            <Features />
          </section>
          <section id="testimonials">
            <Testimonials />
          </section>
          <section id="mentors">
            <MentorProfiles />
          </section>
          <section id="team">
            <Team />
          </section>
          <section id="faq">
            <FAQ />
          </section>
          <section id="contact">
            <Contact />
          </section>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;