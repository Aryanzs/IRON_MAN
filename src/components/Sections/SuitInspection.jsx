import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import suitSchematic from '../../assets/suit_schematic.png';
import './SuitInspection.css';

gsap.registerPlugin(ScrollTrigger);

export const SuitInspection = () => {
  const containerRef = useRef(null);
  const suitRef = useRef(null);
  const scannerRef = useRef(null);
  const hotspotsRef = useRef([]);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 1,
        anticipatePin: 1, // 🔧 ADD: Prevents jumps
        id: 'suit-inspection', // 🔧 ADD: Unique ID
        invalidateOnRefresh: true, // 🔧 ADD: Recalculate on resize
      }
    });

    // Scanner animation
    tl.fromTo(scannerRef.current, 
      { top: '0%' }, 
      { top: '100%', duration: 10, ease: 'none' }
    );
    
    // Suit rotation
    tl.to(suitRef.current, {
      rotationY: 15,
      scale: 1.1,
      duration: 10,
      ease: 'none'
    }, "<");

    // Hotspot 1: Helmet
    tl.fromTo(hotspotsRef.current[0], 
      { opacity: 0, scale: 0 }, 
      { opacity: 1, scale: 1, duration: 0.5 }, 
      1
    ).to(hotspotsRef.current[0], { opacity: 0 }, 3);

    // Hotspot 2: Arc Reactor
    tl.fromTo(hotspotsRef.current[1], 
      { opacity: 0, scale: 0 }, 
      { opacity: 1, scale: 1, duration: 0.5 }, 
      3.5
    ).to(hotspotsRef.current[1], { opacity: 0 }, 6);

    // Hotspot 3: Repulsors
    tl.fromTo(hotspotsRef.current[2], 
      { opacity: 0, scale: 0 }, 
      { opacity: 1, scale: 1, duration: 0.5 }, 
      7
    ).to(hotspotsRef.current[2], { opacity: 0 }, 9);

  }, { scope: containerRef });

  const hotspots = [
    { label: "NANO-TECH HUD", top: '15%', left: '60%', desc: "Real-time analytics" },
    { label: "ARC REACTOR MK.50", top: '35%', left: '35%', desc: "Clean Energy Core" },
    { label: "REPULSOR NODES", top: '65%', left: '70%', desc: "Flight Stabilizers" },
  ];

  return (
    <section 
      ref={containerRef} 
      className="suit-inspection-section"
    >
      <div className="suit-container">
        {/* Suit Image */}
        <img 
          ref={suitRef}
          src={suitSchematic} 
          alt="Iron Man Schematic" 
          className="suit-image"
        />

        {/* Scanner Line */}
        <div 
          ref={scannerRef}
          className="scanner-line"
        />

        {/* Hotspots */}
        {hotspots.map((spot, i) => (
          <div 
            key={i}
            ref={el => hotspotsRef.current[i] = el}
            className="hotspot"
            style={{
              top: spot.top,
              left: spot.left,
            }}
          >
            {/* Dot */}
            <div className="hotspot-dot" />
            
            {/* Label */}
            <div className="hotspot-label">
              <h4>{spot.label}</h4>
              <p>{spot.desc}</p>
            </div>
            
            {/* Connector Line */}
            <div className="hotspot-connector" />
          </div>
        ))}
      </div>

      <div className="scroll-hint">
        <p className="tech-text">SCROLL TO ANALYZE</p>
      </div>
    </section>
  );
};