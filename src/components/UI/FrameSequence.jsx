import React from 'react';
import { useFrameSequence } from '../../hooks/useFrameSequence';
import { LoadingSpinner } from './index';
import './FrameSequence.css';

const FrameSequence = ({ basePath, totalFrames, title, description }) => {
  const {
    canvasRef,
    containerRef,
    imagesLoaded,
    loadingProgress,
    error,
  } = useFrameSequence({ basePath, totalFrames });

  return (
    <div ref={containerRef} className="frame-sequence-container">
<canvas 
  ref={canvasRef} 
  className="frame-canvas"
  style={{ 
    opacity: imagesLoaded ? 1 : 0,
    transition: 'opacity 0.5s ease',
    visibility: imagesLoaded ? 'visible' : 'hidden' // Add this
  }}
/>
      
      <div className="sequence-overlay">
        <div className="content-wrapper">
          <h2 className="sequence-title">{title}</h2>
          <p className="sequence-description">{description}</p>
          <div className="scroll-indicator">
            <div className="scroll-line" />
            <span>Scroll to animate</span>
          </div>
        </div>
      </div>

      {!imagesLoaded && !error && (
        <LoadingSpinner 
          progress={loadingProgress}
          message="Initializing Stark Technology..."
        />
      )}

      {error && (
        <div className="error-overlay">
          <div className="error-icon">⚠️</div>
          <p className="error-message">{error}</p>
          <p className="error-help">Expected path: {basePath}/ezgif-frame-001.jpg</p>
          <p className="error-help">Check browser console for more details</p>
        </div>
      )}
    </div>
  );
};

export default FrameSequence;