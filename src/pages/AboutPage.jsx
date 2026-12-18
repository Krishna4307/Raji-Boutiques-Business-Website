import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Eye, Sparkles, ArrowRight } from 'lucide-react';
import { useBoutique } from '../context/BoutiqueContext';
import './AboutPage.css';
export default function AboutPage() {
  const { boutiqueInfo, designsCollection } = useBoutique();

  return (
    <div className="about-page">
      <section className="page-banner section1">
        <div className="container">
          <span className="section-kicker">
            <Sparkles size={14} /> Our Story &amp; Heritage
          </span>
          <h1>About {boutiqueInfo.name}</h1>
          <p style={{width:"85%"}}>{boutiqueInfo.tagline}</p>
        </div>
      </section>
      <section className="section-padding surface-ivory section2">
        <div className="container about-main-grid">
          <div className="about-story-col">
            <span className="section-kicker">Boutique Introduction</span>
            <h2 className="section-title">Crafted with Soul in Kukatpally</h2>
            <div className="ornament-divider left">
              <span />
            </div>
            <p className="about-paragraph">{boutiqueInfo.intro}</p>
            <p className="about-paragraph">
              Every bridal blouse, hand-woven silk pairing, and celebratory lehenga
              begins with listening to the client—understanding her comfort, occasion,
              and personal style before a single stitch is placed.
            </p>

             <div className="about-gallery-strip">
              <img
                src={designsCollection[1].image}
                alt="Luxury Indian bridal couture silhouette"
                loading="lazy"
              />
              <img
                src={designsCollection[3].image}
                alt="Festive Indian lehenga and dupatta craftsmanship"
                loading="lazy"
              />
            </div>
          </div>

          <aside className="about-profile-card luxury-card" aria-label="Boutique Details section3">
            <span className="section-kicker">Atelier Profile</span>
            <h3>Boutique Credentials</h3>
            <dl className="credential-table">
              <div>
                <dt>Boutique Name</dt>
                <dd>{boutiqueInfo.name}</dd>
              </div>
              <div>
                <dt>Established Year</dt>
                <dd>{boutiqueInfo.establishedYear}</dd>
              </div>
              <div>
                <dt>Founder &amp; Designer</dt>
                <dd>{boutiqueInfo.founder}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{boutiqueInfo.role}</dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>{boutiqueInfo.experience}</dd>
              </div>
              <div>
                <dt>Designs Completed</dt>
                <dd>{boutiqueInfo.designsCompleted}</dd>
              </div>
              <div>
                <dt>Orders Served</dt>
                <dd>{boutiqueInfo.ordersServed}</dd>
              </div>
              <div>
                <dt>Boutique Location</dt>
                <dd>{boutiqueInfo.location}</dd>
              </div>
              <div>
                <dt>Specialization</dt>
                <dd>{boutiqueInfo.specialization}</dd>
              </div>
            </dl>

            <div className="about-card-cta">
              <Link to="/founder" className="btn btn-primary btn-full">
                Meet {boutiqueInfo.founder}
                <ArrowRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-padding surface-cream section4">
        <div className="container mission-vision-grid">
          <article className="mv-card luxury-card">
            <div className="mv-icon">
              <Compass size={26} />
            </div>
            <h3>Our Mission</h3>
            <p>{boutiqueInfo.mission}</p>
          </article>
          <article className="mv-card luxury-card">
            <div className="mv-icon">
              <Eye size={26} />
            </div>
            <h3>Our Vision</h3>
            <p>{boutiqueInfo.vision}</p>
          </article>
        </div>
      </section>
    </div>
  );
}