import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Layers, Ruler, Sparkles } from 'lucide-react';
import { useBoutique } from '../context/BoutiqueContext';
import './DesignCard.css';

export default function DesignCard({ design }) {
  const { setSelectedDesignId } = useBoutique();
  return (
    <article className="design-card luxury-card">
      <div className="design-card-media">
        <img
          src={design.image}
          alt={design.name}
          className="design-card-img"
          loading="lazy"
        />
        <span className="design-category-pill">{design.category}</span>
        <span className="design-id-pill">{design.designCode}</span>
      </div>

      <div className="design-card-body">
        <div className="design-card-top">
          <h3 className="design-card-title">{design.name}</h3>
          <p className="design-card-price">{design.priceFormatted}</p>
        </div>
        <p className="design-card-desc">{design.description}</p>

        <dl className="design-card-specs">
          <div className="spec-row">
            <dt>
              <Layers size={14} /> Fabric
            </dt>
            <dd>{design.fabric}</dd>
          </div>
          <div className="spec-row">
            <dt>
              <Clock size={14} /> Delivery
            </dt>
            <dd>{design.deliveryTime}</dd>
          </div>
          <div className="spec-row">
            <dt>
              <Sparkles size={14} /> Customization
            </dt>
            <dd>{design.customization}</dd>
          </div>
          <div className="spec-row">
            <dt>
              <Ruler size={14} /> Sizes
            </dt>
            <dd className="size-pills">
              {design.availableSizes.map((size) => (
                <span key={size} className="size-chip">
                  {size}
                </span>
              ))}
            </dd>
          </div>
        </dl>
        
        <div className="design-card-actions">
          <Link
            to={`/design/${design.id}`}
            onClick={() => setSelectedDesignId(design.id)}
            className="btn btn-primary btn-full"
          >
            Get This Design
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}