import React, { useRef, useEffect, useState } from 'react';
import { Play, Clock } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: "Cinematic Cut I",
    category: "Cinematic Reel",
    duration: "0:08",
    videoUrl: "/video_2026-06-12_00-01-18.mp4",
    client: "Indie Project",
    software: "DaVinci Resolve"
  },
  {
    id: 2,
    title: "Cinematic Cut II",
    category: "Travel & Landscape",
    duration: "0:08",
    videoUrl: "/video_2026-06-12_00-01-24.mp4",
    client: "Kerala Tourism",
    software: "Premiere Pro"
  },
  {
    id: 3,
    title: "Cinematic Cut III",
    category: "Commercial Showcase",
    duration: "0:08",
    videoUrl: "/video_2026-06-12_00-01-30.mp4",
    client: "Malabar Brand",
    software: "DaVinci Resolve"
  },
  {
    id: 4,
    title: "Cinematic Cut IV",
    category: "Action Trailer",
    duration: "0:15",
    videoUrl: "/video_2026-06-12_00-01-34.mp4",
    client: "Production House",
    software: "After Effects & Resolve"
  }
];

function PortfolioGrid() {
  const [activeVideo, setActiveVideo] = useState(null);
  const modalVideoRef = useRef(null);

  const handlePlayVideo = (videoUrl) => {
    setActiveVideo(videoUrl);
  };

  useEffect(() => {
    if (activeVideo && modalVideoRef.current) {
      const video = modalVideoRef.current;
      
      // Auto-request native fullscreen on mount if supported
      const reqFullscreen = video.requestFullscreen || 
                            video.webkitRequestFullscreen || 
                            video.mozRequestFullScreen || 
                            video.msRequestFullscreen ||
                            video.webkitEnterFullscreen;
                            
      if (reqFullscreen) {
        reqFullscreen.call(video).catch((err) => {
          console.log("Native fullscreen blocked. Gracefully playing in overlay mode.", err);
        });
      }
    }
  }, [activeVideo]);

  // Sync state if native fullscreen is closed
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && 
          !document.webkitFullscreenElement && 
          !document.mozFullScreenElement && 
          !document.msFullscreenElement) {
        // If native fullscreen was exited, close the modal overlay too
        setActiveVideo(null);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  return (
    <section id="portfolio" className="section">
      <div className="container">
        
        <div className="section-header">
          <span className="section-tag">Work Showcase</span>
          <h2 className="section-title">Post-Production Portfolio</h2>
          <p className="section-desc">
            Press any project card to immediately watch the video in full screen.
          </p>
        </div>

        {/* Portfolio Grid - 3 columns */}
        <div className="portfolio-grid">
          {PROJECTS.map(project => (
            <div 
              key={project.id} 
              className="portfolio-card"
              onClick={() => handlePlayVideo(project.videoUrl)}
            >
              <div className="portfolio-card-thumbnail-wrapper">
                <video 
                  src={project.videoUrl} 
                  className="portfolio-card-thumbnail"
                  preload="metadata"
                  muted
                  playsInline
                />
                <div className="portfolio-card-overlay">
                  <div className="portfolio-card-play-icon">
                    <Play size={20} fill="currentColor" style={{ marginLeft: '2px' }} />
                  </div>
                </div>
              </div>

              <div className="portfolio-card-content">
                <div className="portfolio-card-meta">
                  <span className="portfolio-card-category">{project.category}</span>
                  <span className="portfolio-card-duration">
                    <Clock size={12} style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }} />
                    {project.duration}
                  </span>
                </div>
                <h3 className="portfolio-card-title">{project.title}</h3>
                <p className="portfolio-card-desc" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Tools: {project.software} | Client: {project.client}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Fullscreen Modal Overlay */}
        {activeVideo && (
          <div 
            className="video-modal-overlay" 
            onClick={() => setActiveVideo(null)}
          >
            <button className="video-modal-close" onClick={() => setActiveVideo(null)}>
              &times;
            </button>
            <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
              <video 
                ref={modalVideoRef}
                src={activeVideo}
                className="video-modal-player"
                controls
                autoPlay
                playsInline
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default PortfolioGrid;
