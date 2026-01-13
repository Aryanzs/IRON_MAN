import React from 'react';
import { useFadeScale } from '../../hooks/index';
import { HERO_STATS } from '../../constants/config';
import './Hero.css';

const Hero = () => {
  const titleRef = useFadeScale();

  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="grid-overlay" />
      </div>
      
      <div ref={titleRef} className="hero-content">
        <div className="stark-logo">
          <svg viewBox="0 0 100 100" className="logo-svg">
            <polygon 
              points="50,10 90,35 90,65 50,90 10,65 10,35" 
              className="logo-shape"
            />
            <circle cx="50" cy="50" r="15" className="logo-core" />
          </svg>
        </div>
        
        <h1 className="hero-title">
          <span className="title-line">STARK</span>
          <span className="title-line">INDUSTRIES</span>
        </h1>
        
        <p className="hero-subtitle">Experience the Evolution</p>
        
        <div className="hero-stats">
          {HERO_STATS.map((stat) => (
            <div key={stat.id} className="stat">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;