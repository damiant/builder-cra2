import React from 'react';
import './CleaningHero.css';

const CleaningHero = () => {
  return (
    <section className="cleaning-hero">
      <img 
        className="hero-background-image"
        src="https://api.builder.io/api/v1/image/assets/TEMP/eb669be7a6339190087c04279a4400d42eb682fe7?width=2160" 
        alt="Professional cleaning team"
      />
      <div className="hero-content">
        <div className="hero-text-section">
          <p className="hero-subtitle">Quality cleaning at a fair price.</p>
          <div className="hero-main-content">
            <h1 className="hero-title">Specialized, efficient, and thorough cleaning services</h1>
            <p className="hero-description">We provide Performing cleaning tasks using the least amount of time, energy, and money.</p>
          </div>
        </div>
        <div className="hero-buttons">
          <button className="btn-primary">Get Start Now</button>
          <button className="btn-secondary">View all Services</button>
        </div>
      </div>
    </section>
  );
};

export default CleaningHero;
