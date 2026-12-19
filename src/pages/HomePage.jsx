import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Sparkles,
  CheckCircle2,
  MapPin,
  Scissors,
} from 'lucide-react';
import { useBoutique } from '../context/BoutiqueContext';
import DesignCard from '../components/DesignCard';
import ServiceCard from '../components/ServiceCard';
import './HomePage.css';
export default function HomePage() {
  const { boutiqueInfo, designerInfo, designsCollection, services } = useBoutique();
  const featuredDesigns = designsCollection.slice(0, 3);
  const previewServices = services.slice(0, 4);

    return (
    <div className="home-page">
      {/* 1. Luxury Hero Section */}
      <section className="hero-section section1">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="eyebrow-badge">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>
                Est. {boutiqueInfo.establishedYear} · {boutiqueInfo.location}
              </span>
            </div>
            <h1 className="hero-title">
              <span className="hero-kicker">{boutiqueInfo.name}</span>
              {boutiqueInfo.tagline}
            </h1>
            <p className="hero-description">
              Handcrafted bridal couture, intricate Maggam &amp; Aari embroidery,
              and personalized ethnic ensembles thoughtfully tailored by{' '}
              <strong>{boutiqueInfo.founder}</strong>.
            </p>
            <div className="hero-cta-group">
              <Link to="/designers" className="btn btn-primary btn-lg">
                Explore Collections
                <ArrowRight size={18} />
              </Link>
              <Link to="/services" className="btn btn-outline btn-lg">
                Our Services
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-arch-frame">
              <img
                src={designsCollection[1].image}
                alt="Raji Boutiques Luxury Indian Bridal Couture"
                className="hero-arch-img"
              />
              <div className="hero-floating-card">
                <span className="floating-label">Atelier Milestone</span>
                <strong>{boutiqueInfo.ordersServed} Orders Served</strong>
                <span>{boutiqueInfo.designsCompleted} Signature Designs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Boutique Achievements Band */}
      <section className="achievements-band" aria-label="Boutique Achievements">
        <div className="container achievements-grid">
          <article className="achievement-item">
            <span className="achievement-num">{boutiqueInfo.establishedYear}</span>
            <span className="achievement-label">Established Year</span>
            <span className="achievement-note">Kukatpally, Hyderabad</span>
          </article>
          <article className="achievement-item">
            <span className="achievement-num">{boutiqueInfo.experience}</span>
            <span className="achievement-label">Boutique Experience</span>
            <span className="achievement-note">Bespoke Couture Craft</span>
          </article>
          <article className="achievement-item">
            <span className="achievement-num">{boutiqueInfo.designsCompleted}</span>
            <span className="achievement-label">Designs Completed</span>
            <span className="achievement-note">Original Concepts</span>
          </article>
          <article className="achievement-item">
            <span className="achievement-num">{boutiqueInfo.ordersServed}</span>
            <span className="achievement-label">Orders Served</span>
            <span className="achievement-note">Delivered On Time</span>
          </article>
        </div>
      </section>

      {/* 3. About Boutique Introduction */}
      <section className="section-padding surface-ivory section3">
        <div className="container home-about-grid">
          <div className="home-about-media">
            <img
              src={designsCollection[0].image}
              alt="Traditional Indian Silk Drapes at Raji Boutiques"
              className="home-about-img"
              loading="lazy"
            />
          </div>
          <div className="home-about-copy">
            <span className="section-kicker">
              <Sparkles size={14} /> About Boutique
            </span>
            <h2 className="section-title">
              Where Heritage Craft Meets Personalized Elegance
            </h2>
            <div className="ornament-divider left">
              <span />
            </div>
            <p className="about-lead">{boutiqueInfo.intro}</p>
            <div className="about-location-pill">
              <MapPin size={17} />
              <span>{boutiqueInfo.location}</span>
            </div>
            <div className="home-about-actions">
              <Link to="/about" className="btn btn-outline">
                Read Our Story
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Visit Studio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Designs */}
      <section className="section-padding surface-cream section4">
        <div className="container">
          <div className="section-header center">
            <span className="section-kicker">Curated Showcase</span>
            <h2 className="section-title">Featured Designs</h2>
            <div className="ornament-divider">
              <span />
            </div>
            <p className="section-subtitle">
              Discover signature traditional sarees, royal bridal ensembles, and
              hand-embroidered designer blouses—inspect every piece in 360° 3D.
            </p>
          </div>
          <div className="three-col-grid">
            {featuredDesigns.map((design) => (
              <DesignCard key={design.id} design={design}/>
            ))}
          </div>
          <div className="section-footer-cta">
            <Link to="/designers" className="btn btn-primary btn-lg">
              Explore All Collections
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Our Services Preview */}
      <section className="section-padding surface-ivory section5">
        <div className="container">
          <div className="section-header center">
            <span className="section-kicker">
              <Scissors size={14} /> Tailored Craftsmanship
            </span>
            <h2 className="section-title">Our Services Preview</h2>
            <div className="ornament-divider">
            </div>
            <p className="section-subtitle">
              From classic blouse stitching and delicate Maggam embroidery to
              custom outfit designing and precision alterations.
            </p>
          </div>
          <div className="four-col-grid">
            {previewServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="section-footer-cta">
            <Link to="/services" className="btn btn-gold btn-lg">
              View All 10 Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Meet Our Designer Section */}
      <section className="section-padding surface-beige section6">
        <div className="container home-designer-grid">
          <div className="home-designer-visual">
            <img
              src={designerInfo.image}
              alt={designerInfo.imageAlt}
              className="home-designer-img"
              loading="lazy"
            />
          </div>
          <div className="home-designer-copy">
            <span className="section-kicker">
              <Award size={14} /> Meet Our Designer
            </span>
            <h2 className="section-title">{designerInfo.name}</h2>
            <p className="designer-role-line">{designerInfo.role}</p>
            <div className="ornament-divider left">
              <span />
            </div>
            <p className="designer-intro-copy">{designerInfo.intro}</p>
            <ul className="designer-highlight-skills">
              {designerInfo.skills.slice(0, 6).map((skill) => (
                <li key={skill}>
                  <CheckCircle2 size={16} />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
            <div className="home-about-actions">
              <Link to="/founder" className="btn btn-primary">
                View Full Founder Profile
                <ArrowRight size={16} />
              </Link>
              <Link to="/order/custom" className="btn btn-outline">
                Start Custom Order
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}