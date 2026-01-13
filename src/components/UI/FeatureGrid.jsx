import React from 'react';
import { Card } from '../UI/index';
import { FEATURES } from '../../constants/config';
import './FeatureGrid.css';

const FeatureGrid = () => {
  return (
    <section className="feature-grid-section">
      <div className="feature-grid-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">TECHNOLOGY</span>
          <h2 className="section-title">
            <span className="title-line">CORE</span>
            <span className="title-line">SYSTEMS</span>
          </h2>
          <p className="section-description">
            Advanced technological components powering the Mark 85 armor
          </p>
        </div>

        {/* Cards Grid */}
        <div className="cards-container">
          {FEATURES.map((feature) => (
            <Card
              key={feature.id}
              {...feature}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
