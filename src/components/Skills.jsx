import React from 'react';
import { Sliders, Monitor, Cpu, Camera, Laptop } from 'lucide-react';

const HARDWARE_GEAR = [
  {
    icon: <Cpu size={20} />,
    title: "Mac Studio M2 Max",
    desc: "64GB RAM, 12-Core CPU, 30-Core GPU for fluid 4K ProRes rendering."
  },
  {
    icon: <Sliders size={20} />,
    title: "DaVinci Speed Editor",
    desc: "Hardware search dial console for rapid multi-cam timeline scrubbing."
  },
  {
    icon: <Monitor size={20} />,
    title: "ASUS ProArt Display",
    desc: "Factory color-calibrated monitor (100% sRGB, Rec.709 color accuracy)."
  },
  {
    icon: <Camera size={20} />,
    title: "Sony FX3 Cinema Rig",
    desc: "Compact cinema line camera used for shooting custom stock and assets."
  }
];

function Skills() {
  return (
    <section id="skills" className="section skills-sec">
      <div className="container">
        
        <div className="section-header">
          <span className="section-tag">Specifications</span>
          <h2 className="section-title">Creative Workstation & Gear</h2>
          <p className="section-desc">
            Professional hardware configured for post-production editing, grading, and rendering.
          </p>
        </div>

        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div className="hardware-list" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
            {HARDWARE_GEAR.map((gear, index) => (
              <div key={index} className="hardware-card" style={{ padding: '1.75rem' }}>
                <div className="hardware-icon-box" style={{ width: '3rem', height: '3rem' }}>
                  {gear.icon}
                </div>
                <div className="hardware-details">
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{gear.title}</h4>
                  <p style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>{gear.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;
