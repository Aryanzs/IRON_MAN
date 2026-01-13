import React from 'react';
import { useParallax } from '../../hooks/index';
import './ParallaxText.css';

const ParallaxText = () => {
  const text1Ref = useParallax(-200, 0);
  const text2Ref = useParallax(200, 0);

  return (
    <section className="parallax-text-section">
      <div ref={text1Ref} className="parallax-text parallax-text-1">
        INNOVATION • TECHNOLOGY • POWER •
      </div>
      <div ref={text2Ref} className="parallax-text parallax-text-2">
        ARMOR • GENIUS • BILLIONAIRE •
      </div>
    </section>
  );
};

export default ParallaxText;