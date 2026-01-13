import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Lenis Smooth Scroll Integration
const LenisScroll = ({ children }) => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.29/bundled/lenis.min.js';
    script.async = true;
    
    script.onload = () => {
      const lenis = new window.Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    };

    document.head.appendChild(script);
  }, []);

  return <>{children}</>;
};

// Frame Sequence Component
const FrameSequence = ({ basePath, totalFrames, title, description }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const imagesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = 1920;
    canvas.height = 1080;

    const frameCount = totalFrames;
    const images = [];
    let loadedImages = 0;

    // Preload images
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `${basePath}/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
      img.onload = () => {
        loadedImages++;
        if (loadedImages === frameCount) {
          setImagesLoaded(true);
        }
      };
      images.push(img);
    }

    imagesRef.current = images;

    const render = (index) => {
      if (images[index]) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(images[index], 0, 0, canvas.width, canvas.height);
      }
    };

    // Initial render
    render(0);

    // GSAP ScrollTrigger animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=300%',
        scrub: 1,
        pin: true,
      },
    });

    tl.to(
      {},
      {
        onUpdate: function() {
          const progress = this.progress();
          const frameIndex = Math.min(
            Math.floor(progress * frameCount),
            frameCount - 1
          );
          render(frameIndex);
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [basePath, totalFrames]);

  return (
    <div ref={containerRef} className="frame-sequence-container">
      <canvas 
        ref={canvasRef} 
        className="frame-canvas"
        style={{ 
          opacity: imagesLoaded ? 1 : 0,
          transition: 'opacity 0.5s ease'
        }}
      />
      
      <div className="sequence-overlay">
        <div className="content-wrapper">
          <h2 className="sequence-title">{title}</h2>
          <p className="sequence-description">{description}</p>
          <div className="scroll-indicator">
            <div className="scroll-line"></div>
            <span>Scroll to animate</span>
          </div>
        </div>
      </div>

      {!imagesLoaded && (
        <div className="loading-overlay">
          <div className="arc-reactor-loader">
            <div className="reactor-core"></div>
            <div className="reactor-ring"></div>
            <div className="reactor-ring"></div>
            <div className="reactor-ring"></div>
          </div>
          <p>Initializing Stark Technology...</p>
        </div>
      )}
    </div>
  );
};

// Hero Section
const HeroSection = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });

    tl.to(titleRef.current, {
      scale: 0.8,
      opacity: 0,
      y: -100,
    });
  }, []);

  return (
    <section ref={heroRef} className="hero-section">
      <div className="hero-background">
        <div className="grid-overlay"></div>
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
          <div className="stat">
            <div className="stat-value">99.7%</div>
            <div className="stat-label">Efficiency</div>
          </div>
          <div className="stat">
            <div className="stat-value">3.8GW</div>
            <div className="stat-label">Power Output</div>
          </div>
          <div className="stat">
            <div className="stat-value">MARK 85</div>
            <div className="stat-label">Current Model</div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Parallax Text Section
const ParallaxTextSection = () => {
  const sectionRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);

  useEffect(() => {
    gsap.to(text1Ref.current, {
      x: -200,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    gsap.to(text2Ref.current, {
      x: 200,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });
  }, []);

  return (
    <section ref={sectionRef} className="parallax-text-section">
      <div ref={text1Ref} className="parallax-text parallax-text-1">
        INNOVATION • TECHNOLOGY • POWER •
      </div>
      <div ref={text2Ref} className="parallax-text parallax-text-2">
        ARMOR • GENIUS • BILLIONAIRE •
      </div>
    </section>
  );
};

// Feature Cards Section
const FeatureCards = () => {
  const features = [
    {
      title: 'Arc Reactor',
      description: 'Clean, sustainable energy source powering the future',
      icon: '⚡',
      color: '#00d9ff',
    },
    {
      title: 'Repulsor Technology',
      description: 'Advanced propulsion and defensive capabilities',
      icon: '🔷',
      color: '#4a9eff',
    },
    {
      title: 'J.A.R.V.I.S.',
      description: 'Artificial intelligence assistance system',
      icon: '🤖',
      color: '#7b61ff',
    },
  ];

  return (
    <section className="feature-cards-section">
      <div className="cards-container">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="feature-card"
            style={{ '--card-color': feature.color }}
          >
            <div className="card-glow"></div>
            <div className="card-icon">{feature.icon}</div>
            <h3 className="card-title">{feature.title}</h3>
            <p className="card-description">{feature.description}</p>
            <div className="card-border"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Footer Section
const FooterSection = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-logo">
          <svg viewBox="0 0 100 100" className="footer-logo-svg">
            <polygon points="50,10 90,35 90,65 50,90 10,65 10,35" />
          </svg>
        </div>
        <p className="footer-text">Stark Industries • Est. 1939</p>
        <p className="footer-tagline">"I am Iron Man"</p>
      </div>
    </footer>
  );
};

// Main App Component
const App = () => {
  return (
    <LenisScroll>
      <div className="app">
        <HeroSection />
        
        <FrameSequence
          basePath="/frames/reactor"
          totalFrames={200}
          title="Arc Reactor Genesis"
          description="Witness the birth of clean energy technology"
        />
        
        <ParallaxTextSection />
        
        <FrameSequence
          basePath="/frames/suite"
          totalFrames={200}
          title="Suit Assembly Protocol"
          description="Advanced nano-technology deployment sequence"
        />
        
        <FeatureCards />
        
        <FooterSection />
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: #000;
          color: #fff;
          overflow-x: hidden;
        }

        .app {
          position: relative;
        }

        /* Hero Section */
        .hero-section {
          height: 100vh;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero-background {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, #001a33 0%, #000 100%);
        }

        .grid-overlay {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(0, 217, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 217, 255, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: gridPulse 4s ease-in-out infinite;
        }

        @keyframes gridPulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
        }

        .stark-logo {
          width: 120px;
          height: 120px;
          margin: 0 auto 2rem;
          filter: drop-shadow(0 0 30px rgba(0, 217, 255, 0.5));
        }

        .logo-svg {
          width: 100%;
          height: 100%;
        }

        .logo-shape {
          fill: none;
          stroke: #00d9ff;
          stroke-width: 2;
          animation: logoRotate 20s linear infinite;
        }

        .logo-core {
          fill: #00d9ff;
          animation: corePulse 2s ease-in-out infinite;
        }

        @keyframes logoRotate {
          to { transform: rotate(360deg); }
        }

        @keyframes corePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .hero-title {
          font-size: clamp(3rem, 10vw, 8rem);
          font-weight: 900;
          letter-spacing: 0.1em;
          margin-bottom: 1rem;
          line-height: 1;
        }

        .title-line {
          display: block;
          background: linear-gradient(90deg, #00d9ff, #4a9eff, #00d9ff);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradientShift 3s ease infinite;
        }

        @keyframes gradientShift {
          to { background-position: 200% center; }
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: #00d9ff;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          margin-bottom: 3rem;
          opacity: 0.8;
        }

        .hero-stats {
          display: flex;
          gap: 4rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .stat {
          text-align: center;
        }

        .stat-value {
          font-size: 2rem;
          font-weight: 700;
          color: #00d9ff;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.875rem;
          color: #999;
          text-transform: uppercase;
          letter-spacing: 0.2em;
        }

        /* Frame Sequence */
        .frame-sequence-container {
          height: 100vh;
          position: relative;
          background: #000;
        }

        .frame-canvas {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .sequence-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: flex-end;
          padding: 4rem;
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%);
          pointer-events: none;
        }

        .content-wrapper {
          max-width: 600px;
        }

        .sequence-title {
          font-size: clamp(2rem, 5vw, 4rem);
          font-weight: 900;
          margin-bottom: 1rem;
          background: linear-gradient(90deg, #fff, #00d9ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .sequence-description {
          font-size: 1.125rem;
          color: #ccc;
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .scroll-indicator {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: #00d9ff;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.2em;
        }

        .scroll-line {
          width: 50px;
          height: 2px;
          background: #00d9ff;
          animation: scrollPulse 2s ease-in-out infinite;
        }

        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleX(1); }
          50% { opacity: 1; transform: scaleX(1.5); }
        }

        .loading-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #000;
          z-index: 10;
        }

        .arc-reactor-loader {
          width: 150px;
          height: 150px;
          position: relative;
          margin-bottom: 2rem;
        }

        .reactor-core {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 40px;
          height: 40px;
          background: #00d9ff;
          border-radius: 50%;
          box-shadow: 0 0 30px #00d9ff, 0 0 60px #00d9ff;
          animation: coreGlow 2s ease-in-out infinite;
        }

        @keyframes coreGlow {
          0%, 100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.7; transform: translate(-50%, -50%) scale(1.1); }
        }

        .reactor-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border: 2px solid #00d9ff;
          border-radius: 50%;
          animation: ringExpand 2s ease-in-out infinite;
        }

        .reactor-ring:nth-child(2) {
          width: 60px;
          height: 60px;
        }

        .reactor-ring:nth-child(3) {
          width: 90px;
          height: 90px;
          animation-delay: 0.3s;
        }

        .reactor-ring:nth-child(4) {
          width: 120px;
          height: 120px;
          animation-delay: 0.6s;
        }

        @keyframes ringExpand {
          0% { opacity: 0.8; }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(1.5); }
        }

        .loading-overlay p {
          color: #00d9ff;
          font-size: 1rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        /* Parallax Text Section */
        .parallax-text-section {
          height: 60vh;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          overflow: hidden;
          background: #000;
        }

        .parallax-text {
          font-size: clamp(3rem, 10vw, 8rem);
          font-weight: 900;
          white-space: nowrap;
          opacity: 0.1;
          letter-spacing: 0.1em;
        }

        .parallax-text-1 {
          color: #00d9ff;
        }

        .parallax-text-2 {
          color: #4a9eff;
          margin-top: 2rem;
        }

        /* Feature Cards */
        .feature-cards-section {
          padding: 10rem 2rem;
          background: linear-gradient(to bottom, #000 0%, #001a33 50%, #000 100%);
        }

        .cards-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 3rem;
        }

        .feature-card {
          position: relative;
          padding: 3rem 2rem;
          background: rgba(0, 217, 255, 0.03);
          border-radius: 20px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(0, 217, 255, 0.1);
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .feature-card:hover {
          transform: translateY(-10px);
          border-color: var(--card-color);
          background: rgba(0, 217, 255, 0.08);
        }

        .feature-card:hover .card-glow {
          opacity: 1;
        }

        .card-glow {
          position: absolute;
          inset: -2px;
          background: var(--card-color);
          border-radius: 20px;
          opacity: 0;
          filter: blur(20px);
          transition: opacity 0.5s ease;
          z-index: -1;
        }

        .card-icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
        }

        .card-title {
          font-size: 1.75rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--card-color);
        }

        .card-description {
          font-size: 1rem;
          color: #ccc;
          line-height: 1.6;
        }

        .card-border {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--card-color);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s ease;
        }

        .feature-card:hover .card-border {
          transform: scaleX(1);
        }

        /* Footer */
        .footer-section {
          padding: 6rem 2rem;
          background: #000;
          text-align: center;
          border-top: 1px solid rgba(0, 217, 255, 0.1);
        }

        .footer-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .footer-logo {
          width: 80px;
          height: 80px;
          margin: 0 auto 2rem;
          opacity: 0.5;
        }

        .footer-logo-svg {
          width: 100%;
          height: 100%;
          fill: none;
          stroke: #00d9ff;
          stroke-width: 2;
        }

        .footer-text {
          font-size: 1rem;
          color: #666;
          margin-bottom: 1rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .footer-tagline {
          font-size: 1.5rem;
          font-style: italic;
          color: #00d9ff;
          opacity: 0.8;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .sequence-overlay {
            padding: 2rem;
          }

          .hero-stats {
            gap: 2rem;
          }

          .cards-container {
            grid-template-columns: 1fr;
          }

          .parallax-text {
            font-size: 2rem;
          }
        }
      `}</style>
    </LenisScroll>
  );
};

export default App;