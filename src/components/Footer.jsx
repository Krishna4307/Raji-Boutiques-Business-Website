import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useBoutique } from '../context/BoutiqueContext';
import BrandLogo from './BrandLogo';
import './Footer.css';

export default function Footer() {
  const { boutiqueInfo, contactInfo } = useBoutique();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <BrandLogo light showTagline />
          <p className="footer-tagline">"{boutiqueInfo.tagline}"</p>
          <p className="footer-summary">
            Founded in {boutiqueInfo.establishedYear} by {boutiqueInfo.founder} in{' '}
            {boutiqueInfo.location}. Handcrafted bridal couture, Maggam &amp; Aari
            embroidery, and tailored Indian silhouettes.
          </p>
        </div>

        <div className="footer-column">
          <h3>Boutique Navigation</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Boutique</Link></li>
            <li><Link to="/designers">Designer Collections</Link></li>
            <li><Link to="/services">Our Services</Link></li>
            <li><Link to="/founder">Founder Profile</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

         <div className="footer-column">
          <h3>Signature Offerings</h3>
          <ul>
            <li><Link to="/services">Bridal &amp; Designer Blouses</Link></li>
            <li><Link to="/services">Maggam &amp; Aari Embroidery</Link></li>
            <li><Link to="/services">Custom Outfit Designing</Link></li>
            <li><Link to="/services">Dress &amp; Frock Stitching</Link></li>
            <li><Link to="/services">Measurements &amp; Alterations</Link></li>
          </ul>
        </div>

          <div className="footer-column">
          <h3>Visit &amp; Connect</h3>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={16} />
              <span>{contactInfo.fullAddress}</span>
            </li>
            <li>
              <Phone size={16} />
              <span>{contactInfo.phoneDisplay}</span>
            </li>
            <li>
              <Mail size={16} />
              <span>{contactInfo.email}</span>
            </li>
            <li>
              <Clock size={16} />
              <span>{contactInfo.businessHours[0].days}: {contactInfo.businessHours[0].hours}</span>
            </li>
          </ul>
        </div>
      </div>

       <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>
            &copy; {new Date().getFullYear()} {boutiqueInfo.name}. All rights reserved.
          </span>
          <span>
            Est. {boutiqueInfo.establishedYear} · {boutiqueInfo.founder},{' '}
            {boutiqueInfo.role}
          </span>
        </div>
      </div>
    </footer>
  );
}