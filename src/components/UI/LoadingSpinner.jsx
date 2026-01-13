import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ progress, message = 'Loading...' }) => {
  return (
    <div className="loading-overlay">
      <div className="arc-reactor-loader">
        <div className="reactor-core" />
        <div className="reactor-ring" />
        <div className="reactor-ring" />
        <div className="reactor-ring" />
      </div>
      <p className="loading-message">{message}</p>
      {progress !== undefined && (
        <>
          <div className="loading-progress">
            <div className="progress-bar" style={{ width: `${progress}%` }} />
          </div>
          <p className="progress-text">{progress}% Complete</p>
        </>
      )}
    </div>
  );
};

export default LoadingSpinner;