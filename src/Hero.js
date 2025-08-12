import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__text">
            <span className="hero__greeting">Hello, I'm</span>
            <h1 className="hero__title">
              Vijay Narasimha Ugru
            </h1>
            <h2 className="hero__subtitle">Software Engineer</h2>
            <p className="hero__description">
              Experienced software engineer specializing in full-stack development, 
              distributed systems, and cloud technologies. Passionate about building 
              scalable applications that solve real-world problems.
            </p>
            <div className="hero__location">
              <span>📍 San Diego, CA</span>
            </div>
            <div className="hero__buttons">
              <a href="#contact" className="btn btn--primary">Get In Touch</a>
              <a href="/resume.pdf" className="btn btn--secondary" download>
                Download Resume
              </a>
            </div>
          </div>
          <div className="hero__image">
            <div className="hero__image-container">
              <img src="/images/profile.jpg" alt="Vijay Narasimha Ugru" />
              <div className="hero__image-bg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;