import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, MapPin, ArrowRight } from 'lucide-react';
import { useBoutique } from '../context/BoutiqueContext';
import './FounderPage.css';
export default function FounderPage() {
  const { designerInfo } = useBoutique();

  return (
    <div className="founder-page">
      <section className="page-banner">
        <div className="container">
          <span className="section-kicker">
            <Award size={14} /> Designer Profile
          </span>
          <h1>{designerInfo.name}</h1>
          <p>{designerInfo.role}</p>
        </div>
      </section>

       <section className="section-padding surface-ivory section2">
        <div className="container founder-profile-grid">
          <div className="founder-image-stage">
            <img
              src={designerInfo.image}
              alt={designerInfo.imageAlt}
              className="founder-portrait-img"
            />
          </div>
          <div className="founder-details-col">
            <span className="section-kicker">Leadership &amp; Craft</span>
            <h2 className="section-title">{designerInfo.name}</h2>
            <p className="founder-role-badge">{designerInfo.role}</p>
            <div className="ornament-divider left">
              <span />
            </div>

            <p className="founder-bio">{designerInfo.intro}</p>
            <div className="founder-stats-row">
              <div className="founder-stat-box">
                <strong>{designerInfo.experience}</strong>
                <span>Design Experience</span>
              </div>
              <div className="founder-stat-box">
                <strong>Est. {designerInfo.establishedYear}</strong>
                <span>Boutique Founded</span>
              </div>
              <div className="founder-stat-box">
                <strong>{designerInfo.ordersServed}</strong>
                <span>Orders Served</span>
              </div>
              <div className="founder-stat-box">
                <strong>{designerInfo.designsCompleted}</strong>
                <span>Designs Completed</span>
              </div>
            </div>
            <div className="founder-location-line">
              <MapPin size={17} />
              <span>Atelier Studio: {designerInfo.location}</span>
            </div>

             <div className="founder-cta-row">
              <Link to="/designers" className="btn btn-primary">
                Explore Collections
                <ArrowRight size={16} />
              </Link>
              <Link to="/order/custom" className="btn btn-outline">
                Request Custom Outfit
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding surface-cream section3" style={{width:"100vw", alignSelf:"center"}}>
        <div className="container">
          <div className="section-header center">
            <span className="section-kicker">Signature Strengths</span>
            <h2 className="section-title">10 Core Designer Skills &amp; Commitments</h2>
            <div className="ornament-divider">
              <span />
            </div>
            <p className="section-subtitle">
              Every garment crafted under Raji Setti’s supervision reflects these
              ten guiding standards of quality and customer care.
            </p>
          </div>
          <ol className="founder-skills-grid">
            {designerInfo.skills.map((skill, index) => (
              <li key={skill} className="skill-card luxury-card">
                <span className="skill-num">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="skill-text">
                  <CheckCircle2 size={18} />
                  <span>{skill}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}