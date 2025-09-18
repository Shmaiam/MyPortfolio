import React, { useState, useEffect } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from './firebase';
import { projects, skills, personalInfo, navigationItems, scrollToSection, getErrorMessage } from './data';
import './App.css';

const App = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('Please fill in all fields');
      setIsSubmitting(false);
      return;
    }

    try {
      console.log('🔄 Attempting to save message to Firestore...');
      console.log('📊 Form data:', formData);
      
      // Save message to Firestore database
      const docRef = await addDoc(collection(db, 'messages'), {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        timestamp: new Date(),
        read: false  
      });
      
      console.log('✅ Message saved successfully! Document ID:', docRef.id);
      setSubmitStatus('Message sent successfully! 🎉');
      setFormData({ name: '', email: '', message: '' });
      
      setTimeout(() => setSubmitStatus(''), 5000);
      
    } catch (error) {
      console.error('❌ Detailed error:', error);
      setSubmitStatus(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="container">
      {/* Background Orbs */}
      <div
        className="background-orb background-orb-1"
        style={{
          left: mousePosition.x / 10,
          top: mousePosition.y / 10,
        }}
      />
      <div
        className="background-orb background-orb-2"
        style={{
          right: mousePosition.x / 15,
          bottom: mousePosition.y / 15,
        }}
      />

      {/* Navigation */}
      <nav className="nav">
        <div className="nav-content">
          <div className={`logo ${isLoaded ? 'loaded' : ''}`}>
            {personalInfo.name}
          </div>
          <ul className="nav-links">
            {navigationItems.map((item, index) => (
              <li key={item}>
                <button
                  onClick={() => scrollToSection(item)}
                  className={`nav-link ${isLoaded ? 'loaded' : ''}`}
                  style={{
                    transitionDelay: `${index * 100}ms`
                  }}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-container">
          <div className={`hero-content ${isLoaded ? 'loaded' : ''}`}>
            <div className={`hero-greeting ${isLoaded ? 'loaded' : ''}`}>
              {personalInfo.greeting}
            </div>
            <div className={`hero-name ${isLoaded ? 'loaded' : ''}`}>
              {personalInfo.name}
            </div>
            <h1 className="hero-title">
              <span className="creative-gradient">Creative</span>
              <br />
              <span>Developer</span>
            </h1>
            <p className="hero-subtitle">
              {personalInfo.subtitle}
            </p>
            <div className="button-group">
              <button
                className="primary-button"
                onClick={() => scrollToSection('projects')}
              >
                View My Work →
              </button>
              <button className="secondary-button">
                Download CV
              </button>
            </div>
            <div
              className="scroll-indicator"
              onClick={() => scrollToSection('about')}
            >
              ↓
            </div>
          </div>

          {/* Profile Image Container */}
          <div className={`hero-image-container ${isLoaded ? 'loaded' : ''}`}>
            <div className="profile-image-wrapper">
              <img 
                src="/my.jpeg" 
                alt={`${personalInfo.name} - Portfolio`}
                className="profile-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `
                    <div style="
                      width: 100%;
                      height: 100%;
                      border-radius: 15px;
                      background: linear-gradient(135deg, #1a1a2e, #2d2d4a);
                      display: flex;
                      flex-direction: column;
                      align-items: center;
                      justify-content: center;
                      border: 2px dashed #667eea;
                      color: #667eea;
                      text-align: center;
                      font-size: 1.1rem;
                      font-weight: 500;
                    ">
                      👤<br />
                      Profile Image<br />
                      Loading...
                    </div>
                  `;
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <div className="about-grid">
          <div>
            {personalInfo.about.map((paragraph, index) => (
              <p key={index} className="about-text">
                {paragraph}
              </p>
            ))}
            <div className="social-links">
              <a 
                href={personalInfo.social.github} 
                className="social-link github"
                target="_blank"
                rel="noopener noreferrer"
              >
                📱
              </a>
              <a 
                href={personalInfo.social.linkedin} 
                className="social-link linkedin"
                target="_blank"
                rel="noopener noreferrer"
              >
                💼
              </a>
              <a 
                href={personalInfo.social.email} 
                className="social-link email"
              >
                ✉️
              </a>
            </div>
          </div>

          <div>
            {skills.map((skill, index) => (
              <div key={skill.name} className="skill-item">
                <div className="skill-header">
                  <span className="skill-name">🔧 {skill.name}</span>
                  <span className="skill-level">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div
                    className={`skill-progress ${isLoaded ? 'loaded' : ''}`}
                    style={{
                      background: skill.color,
                      width: isLoaded ? `${skill.level}%` : '0%',
                      transitionDelay: `${index * 200}ms`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div
              key={project.title}
              className="project-card"
            >
              <div 
                className="project-image" 
                style={{background: project.image}}
              >
                <div className="project-overlay">
                  <div className="project-header">
                    <h3 className="project-title">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <div className="featured-badge">
                        ⭐ Featured
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <p className="project-description">
                  {project.description}
                </p>
                <div className="tech-stack">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="contact-section">
          <h2 className="section-title">Let's Work Together</h2>
          <p className="hero-subtitle">
            Ready to bring your ideas to life? Let's create something amazing together.
          </p>

          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="input"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input"
                  required
                />
              </div>
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleInputChange}
                className="textarea"
                required
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="submit-button"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
              
              {submitStatus && (
                <div 
                  className={`status-message ${
                    submitStatus.includes('successfully') ? 'success-message' : 'error-message'
                  }`}
                >
                  {submitStatus}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 {personalInfo.name}. Built with React & CSS</p>
      </footer>
    </div>
  );
};

export default App;