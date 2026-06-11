import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote: "Alex has a phenomenal eye for pacing and rhythm. He took our raw commercial footage and edited them into a high-converting ad campaign. Highly recommended!",
    name: "Sarah Jenkins",
    role: "Marketing Director at Peakflow Agency",
    initials: "SJ"
  },
  {
    quote: "The color grading on our music video was spectacular. Alex brought out rich cinematic tones that gave the track an amazing dream-like atmosphere. Communication was swift.",
    name: "Marcus Thorne",
    role: "Lead Vocalist, The Echoes",
    initials: "MT"
  },
  {
    quote: "As a content creator, pacing is everything. Alex understands viewer retention. Our average watch duration increased by 18% after he took over our post-production.",
    name: "Elena Kovalenko",
    role: "Independent Travel Vlogger",
    initials: "EK"
  }
];

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="section">
      <div className="container">
        
        <div className="section-header">
          <span className="section-tag">Reviews</span>
          <h2 className="section-title">Client Feedback</h2>
          <p className="section-desc">
            Hear what directors, brand agencies, and content creators say about collaborating on post-production.
          </p>
        </div>

        <div className="testimonials-slider">
          <div className="testimonial-card">
            <div className="quote-icon-box">
              <Quote size={48} fill="currentColor" />
            </div>
            
            <p className="testimonial-quote">
              "{current.quote}"
            </p>
            
            <div className="testimonial-author">
              {/* Circular Initials Badge */}
              <div 
                className="author-avatar"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
                  color: '#07090e',
                  fontWeight: '700',
                  fontSize: '1.2rem',
                  fontFamily: 'var(--font-heading)'
                }}
              >
                {current.initials}
              </div>

              <div className="author-info">
                <h4 className="author-name">{current.name}</h4>
                <p className="author-role">{current.role}</p>
              </div>
            </div>
          </div>

          <div className="slider-navigation">
            <button 
              onClick={handlePrev} 
              className="slider-btn"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={handleNext} 
              className="slider-btn"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
