import React from 'react';

const STEPS = [
  {
    num: "01",
    title: "Footage Prep & Assembly",
    desc: "Ingesting raw footage, syncing multi-camera setups, grouping audio tracks, and organizing timelines for an efficient work layout."
  },
  {
    num: "02",
    title: "Rhythmic Cutting & Pacing",
    desc: "Structuring the narrative timeline (A-Roll), overlaying B-Roll, carving out pacing transitions, and ensuring edits match the beat."
  },
  {
    num: "03",
    title: "Audio Design & SFX",
    desc: "Polishing voiceovers, integrating cinematic sound effects (sweeps, rises, hits), sound-designing environments, and mixing audio."
  },
  {
    num: "04",
    title: "Color Grading & Master",
    desc: "Color balancing exposures, camera matching, applying customized cinematic color grades (LUTs), and exporting high-bitrate outputs."
  }
];

function Process() {
  return (
    <section id="process" className="section process-sec">
      <div className="container">
        
        <div className="section-header">
          <span className="section-tag">Process</span>
          <h2 className="section-title">Post-Production Workflow</h2>
          <p className="section-desc">
            A structured, professional workflow guarantees that every project is delivered on schedule without sacrificing creative quality.
          </p>
        </div>

        <div className="process-grid">
          {STEPS.map((step, index) => (
            <div key={index} className="process-card">
              <div className="process-step-num">{step.num}</div>
              <h3 className="process-card-title">{step.title}</h3>
              <p className="process-card-desc">{step.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Process;
