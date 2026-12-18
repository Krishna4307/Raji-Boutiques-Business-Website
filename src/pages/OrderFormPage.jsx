import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useBoutique } from '../context/BoutiqueContext';
import './OrderFormPage.css';
export default function OrderFormPage() {
  const { id } = useParams();
  const {designsCollection,services,contactInfo,privacyNotice,orderFormData,updateOrderField,getItemByOrderId} = useBoutique();
  const matchedItem = getItemByOrderId(id);

  useEffect(() => {
    if (matchedItem) {
      updateOrderField('selectedDesignName', matchedItem.name);
    } else if (id === 'custom') {
      updateOrderField('selectedDesignName', 'Custom Bespoke Outfit Design');
    } else if (!orderFormData.selectedDesignName) {
      updateOrderField('selectedDesignName', designsCollection[0].name);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const [errors, setErrors] = useState({});
  const [preparedWhatsApp, setPreparedWhatsApp] = useState(null);
  const selectableNames = [
    ...designsCollection.map((d) => `${d.name} (${d.designCode})`),
    ...services.map((s) => s.name),
    'Custom Bespoke Outfit Design',
  ];

  const validateForm = () => {
    const nextErrors = {};
    if (!orderFormData.selectedDesignName.trim()) {
      nextErrors.selectedDesignName = 'Please select or enter a design name.';
    }
    if (!orderFormData.customerName.trim() || orderFormData.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name (at least 2 characters).';
    }
    const ageNum = Number(orderFormData.customerAge);
    if (!orderFormData.customerAge || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 110) {
      nextErrors.customerAge = 'Please enter a valid age between 1 and 110.';
    }
    if (!orderFormData.requiredDeliveryDate) {
      nextErrors.requiredDeliveryDate = 'Please select your required delivery date.';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selectedDate = new Date(orderFormData.requiredDeliveryDate);
      if (selectedDate < today) {
        nextErrors.requiredDeliveryDate = 'Delivery date cannot be in the past.';
      }
    }

    if (!orderFormData.streetAddress.trim() || orderFormData.streetAddress.trim().length < 5) {
      nextErrors.streetAddress = 'Please enter your street address.';
    }
    if (!orderFormData.city.trim() || orderFormData.city.trim().length < 2) {
      nextErrors.city = 'Please enter your city.';
    }
    if (!orderFormData.measurements.trim() || orderFormData.measurements.trim().length < 6) {
      nextErrors.measurements =
        'Please provide outfit measurements, size preference, or fitting notes.';
    }

    const emailVal = orderFormData.gmailAddress.trim();
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;
    if (!emailVal) {
      nextErrors.gmailAddress = 'Please enter your Gmail address.';
    } else if (!gmailRegex.test(emailVal)) {
      nextErrors.gmailAddress =
        'Please enter a valid Gmail address ending in @gmail.com.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;
    const messageLines = [
      'Namaste Raji Boutiques! I would like to share a custom outfit inquiry:',
      '',
      `*Selected Design:* ${orderFormData.selectedDesignName}`,
      `*Customer Name:* ${orderFormData.customerName.trim()}`,
      `*Customer Age:* ${orderFormData.customerAge}`,
      `*Required Delivery Date:* ${orderFormData.requiredDeliveryDate}`,
      `*Street Address:* ${orderFormData.streetAddress.trim()}`,
      `*City:* ${orderFormData.city.trim()}`,
      `*Gmail Address:* ${orderFormData.gmailAddress.trim()}`,
      '',
      '*Outfit Measurements & Sizes:*',
      orderFormData.measurements.trim(),
    ];

    const formattedMessage = messageLines.join('\n');
    const whatsappUrl = `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;
    setPreparedWhatsApp({
      url: whatsappUrl,
      message: formattedMessage,
    });
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleFieldChange = (field, value) => {
    updateOrderField(field, value);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="order-page">
      <section className="page-banner">
        <div className="container">
          <span className="section-kicker">Bespoke Order Inquiry</span>
          <h1>Custom Order Form</h1>
          <p style={{width:"90%"}}>
            Share your measurements and occasion date below to prepare a
            personalized WhatsApp message directly for Raji Setti.
          </p>
        </div>
      </section>

      <section className="section-padding surface-ivory section2">
        <div className="container order-layout-grid">
          {/* Form Column */}
          <div className="order-form-card luxury-card">
            <div className="order-card-header">
              <Link to="/designers" className="back-inline-link">
                <ArrowLeft size={15} /> Browse Collections
              </Link>
              <h2>Order Requirement Details</h2>
              {matchedItem && (
                <div className="selected-preview-strip">
                  <img src={matchedItem.image} alt={matchedItem.name} />
                  <div>
                    <strong>{matchedItem.rawName}</strong>
                    <span>{matchedItem.subtitle}</span>
                    <span>Est. Delivery: {matchedItem.deliveryTime}</span>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} noValidate className="order-form">
              <div className="form-group">
                <label htmlFor="selectedDesignName">1. Selected Design Name *</label>
                <select
                  id="selectedDesignName"
                  value={orderFormData.selectedDesignName}
                  onChange={(e) =>
                    handleFieldChange('selectedDesignName', e.target.value)
                  }
                >
                  {!selectableNames.includes(orderFormData.selectedDesignName) &&
                    orderFormData.selectedDesignName && (
                      <option value={orderFormData.selectedDesignName}>
                        {orderFormData.selectedDesignName}
                      </option>
                    )}
                  {selectableNames.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                {errors.selectedDesignName && (
                  <span className="field-error">{errors.selectedDesignName}</span>
                )}
              </div>

              <div className="form-two-col">
                <div className="form-group">
                  <label htmlFor="customerName">2. Customer Name *</label>
                  <input
                    id="customerName"
                    type="text"
                    placeholder="e.g. Ananya Sharma"
                    value={orderFormData.customerName}
                    onChange={(e) =>
                      handleFieldChange('customerName', e.target.value)
                    }
                  />
                  {errors.customerName && (
                    <span className="field-error">{errors.customerName}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="customerAge">3. Customer Age *</label>
                  <input
                    id="customerAge"
                    type="number"
                    min="1"
                    max="110"
                    placeholder="e.g. 26"
                    value={orderFormData.customerAge}
                    onChange={(e) =>
                      handleFieldChange('customerAge', e.target.value)
                    }
                  />
                  {errors.customerAge && (
                    <span className="field-error">{errors.customerAge}</span>
                  )}
                </div>
              </div>

              <div className="form-two-col">
                <div className="form-group">
                  <label htmlFor="requiredDeliveryDate">
                    4. Required Delivery Date *
                  </label>
                  <input
                    id="requiredDeliveryDate"
                    type="date"
                    value={orderFormData.requiredDeliveryDate}
                    onChange={(e) =>
                      handleFieldChange('requiredDeliveryDate', e.target.value)
                    }
                  />
                  {errors.requiredDeliveryDate && (
                    <span className="field-error">
                      {errors.requiredDeliveryDate}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="gmailAddress">8. Gmail Address *</label>
                  <input
                    id="gmailAddress"
                    type="email"
                    placeholder="yourname@gmail.com"
                    value={orderFormData.gmailAddress}
                    onChange={(e) =>
                      handleFieldChange('gmailAddress', e.target.value)
                    }
                  />
                  {errors.gmailAddress && (
                    <span className="field-error">{errors.gmailAddress}</span>
                  )}
                </div>
              </div>

              <div className="form-two-col">
                <div className="form-group">
                  <label htmlFor="streetAddress">5. Street Address *</label>
                  <input
                    id="streetAddress"
                    type="text"
                    placeholder="House No, Street, Area"
                    value={orderFormData.streetAddress}
                    onChange={(e) =>
                      handleFieldChange('streetAddress', e.target.value)
                    }
                  />
                  {errors.streetAddress && (
                    <span className="field-error">{errors.streetAddress}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="city">6. City *</label>
                  <input
                    id="city"
                    type="text"
                    placeholder="e.g. Hyderabad"
                    value={orderFormData.city}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                  />
                  {errors.city && (
                    <span className="field-error">{errors.city}</span>
                  )}
                </div>
              </div>

              <div className="form-group" style={{marginBottom:"12px"}}>
                <label htmlFor="measurements">
                  7. Outfit Measurements and Sizes *
                </label>
                <textarea
                  id="measurements"
                  rows={5}
                  placeholder="Share standard size (S/M/L) or exact measurements: Bust, Waist, Shoulder, Sleeve length, Blouse/Skirt length, neckline preference..."
                  value={orderFormData.measurements}
                  onChange={(e) =>
                    handleFieldChange('measurements', e.target.value)
                  }
                />
                {errors.measurements && (
                  <span className="field-error">{errors.measurements}</span>
                )}
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-full">
                <MessageCircle size={19} />
                Send to Designer WhatsApp
              </button>
            </form>

            {preparedWhatsApp && (
              <div className="whatsapp-preview-card" role="status">
                <div className="wp-header">
                  <CheckCircle2 size={20} />
                  <h3>WhatsApp Message Ready for Your Confirmation</h3>
                </div>
                <p className="wp-note">
                  Your order is <strong>not</strong> submitted automatically.
                  Please review your formatted message and confirm sending inside
                  WhatsApp.
                </p>
                <pre className="wp-message-box">{preparedWhatsApp.message}</pre>
                <a
                  href={preparedWhatsApp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Open WhatsApp to Confirm &amp; Send
                  <ExternalLink size={16} />
                </a>
              </div>
            )}
          </div>

          {/* Privacy Column */}
          <aside className="privacy-side-panel">
            <div className="privacy-card luxury-card">
              <div className="privacy-icon-badge">
                <ShieldCheck size={28} />
              </div>
              <h2>{privacyNotice.heading}</h2>
              {privacyNotice.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="whatsapp-info-note luxury-card">
              <h3>How WhatsApp Ordering Works</h3>
              <ol>
                <li>Fill in your design, delivery date, and measurement details.</li>
                <li>
                  Click <strong>Send to Designer WhatsApp</strong> to generate your
                  formatted inquiry.
                </li>
                <li>
                  Review the message in WhatsApp and press Send to confirm directly
                  with Raji Boutiques.
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}