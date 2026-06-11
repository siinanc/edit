import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';

function Showreel() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('0:00');

  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds)) return '0:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch((err) => {
          console.log("Play failed: ", err);
        });
      }
    }
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration;
      setProgress((current / total) * 100);
      setCurrentTime(formatTime(current));
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(formatTime(videoRef.current.duration));
    }
  };

  const handleProgressBarClick = (e) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickPosition = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = clickPosition * videoRef.current.duration;
      setProgress(clickPosition * 100);
    }
  };

  const handleFullScreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      } else if (videoRef.current.webkitRequestFullscreen) {
        videoRef.current.webkitRequestFullscreen();
      } else if (videoRef.current.msRequestFullscreen) {
        videoRef.current.msRequestFullscreen();
      }
    }
  };

  // Synchronize with video events (like ending)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime('0:00');
    };

    video.addEventListener('ended', handleEnded);
    return () => {
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <section id="showreel" className="section showreel-sec">
      <div className="container">
        
        <div className="section-header">
          <span className="section-tag">Showcase</span>
          <h2 className="section-title">Muhammed Sinan C's Showreel</h2>
          <p className="section-desc">
            A quick compilation of my best post-production work, color grading, sound styling, and seamless transitions.
          </p>
        </div>

        <div className={`showreel-player-wrapper ${isPlaying ? 'playing' : ''}`}>
          
          <video
            ref={videoRef}
            className="video-element"
            src="https://player.vimeo.com/external/517602124.hd.mp4?s=5f0d36746816cfbecc4be05988e0b6be2d667c4a&profile_id=170&oauth2_token_id=57447761"
            poster="/thumb_cinematic.png"
            preload="metadata"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onClick={handlePlayPause}
          />

          {/* Overlay displayed before playing */}
          {!isPlaying && (
            <div className="player-overlay" onClick={handlePlayPause}>
              <div className="play-btn">
                <Play size={36} fill="currentColor" style={{ marginLeft: '4px' }} />
              </div>
              <span className="showreel-label">Play Showreel</span>
            </div>
          )}

          {/* Custom Controls */}
          <div className="custom-player-controls">
            <button 
              className="control-btn" 
              onClick={handlePlayPause}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
            </button>

            <span className="time-display">{currentTime}</span>

            <div className="progress-bar-container" onClick={handleProgressBarClick}>
              <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
            </div>

            <span className="time-display">{duration}</span>

            <button 
              className="control-btn" 
              onClick={handleMuteToggle}
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>

            <button 
              className="control-btn" 
              onClick={handleFullScreen}
              aria-label="Full Screen"
            >
              <Maximize2 size={18} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Showreel;
