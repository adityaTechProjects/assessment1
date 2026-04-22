import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Frontend Engineer @ TechStart",
    content: "I went from marketing coordinator to full-time developer in just 3 months. The community and 1-on-1 mentorship here is unmatched. It literally changed my life.",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "Marcus Johnson",
    role: "Full Stack Dev @ FinCorp",
    content: "The curriculum is perfectly paced. Unlike other bootcamps, they don't just teach you the code; they teach you how to think like an engineer.",
    avatar: "https://i.pravatar.cc/150?u=marcus"
  },
  {
    name: "Emily Rodriguez",
    role: "Software Engineer I @ CloudPro",
    content: "The career support was phenomenal. They helped me negotiate my offer and I ended up getting 20% more than my initial expectation.",
    avatar: "https://i.pravatar.cc/150?u=emily"
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header text-center">
          <h2>Loved By <span className="text-gradient">Thousands</span></h2>
          <p className="section-subtitle">Don't just take our word for it. Read what our alumni have to say.</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div className="testimonial-card glass" key={index}>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#facc15" stroke="#facc15" />
                ))}
              </div>
              <p className="testimonial-content">"{testimonial.content}"</p>
              <div className="testimonial-author">
                <img src={testimonial.avatar} alt={testimonial.name} className="avatar" />
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
