import React, { useRef, useEffect, useState, useCallback } from "react";
import "./VideoStreaming.css";
import Navbar from './Navbar'; 

const VideoStreaming = () => {
  const videoRef = useRef(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [currentGesture, setCurrentGesture] = useState("No gesture detected");
  const [streamError, setStreamError] = useState(false);

  // Properly handle MJPEG stream connection
  const connectStream = useCallback(() => {
    if (!videoRef.current) return;

    const streamUrl = 'http://localhost:5000/video';
    videoRef.current.src = streamUrl;
    
    // MJPEG streams need different detection
    const checkStream = setInterval(() => {
      if (videoRef.current && videoRef.current.complete && videoRef.current.naturalWidth > 0) {
        setIsStreaming(true);
        setStreamError(false);
        clearInterval(checkStream);
      } else if (videoRef.current && videoRef.current.naturalWidth === 0) {
        setStreamError(true);
        clearInterval(checkStream);
      }
    }, 500);

    // Timeout after 10 seconds
    setTimeout(() => clearInterval(checkStream), 10000);
  }, []);

  useEffect(() => {
    connectStream();

    return () => {
      if (videoRef.current) {
        videoRef.current.src = '';
      }
    };
  }, [connectStream]);

  const startCamera = () => {
    setStreamError(false);
    connectStream();
  };

  const stopCamera = () => {
    if (videoRef.current) {
      videoRef.current.src = '';
    }
    setIsStreaming(false);
    setStreamError(false);
  };

  return (
    <section className="vs-page">
      <Navbar />
      
      <header className="vs-header">
        <h1>Video Streaming</h1>
        <p>Gesture detection camera in real time</p>
      </header>

      <div className="vs-main">
        {/* Left: video / camera */}
        <div className="vs-video-card">
          <div className="vs-video-header">
            <span className={`dot ${streamError ? 'red' : isStreaming ? 'green live' : 'yellow'}`}></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
            <span className="vs-status">
              {streamError ? 'Camera: Error' : 
               isStreaming ? 'Camera: Live' : 'Camera: Connecting...'}
            </span>
          </div>

          <div className="vs-video-area">
            <img 
              ref={videoRef}  
              className="vs-video-stream"
            />
          </div>

          <div className="vs-controls">
            <button 
              className={`vs-btn primary ${isStreaming ? 'active' : ''}`}
              onClick={startCamera}
              disabled={isStreaming}
            >
              {streamError ? 'Retry' : 'Start Camera'}
            </button>
            <button 
              className="vs-btn"
              onClick={stopCamera}
              disabled={!isStreaming && !streamError}
            >
              Stop
            </button>
            
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default VideoStreaming;
