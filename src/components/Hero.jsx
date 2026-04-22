import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <div className="badge">
            ✨ Enrollment for Fall Batch is now open
          </div>
          <h1 className="hero-title">
            Master Code.<br />
            Build <span className="text-gradient">The Future.</span>
          </h1>
          <p className="hero-description">
            Zero to full-stack engineer in 12 weeks. Join thousands of graduates landing top roles at tech startups and Fortune 500 companies.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary">
              Start The Free Trial <ArrowRight size={20} />
            </button>
            <button className="btn btn-outline">
              <PlayCircle size={20} /> View Syllabus
            </button>
          </div>
          <div className="hero-stats delay-200 animate-fade-in">
            <div className="stat">
              <span className="stat-number">94%</span>
              <span className="stat-label">Placement Rate</span>
            </div>
            <div className="stat">
              <span className="stat-number">4.9/5</span>
              <span className="stat-label">Student Rating</span>
            </div>
            <div className="stat">
              <span className="stat-number">12k+</span>
              <span className="stat-label">Active Alumni</span>
            </div>
          </div>
        </div>
        
        <div className="hero-visual delay-300 animate-fade-in">
          <div className="visual-wrapper glass">
            <img src="/hero-image.png" alt="Coding Workspace" className="hero-image" />
            <div className="floating-card python glass">
              <span>def master_code():</span>
              <span className="code-comment"># Success loading...</span>
            </div>
            <div className="floating-card react glass">
              <span>&lt;Success /&gt;</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
