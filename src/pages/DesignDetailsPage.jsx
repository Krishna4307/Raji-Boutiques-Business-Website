import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {ArrowLeft,ArrowRight,Box,Clock,Image as ImageIcon,Layers,Ruler,Sparkles} from 'lucide-react';
import { useBoutique } from '../context/BoutiqueContext';
import Outfit3DViewer from '../components/Outfit3DViewer';
import './DesignDetailsPage.css';

export default function DesignDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { designsCollection, setSelectedDesignId } = useBoutique();
  const design = designsCollection.find(
    (item) => item.id.toLowerCase() === (id || '').toLowerCase()
  );

  const [viewMode, setViewMode] = useState('3d');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  useEffect(() => {
    if (design) {
      setSelectedDesignId(design.id);
      setActiveImageIndex(0);
      setSelectedSize(design.availableSizes[0] || '');
    }
  }, [design, setSelectedDesignId]);

  if (!design) {
    return (
      <section className="section-padding surface-ivory">
        <div className="container not-found-box luxury-card">
          <h2>Design Not Found</h2>
          <p>
            We could not find the requested design in our current collection.
            Please explore all available boutique designs.
          </p>
          <Link to="/designers" className="btn btn-primary">
            Back to Designer Collections
          </Link>
        </div>
      </section>
    );
  }

   const activePhoto = design.gallery[activeImageIndex] || {
    label: design.name,
    src: design.image,
  };

  return (
    <div className="design-details-page">
      <div className="details-breadcrumb-bar">
        <div className="container breadcrumb-inner">
          <Link to="/designers" className="back-link">
            <ArrowLeft size={16} /> Back to Designer Collections
          </Link>
          <span className="design-code-tag">Design ID: {design.designCode}</span>
        </div>
      </div>

      <section className="section-padding-sm surface-ivory section1">
        <div className="container details-main-grid">
          {/* Left Stage: Interactive 3D Viewer & Image Gallery */}
          <div className="details-visual-stage">
            <div className="stage-mode-switcher" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === '3d'}
                className={`mode-btn${viewMode === '3d' ? ' active' : ''}`}
                onClick={() => setViewMode('3d')}
              >
                <Box size={16} /> 3D Interactive Viewer
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'gallery'}
                className={`mode-btn${viewMode === 'gallery' ? ' active' : ''}`}
                onClick={() => setViewMode('gallery')}
              >
                <ImageIcon size={16} /> Image Gallery
              </button>
            </div>

            {viewMode === '3d' ? (
              <Outfit3DViewer design={design} />
            ) : (
              <div className="gallery-stage-card">
                <div className="gallery-main-frame">
                  <img
                    src={activePhoto.src}
                    alt={`${design.name} — ${activePhoto.label}`}
                    className="gallery-main-img"
                  />
                  <span className="gallery-caption-pill">{activePhoto.label}</span>
                </div>
              </div>
            )}

            {/* Thumbnail Strip (clickable to switch gallery image & view) */}
            <div className="gallery-thumb-strip">
              {design.gallery.map((photo, index) => (
                <button
                  key={photo.label}
                  type="button"
                  className={`thumb-btn${
                    viewMode === 'gallery' && activeImageIndex === index
                      ? ' active'
                      : ''
                  }`}
                  onClick={() => {
                    setActiveImageIndex(index);
                    setViewMode('gallery');
                  }}
                >
                  <img src={photo.src} alt={photo.label} />
                  <span>{photo.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Design Specifications & Order Button */}
          <div className="details-info-col">
            <span className="section-kicker">{design.category}</span>
            <h1 className="details-title">{design.name}</h1>
            <p className="details-price">{design.priceFormatted}</p>
            <div className="ornament-divider left">
              <span />
            </div>
            <p className="details-description">{design.description}</p>
            <div className="details-spec-panel">
              <div className="details-spec-item">
                <Layers size={18} />
                <div>
                  <span className="spec-label">Fabric Details</span>
                  <strong>{design.fabric}</strong>
                </div>
              </div>
              <div className="details-spec-item">
                <Clock size={18} />
                <div>
                  <span className="spec-label">Estimated Delivery Time</span>
                  <strong>{design.deliveryTime}</strong>
                </div>
              </div>

              <div className="details-spec-item">
                <Sparkles size={18} />
                <div>
                  <span className="spec-label">Customization Information</span>
                  <strong>{design.customization}</strong>
                </div>
              </div>
            </div>
            <div className="details-sizes-block">
              <span className="sizes-heading">
                <Ruler size={16} /> Available Sizes
              </span>
              <div className="sizes-grid">
                {design.availableSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`size-option-btn${
                      selectedSize === size ? ' selected' : ''
                    }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="details-action-box">
              <button
                type="button"
                className="btn btn-primary btn-lg btn-full"
                onClick={() => navigate(`/order/${design.id}`)}
              >
                Order This Design
                <ArrowRight size={18} />
              </button>
              <Link to="/contact" className="btn btn-outline btn-full">
                Ask Designer Before Ordering
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}