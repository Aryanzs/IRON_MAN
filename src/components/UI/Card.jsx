import React from 'react';
import './Card.css';

// SVG Icon Components
const ArcReactorIcon = () => (
  <svg viewBox="0 0 100 100" className="tech-icon">
    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="50" cy="50" r="15" fill="currentColor" opacity="0.6" />
    <circle cx="50" cy="50" r="8" fill="currentColor" />
    {[0, 60, 120, 180, 240, 300].map((angle, i) => {
      const x1 = 50 + 15 * Math.cos((angle * Math.PI) / 180);
      const y1 = 50 + 15 * Math.sin((angle * Math.PI) / 180);
      const x2 = 50 + 45 * Math.cos((angle * Math.PI) / 180);
      const y2 = 50 + 45 * Math.sin((angle * Math.PI) / 180);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" opacity="0.6" />;
    })}
  </svg>
);

const RepulsorIcon = () => (
  <svg viewBox="0 0 100 100" className="tech-icon">
    <polygon points="50,10 90,40 70,90 30,90 10,40" fill="none" stroke="currentColor" strokeWidth="2" />
    <polygon points="50,25 75,45 62,75 38,75 25,45" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
    <circle cx="50" cy="50" r="12" fill="currentColor" opacity="0.4" />
    <circle cx="50" cy="50" r="6" fill="currentColor" />
    {[45, 135, 225, 315].map((angle, i) => {
      const x = 50 + 25 * Math.cos((angle * Math.PI) / 180);
      const y = 50 + 25 * Math.sin((angle * Math.PI) / 180);
      return <circle key={i} cx={x} cy={y} r="3" fill="currentColor" opacity="0.8" />;
    })}
  </svg>
);

const AIIcon = () => (
  <svg viewBox="0 0 100 100" className="tech-icon">
    <rect x="20" y="20" width="60" height="60" fill="none" stroke="currentColor" strokeWidth="2" />
    <rect x="30" y="30" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <path d="M 35 50 L 45 40 L 55 50 L 65 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M 35 60 L 45 70 L 55 60 L 65 70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="35" cy="50" r="2" fill="currentColor" />
    <circle cx="65" cy="50" r="2" fill="currentColor" />
    <line x1="20" y1="35" x2="10" y2="35" stroke="currentColor" strokeWidth="1" />
    <line x1="80" y1="35" x2="90" y2="35" stroke="currentColor" strokeWidth="1" />
    <line x1="20" y1="65" x2="10" y2="65" stroke="currentColor" strokeWidth="1" />
    <line x1="80" y1="65" x2="90" y2="65" stroke="currentColor" strokeWidth="1" />
  </svg>
);

const iconMap = {
  'arc-reactor': ArcReactorIcon,
  'repulsor': RepulsorIcon,
  'jarvis': AIIcon,
};

const Card = ({ id, title, subtitle, description, specs, color }) => {
  const IconComponent = iconMap[id] || ArcReactorIcon;

  return (
    <div 
      className="feature-card"
      style={{ '--card-color': color }}
    >
      {/* Background Pattern */}
      <div className="card-bg-pattern" />
      
      {/* Glow Effect */}
      <div className="card-glow" />
      
      {/* Corner Brackets */}
      <div className="card-corner card-corner-tl" />
      <div className="card-corner card-corner-tr" />
      <div className="card-corner card-corner-bl" />
      <div className="card-corner card-corner-br" />
      
      {/* Icon */}
      <div className="card-icon-wrapper">
        <IconComponent />
        <div className="icon-pulse" />
      </div>
      
      {/* Content */}
      <div className="card-content">
        <div className="card-header">
          <span className="card-subtitle">{subtitle}</span>
          <h3 className="card-title">{title}</h3>
        </div>
        
        <p className="card-description">{description}</p>
        
        {/* Tech Specs */}
        <div className="card-specs">
          {specs.map((spec, index) => (
            <div key={index} className="spec-item">
              <div className="spec-dot" />
              <span className="spec-text">{spec}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Animated Border */}
      <div className="card-border-animated" />
      
      {/* Status Indicator */}
      <div className="card-status">
        <div className="status-dot" />
        <span className="status-text">OPERATIONAL</span>
      </div>
    </div>
  );
};

export default Card;