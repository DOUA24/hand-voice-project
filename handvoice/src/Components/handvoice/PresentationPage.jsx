import React from 'react';
import Navbar from './Navbar';  
import './PresentationPage.css';

const PresentationPage = () => {
  return (
   
      <section className="hero-section">
        <Navbar />
        <div className="background-container">
          {/* Gradient orbs */}
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          
          {/* Floating particles */}
          <div className="particles-container">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>

          {/* Grid overlay */}
          <div className="grid-overlay"></div>
        </div>

        {/* Content */}
        <div className="hero-content">
          {/* Tag */}
          <div className="hero-tag">
            <div className="tag-dot"></div>
            <span className="tag-text">Smart gloves • Camera • AI voice</span>
          </div>

          {/* Main headline */}
          <h1 className="hero-title">
            Speak Through Motion<br />
            Powered by AI
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle">
            HAND-VOICE turns sign language into natural speech using smart gloves,
            camera vision, and AI — so gestures can be heard instantly.
          </p>

          {/* Feature pills */}
          <div className="feature-pills">
            <div className="feature-pill pill-blue">
              <div className="pill-icon icon-blue">
                <svg className="icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
                </svg>
              </div>
              <span className="pill-text">Smart Gloves</span>
            </div>

            <div className="feature-pill pill-purple">
              <div className="pill-icon icon-purple">
                <svg className="icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <span className="pill-text">AI Recognition</span>
            </div>
          </div>

         

          {/* Bottom accent line */}
          <div className="accent-line-container">
            <div className="accent-line"></div>
          </div>
        </div>
      </section>
  
  );
};

export default PresentationPage;
