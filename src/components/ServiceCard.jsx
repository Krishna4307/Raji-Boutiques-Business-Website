import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, ShoppingBag, Clock, IndianRupee } from 'lucide-react';
import { useBoutique } from '../context/BoutiqueContext';
import './ServiceCard.css';
export default function ServiceCard({ service }) {
  const navigate = useNavigate();
  const { setSelectedCategory, setSearchQuery } = useBoutique();
  const handleViewDesigns = () => {
    setSearchQuery('');
    setSelectedCategory(service.targetCategory || 'All Designs');
    navigate('/designers');
  };
  const handleOrderNow = () => {
    navigate(`/order/${service.id}`);
  };

    return (
    <article className="service-card luxury-card">
      <div className="service-card-media">
        <img
          src={service.image}
          alt={service.name}
          className="service-card-img"
          loading="lazy"
        />
      </div>
      <div className="service-card-body">
        <h3 className="service-card-title">{service.name}</h3>
        <p className="service-card-desc">{service.description}</p>
        <div className="service-meta-box">
          <div className="service-meta-item">
            <IndianRupee size={15} />
            <div>
              <span className="meta-label">Estimated Price</span>
              <strong>{service.pricePlaceholder}</strong>
            </div>
          </div>
          <div className="service-meta-item">
            <Clock size={15} />
            <div>
              <span className="meta-label">Delivery Time</span>
              <strong>{service.deliveryPlaceholder}</strong>
            </div>
          </div>
        </div>

        <div className="service-card-actions">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleViewDesigns}
          >
            <Eye size={15} />
            View Designs
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleOrderNow}
          >
            <ShoppingBag size={15} />
            Order Now
          </button>
        </div>
      </div>
    </article>
  );
}