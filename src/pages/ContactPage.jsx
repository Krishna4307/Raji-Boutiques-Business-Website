import React from 'react';
import { Link } from 'react-router-dom';
import {MapPin,MessageCircle,Phone,Mail,Instagram,Clock,ArrowRight,Sparkles} from 'lucide-react';
import { useBoutique } from '../context/BoutiqueContext';
import './ContactPage.css';
export default function ContactPage() {
  const { boutiqueInfo, contactInfo } = useBoutique();
  return (
    <div className="contact-page">
      <section className="page-banner">
        <div className="container">
          <span className="section-kicker">
            <Sparkles size={14} /> Visit or Connect
          </span>
          <h1>Contact {contactInfo.boutiqueName}</h1>
          <p style={{width:"75%"}}>
            Visit our Kukatpally studio or connect via WhatsApp, phone, or email
            to discuss custom bridal couture, saree blouses, and alterations.
          </p>
        </div>
      </section>

       <section className="section-padding surface-ivory section2">
        <div className="container contact-main-grid">
          <div className="contact-cards-grid">
            <article className="contact-info-card luxury-card">
              <div className="contact-icon-wrap">
                <MapPin size={22} />
              </div>
              <h3>Boutique Name &amp; Address</h3>
              <p className="contact-primary-val">{contactInfo.boutiqueName}</p>
              <p className="contact-sub-val">
                {contactInfo.addressLine1}
                <br />
                {contactInfo.addressLine2}
              </p>
            </article>

            <article className="contact-info-card luxury-card">
              <div className="contact-icon-wrap">
                <MessageCircle size={22} />
              </div>
              <h3>WhatsApp</h3>
              <p className="contact-primary-val">{contactInfo.whatsappDisplay}</p>
              <a
                href={`https://wa.me/${contactInfo.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-link"
              >
                Message on WhatsApp →
              </a>
            </article>

            <article className="contact-info-card luxury-card">
              <div className="contact-icon-wrap">
                <Phone size={22} />
              </div>
              <h3>Phone Number</h3>
              <p className="contact-primary-val">{contactInfo.phoneDisplay}</p>
              <a href={contactInfo.phoneHref} className="contact-action-link">
                Call Studio →
              </a>
            </article>

             <article className="contact-info-card luxury-card">
              <div className="contact-icon-wrap">
                <Mail size={22} />
              </div>
              <h3>Email</h3>
              <p className="contact-primary-val">{contactInfo.email}</p>
              <a
                href={`mailto:${contactInfo.email}`}
                className="contact-action-link"
              >
                Send Email →
              </a>
            </article>

            <article className="contact-info-card luxury-card">
              <div className="contact-icon-wrap">
                <Instagram size={22} />
              </div>
              <h3>Instagram</h3>
              <p className="contact-primary-val">{contactInfo.instagramHandle}</p>
              <a
                href={contactInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-link"
              >
                View Studio Feed →
              </a>
            </article>

              <article className="contact-info-card luxury-card">
              <div className="contact-icon-wrap">
                <Clock size={22} />
              </div>
              <h3>Business Hours</h3>
              <div className="hours-list">
                {contactInfo.businessHours.map((slot) => (
                  <p key={slot.days} className="contact-sub-val">
                    <strong>{slot.days}:</strong> {slot.hours}
                  </p>
                ))}
              </div>
            </article>
          </div>

           <aside className="contact-studio-panel luxury-card">
            <span className="section-kicker">Personal Styling Consultation</span>
            <h2>Ready to Create Your Custom Outfit?</h2>
            <p>
              Explore our curated collection or submit your outfit measurements
              directly through our Custom Order Form to initiate a WhatsApp
              consultation with <strong>{boutiqueInfo.founder}</strong>.
            </p>
            <div className="studio-panel-actions">
              <Link to="/order/custom" className="btn btn-primary btn-full">
                Open Custom Order Form
                <ArrowRight size={16} />
              </Link>
              <Link to="/designers" className="btn btn-outline btn-full">
                Browse Designer Collections
              </Link>
              <Link to="/services" className="btn btn-ghost btn-full">
                View All 10 Boutique Services
              </Link>
            </div>
            {/* <p className="contact-placeholder-note">
              Note: Temporary placeholder contact details are currently displayed
              and can be updated directly in <code>src/data/boutiqueData.js</code>.
            </p> */}
          </aside>

          </div>
      </section>
    </div>
  );
}