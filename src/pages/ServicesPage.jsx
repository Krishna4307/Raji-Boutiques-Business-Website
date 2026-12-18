import React from 'react';
import { Scissors } from 'lucide-react';
import { useBoutique } from '../context/BoutiqueContext';
import ServiceCard from '../components/ServiceCard';
import './ServicesPage.css';
export default function ServicesPage() {
  const { services } = useBoutique();

   return (
    <div className="services-page">
      <section className="page-banner">
        <div className="container">
          <span className="section-kicker">
            <Scissors size={14} /> Atelier Craftsmanship
          </span>
          <h1>Our Boutique Services</h1>
          <p>
            Ten specialized tailoring, embroidery, and custom designing services
            crafted with precision fit and timely delivery.
          </p>
        </div>
      </section>

      <section className="section-padding surface-ivory section2">
        <div className="container">
          <div className="services-cards-grid">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <p className="services-placeholder-note">
            Note: Displayed service prices and delivery timelines are placeholders
            and may vary based on fabric complexity and hand-embroidery density.
          </p>
        </div>
      </section>
    </div>
  );
}