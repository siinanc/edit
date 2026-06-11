import React from 'react';
import { Film } from 'lucide-react';

function Footer() {
  const handleScrollTo = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        
        <div className="footer-logo">
          <Film size={20} className="logo-dot" />
          <span>MUHAMMED SINAN C</span>
        </div>

        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Muhammed Sinan C. All rights reserved.
        </p>

        <ul className="footer-nav">
          <li>
            <button 
              onClick={() => handleScrollTo('home')} 
              className="btn-secondary"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}
            >
              Home
            </button>
          </li>
          <li>
            <button 
              onClick={() => handleScrollTo('portfolio')} 
              className="btn-secondary"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}
            >
              Portfolio
            </button>
          </li>
          <li>
            <button 
              onClick={() => handleScrollTo('process')} 
              className="btn-secondary"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}
            >
              Workflow
            </button>
          </li>
          <li>
            <button 
              onClick={() => handleScrollTo('skills')} 
              className="btn-secondary"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}
            >
              Expertise
            </button>
          </li>
          <li>
            <button 
              onClick={() => handleScrollTo('contact')} 
              className="btn-secondary"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}
            >
              Contact
            </button>
          </li>
        </ul>

      </div>
    </footer>
  );
}

export default Footer;
