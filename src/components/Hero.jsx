import React from 'react';
import { Play, Sparkles, Sliders } from 'lucide-react';

function Hero() {
  const handleScrollTo = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-sec">
      <div className="hero-bg-glow"></div>
      
      <div className="container">
        <div className="hero-grid">
          
          <div className="hero-text-content">
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>Cinematic Video Editor & Colorist</span>
            </div>
            
            <h1 className="hero-title">
              Crafting <span className="gradient-text">Visual Stories</span> That Captivate Audiences
            </h1>
            
            <p className="hero-desc">
              I am Muhammed Sinan C, a professional Video Editor and Colorist based in Kozhikode, Kerala, India, specializing in turning raw footage into cinematic masterpieces.
            </p>
            
            <div className="hero-actions">
              <button 
                onClick={() => handleScrollTo('portfolio')} 
                className="btn btn-primary"
              >
                <Play size={16} fill="currentColor" /> View My Works
              </button>
              <button 
                onClick={() => handleScrollTo('contact')} 
                className="btn btn-secondary"
              >
                Contact Us
              </button>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="editor-avatar-wrapper">
              <img 
                src="/sinanimg.jpg" 
                alt="Muhammed Sinan C - Video Editor Portrait" 
                className="editor-avatar" 
              />
            </div>
            
            {/* Decorative Floating Cards */}
            <div className="floating-card floating-card-1">
              <div className="floating-card-icon">
                <Sliders size={18} />
              </div>
              <div className="floating-card-info">
                <p>Color Calibrated</p>
                <p>DaVinci Resolve 19</p>
              </div>
            </div>
            
            <div className="floating-card floating-card-2">
              <div className="floating-card-icon">
                <Play size={18} fill="currentColor" />
              </div>
              <div className="floating-card-info">
                <p>Rendering Complete</p>
                <p>ProRes 422 HQ 4K</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

export default Hero;
