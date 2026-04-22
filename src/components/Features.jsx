import React from 'react';
import { Terminal, Users, Briefcase, Zap, Video, Code } from 'lucide-react';
import './Features.css';

const features = [
  {
    icon: <Terminal size={24} />,
    title: "Interactive Coding",
    description: "Write code directly in your browser with real-time feedback and automated grading."
  },
  {
    icon: <Users size={24} />,
    title: "Expert Mentorship",
    description: "Get 1-on-1 guidance from industry veterans who work at top tech companies."
  },
  {
    icon: <Briefcase size={24} />,
    title: "Career Services",
    description: "Resume reviews, mock interviews, and direct introductions to our hiring partners."
  },
  {
    icon: <Code size={24} />,
    title: "Real-World Projects",
    description: "Build a portfolio of production-ready applications, not just toy examples."
  },
  {
    icon: <Video size={24} />,
    title: "HD Video Lessons",
    description: "Crystal clear, bite-sized video content that gets straight to the point."
  },
  {
    icon: <Zap size={24} />,
    title: "Lifetime Access",
    description: "Course materials are constantly updated. You keep access forever, for free."
  }
];

const Features = () => {
  return (
    <section className="features" id="curriculum">
      <div className="container">
        <div className="section-header text-center">
          <h2>Why Choose <span className="text-gradient">CodeCraft</span></h2>
          <p className="section-subtitle">Everything you need to go from beginner to hired professional.</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card glass hover-effect" key={index}>
              <div className="feature-iconWrapper">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
