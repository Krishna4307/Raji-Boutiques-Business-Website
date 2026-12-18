import designerRajiCharacter from '../assets/images/designer-raji-character.jpeg';
// // Design sample photographs (replaceable placeholders until studio portfolio photos are uploaded)
import designTraditionalSaree from '../assets/images/design-traditional-saree.jpg';
import designDesignerBlouse from '../assets/images/design-designer-blouse.jpg';
import designEthnicWear from '../assets/images/design-ethnic-wear.jpg';
import designCustomizedOutfit from '../assets/images/design-customized-outfit.jpg';
import occasionWedding from '../assets/images/occasion-wedding.jpg';
import occasionEngagement from '../assets/images/occasion-engagement.jpg';
// 10 distinct service-specific illustrations
import simpleBlouseImg from '../assets/images/simple-blouse.svg';
import designerBlouseImg from '../assets/images/designer-blouse.svg';
import bridalBlouseImg from '../assets/images/bridal-blouse.svg';
import maggamWorkImg from '../assets/images/maggam-work.svg';
import aariEmbroideryImg from '../assets/images/aari-embroidery.svg';
import dressStitchingImg from '../assets/images/dress-stitching.svg';
import frockStitchingImg from '../assets/images/frock-stitching.svg';
import customOutfitImg from '../assets/images/custom-outfit.svg';
import measurementsFittingImg from '../assets/images/measurements-fitting.svg';
import garmentAlterationsImg from '../assets/images/garment-alterations.svg';

export const BOUTIQUE_INFO = {
  name: 'Raji Boutiques',
  tagline: 'Where Tradition Meets Elegance, and Every Design Tells a Story.',
  establishedYear: '2023',
  experience: '3.8 Years',
  founder: 'Raji Setti',
  role: 'Founder & Lead Fashion Designer',
  location: 'Balakrishna Nagar, Kukatpally, Hyderabad',
  designsCompleted: '20+',
  ordersServed: '170+',
  specialization: 'N/A (to be updated later)',
  intro:
    'Raji Boutiques is a luxury Indian fashion boutique nestled in Balakrishna Nagar, Kukatpally, Hyderabad. Founded in 2023 by Raji Setti, our atelier celebrates timeless Indian textiles, bespoke tailoring, and soulful craftsmanship—crafting outfits that carry grace, comfort, and personal meaning.',
  mission:
    'To craft thoughtfully tailored Indian and contemporary ethnic ensembles with uncompromising attention to fit, fabric integrity, and on-time delivery so every client steps into her celebration feeling radiant and confident.',
  vision:
    'To grow as a trusted neighborhood luxury atelier where heritage needlework—like Maggam, Aari, and bridal blouse artistry—meets modern silhouettes and personalized design storytelling.',
};

export const DESIGNER_INFO = {
  name: 'Raji Setti',
  role: 'Founder & Lead Fashion Designer',
  experience: '3.8 Years',
  establishedYear: '2023',
  ordersServed: '170+',
  designsCompleted: '20+',
  location: 'Balakrishna Nagar, Kukatpally, Hyderabad',
  image: designerRajiCharacter,
  imageAlt: 'Raji Setti — Founder & Lead Fashion Designer at Raji Boutiques',
  intro:
    'With 3.8 years of dedicated experience in bespoke Indian fashion designing and over 170 client orders completed since founding Raji Boutiques in 2023, Raji Setti brings precision tailoring, refined color sensibility, and heartfelt customer care to every piece. From delicate everyday saree blouses to heirloom bridal couture, each garment is personally guided from initial measurement to final fitting.',
  skills: [
    'Creative Fashion Designing',
    'On-Time Order Delivery',
    'Customized Outfit Designing',
    'Attention to Detail',
    'Quality Craftsmanship',
    'Customer Satisfaction',
    'Unique Design Concepts',
    'Reliable Customer Service',
    'Consistent Design Quality',
    'Dedicated Workmanship',
  ],
};

export const DESIGN_CATEGORIES = [
  'All Designs',
  'Traditional Wear',
  'Bridal Wear',
  'Designer Blouses',
  'Party Wear',
  'Custom Designs',
];

export const DESIGNS_COLLECTION = [
  {
    id: 'rb-tw-01',
    designCode: 'RB-TW-01',
    name: 'Kanjeevaram Heritage Ivory & Burgundy Saree Set',
    category: 'Traditional Wear',
    price: 7500,
    priceFormatted: '₹7,500 (Sample)',
    fabric: 'Pure Mulberry Kanjeevaram Silk & Antique Gold Zari',
    description:
      'A classic warm-ivory handloom silk drape framed with deep burgundy korvai borders and antique gold zari temple motifs, paired with a tailored traditional silk blouse.',
    deliveryTime: '7–10 Days (Sample Estimate)',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    customization: 'Custom blouse neckline, sleeve length, and border zari accents available.',
    image: designTraditionalSaree,
    gallery: [
      { label: 'Full Editorial View', src: designTraditionalSaree },
      { label: 'Blouse Craft Preview', src: designDesignerBlouse },
      { label: 'Festive Drape Detail', src: occasionWedding },
    ],
     model3d: {
      silhouette: 'saree',
      primaryColor: '#F5EAD8',
      secondaryColor: '#641E2B',
      zariColor: '#C59E59',
    },
  },
  {
    id: 'rb-bw-02',
    designCode: 'RB-BW-02',
    name: 'Muhurtham Royal Burgundy & Gold Bridal Ensemble',
    category: 'Bridal Wear',
    price: 18500,
    priceFormatted: '₹18,500 (Sample)',
    fabric: 'Pure Raw Silk & Micro-Velvet with Hand Zardosi Work',
    description:
      'Regal deep burgundy bridal couture richly embellished with antique gold kasab, pearl detailing, and sculpted bridal blouse work designed for wedding ceremonies.',
    deliveryTime: '14–21 Days (Sample Estimate)',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Bridal Fit'],
    customization: 'Personalized bridal motifs, custom dupatta border, and padded blouse tailoring.',
    image: occasionWedding,
    gallery: [
      { label: 'Bridal Lookbook', src: occasionWedding },
      { label: 'Embroidery Close-Up', src: designDesignerBlouse },
      { label: 'Reception Styling', src: occasionEngagement },
    ],
     model3d: {
      silhouette: 'lehenga',
      primaryColor: '#641E2B',
      secondaryColor: '#48121C',
      zariColor: '#D4AF6A',
    },
  },
  {
    id: 'rb-db-03',
    designCode: 'RB-DB-03',
    name: 'Zardosi & Maggam Handcrafted Designer Blouse',
    category: 'Designer Blouses',
    price: 4800,
    priceFormatted: '₹4,800 (Sample)',
    fabric: 'Pure Raw Silk with Pure Cotton Lining',
    description:
      'Bespoke deep burgundy designer blouse featuring intricate hand-worked Maggam beadwork, antique gold floral vines, sculpted back neckline, and handcrafted tassels.',
    deliveryTime: '5–8 Days (Sample Estimate)',
    availableSizes: ['32', '34', '36', '38', '40', 'Custom Fit'],
    customization: 'Choice of sweetheart, boat, or deep-U back neck with custom sleeve embroidery.',
    image: designDesignerBlouse,
    gallery: [
      { label: 'Front & Sleeve Detail', src: designDesignerBlouse },
      { label: 'Paired Saree Look', src: designTraditionalSaree },
      { label: 'Bridal Variation', src: occasionWedding },
    ],
    model3d: {
      silhouette: 'blouse',
      primaryColor: '#641E2B',
      secondaryColor: '#F3E7D3',
      zariColor: '#C9A15A',
    },
  },
  {
    id: 'rb-pw-04',
    designCode: 'RB-PW-04',
    name: 'Champagne Ivory & Gold Reception Lehenga',
    category: 'Party Wear',
    price: 13500,
    priceFormatted: '₹13,500 (Sample)',
    fabric: 'Silk Organza & Soft Satin Lining with Sequin Zari',
    description:
      'Luminous warm-beige and champagne party-wear lehenga with delicate scalloped borders and lightweight sheer dupatta crafted for sangeet, engagement, and evening receptions.',
    deliveryTime: '10–14 Days (Sample Estimate)',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    customization: 'Adjustable flare volume, choli length customization, and shade variations.',
    image: occasionEngagement,
    gallery: [
      { label: 'Occasion Showcase', src: occasionEngagement },
      { label: 'Ethnic Silhouette', src: designEthnicWear },
      { label: 'Draped Alternative', src: designCustomizedOutfit },
    ],
    model3d: {
      silhouette: 'lehenga',
      primaryColor: '#E8D6BC',
      secondaryColor: '#B08D57',
      zariColor: '#DFC086',
    },
  },
  {
    id: 'rb-tw-05',
    designCode: 'RB-TW-05',
    name: 'Ivory Kalidar Heritage Anarkali Gown',
    category: 'Traditional Wear',
    price: 9200,
    priceFormatted: '₹9,200 (Sample)',
    fabric: 'Chanderi Silk & Gota Patti Gold Trim',
    description:
      'Graceful multi-panel ivory Anarkali dress featuring subtle antique gold yoke embroidery, crisp vertical pleats, and fluid movement for festive celebrations.',
    deliveryTime: '8–12 Days (Sample Estimate)',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    customization: 'Sleeve length, yoke embroidery density, and dupatta pairing customizable.',
    image: designEthnicWear,
    gallery: [
      { label: 'Full Anarkali View', src: designEthnicWear },
      { label: 'Engagement Styling', src: occasionEngagement },
      { label: 'Custom Gown Variant', src: designCustomizedOutfit },
    ],
    model3d: {
      silhouette: 'anarkali',
      primaryColor: '#F8F0E3',
      secondaryColor: '#641E2B',
      zariColor: '#B89252',
    },
  },
  {
    id: 'rb-cd-06',
    designCode: 'RB-CD-06',
    name: 'Bespoke Indo-Western Draped Couture Outfit',
    category: 'Custom Designs',
    price: 11800,
    priceFormatted: '₹11,800 (Sample)',
    fabric: 'Silk Crepe & Handwoven Zari Accent Panel',
    description:
      'A made-to-measure contemporary Indian couture silhouette blending structured draping, subtle metallic zari accents, and personalized tailoring tailored solely to your measurements.',
    deliveryTime: '12–16 Days (Sample Estimate)',
    availableSizes: ['Custom Fit Only', 'XS', 'S', 'M', 'L', 'XL'],
    customization: 'Fully bespoke color palette, drape placement, and embroidery motif selection.',
    image: designCustomizedOutfit,
    gallery: [
      { label: 'Bespoke Drape View', src: designCustomizedOutfit },
      { label: 'Anarkali Inspiration', src: designEthnicWear },
      { label: 'Blouse Detailing', src: designDesignerBlouse },
    ],
    model3d: {
      silhouette: 'gown',
      primaryColor: '#7A2736',
      secondaryColor: '#EFE3CE',
      zariColor: '#C59E59',
    },
  },
];

export const SERVICES_LIST = [
  {
    id: 'service-simple-blouse',
    name: 'Simple Blouse Stitching',
    image: simpleBlouseImg,
    description:
      'Clean, comfortable everyday and festive saree blouses tailored with crisp princess-cut or darted fitting, smooth lining, and neat piping finish.',
    pricePlaceholder: '₹900 -₹1000',
    deliveryPlaceholder: '3–4 Days',
    targetCategory: 'Designer Blouses',
  },

   {
    id: 'service-designer-blouse',
    name: 'Designer Blouse Stitching',
    image: designerBlouseImg,
    description:
      'Stylish sculpted necklines, statement back cut-outs, puff or ruffled sleeves, and bespoke zari trimmings crafted to elevate every saree drape.',
    pricePlaceholder: '₹800 – ₹850',
    deliveryPlaceholder: '5–7 Days',
    targetCategory: 'Designer Blouses',
  },

  {
    id: 'service-bridal-blouse',
    name: 'Bridal Blouse Stitching',
    image: bridalBlouseImg,
    description:
      'Structured bridal blouses with padded support, delicate pearl tassels, and rich hand-finished embroidery tailored for muhurtham and reception sarees.',
    pricePlaceholder: '₹850+',
    deliveryPlaceholder: '10–14 Days',
    targetCategory: 'Bridal Wear',
  },

  {
    id: 'service-maggam-work',
    name: 'Maggam Work',
    image: maggamWorkImg,
    description:
      'Authentic hand-done Maggam adda embroidery using antique gold kasab, pearls, kundan stones, and intricate temple or floral motifs.',
    pricePlaceholder: '₹800 - ₹850',
    deliveryPlaceholder: '10–15 Days',
    targetCategory: 'Bridal Wear',
  },

  {
    id: 'service-aari-embroidery',
    name: 'Aari Embroidery',
    image: aariEmbroideryImg,
    description:
      'Fine hooked-needle Aari chain-stitch craftsmanship creating graceful paisley vines, delicate borders, and heirloom silk thread artwork.',
    pricePlaceholder: '₹500+',
    deliveryPlaceholder: '7–12 Days',
    targetCategory: 'Traditional Wear',
  },

  {
    id: 'service-dress-stitching',
    name: 'Dress Stitching',
    image: dressStitchingImg,
    description:
      'Precision-tailored ethnic kurtis, Anarkalis, salwar suits, and contemporary dresses with breathable lining and balanced silhouettes.',
    pricePlaceholder: '₹500 – ₹600',
    deliveryPlaceholder: '5–7 Days',
    targetCategory: 'Traditional Wear',
  },

   {
    id: 'service-frock-stitching',
    name: 'Frock Stitching',
    image: frockStitchingImg,
    description:
      'Charming festive pattu frocks, pleated silk gowns, and flared ethnic frocks crafted with soft inner linings and delicate border finishing.',
    pricePlaceholder: '₹900 – ₹1000',
    deliveryPlaceholder: '5–7 Days',
    targetCategory: 'Party Wear',
  },

  {
    id: 'service-custom-outfit',
    name: 'Custom Outfit Designing',
    image: customOutfitImg,
    description:
      'End-to-end personalized outfit conceptualization—from fabric pairing and silhouette sketching to custom embroidery and celebratory styling.',
    pricePlaceholder: '₹900',
    deliveryPlaceholder: '12–18 Days',
    targetCategory: 'Custom Designs',
  },
  {
    id: 'service-measurements-fitting',
    name: 'Measurements and Fitting',
    image: measurementsFittingImg,
    description:
      'Detailed one-on-one body measurement sessions and trial fittings to guarantee graceful posture, comfort, and zero-pinch tailoring.',
    pricePlaceholder: '₹800+',
    deliveryPlaceholder: 'Same Day / 1–2 Days',
    targetCategory: 'Custom Designs',
  },
  {
    id: 'service-garment-alterations',
    name: 'Garment Alterations',
    image: garmentAlterationsImg,
    description:
      'Careful resizing, sleeve adjustments, blouse refitting, hemming, and heirloom garment restoration handled with boutique-grade finishing.',
    pricePlaceholder: '₹1000+',
    deliveryPlaceholder: '2–3 Days',
    targetCategory: 'All Designs',
  },
];
export const CONTACT_INFO = {
  boutiqueName: 'Raji Boutiques',
  addressLine1: 'Balakrishna Nagar, Kukatpally',
  addressLine2: 'Hyderabad, Telangana 500072',
  fullAddress: 'Balakrishna Nagar, Kukatpally, Hyderabad, Telangana 500072',
  whatsappDisplay: '+91 9381464451',
  whatsappNumber: '9381464451',
  phoneDisplay: '+91 9381464451',
  phoneHref: 'tel:+9381464451',
  email: 'konetiraji123@gmail.com',
  instagramHandle: '@rajiboutiques.hyd',
  instagramUrl: 'https://instagram.com/',
  businessHours: [
    { days: 'Monday – Saturday', hours: '10:30 AM – 07:30 PM' },
    { days: 'Sunday', hours: '11:30 AM – 6:00 PM · By Appointment'},
  ],
};
export const PRIVACY_NOTICE = {
  heading: 'Your Privacy Is Our Responsibility',
  paragraphs: [
    'At Raji Boutiques, we respect your privacy and value your trust.',
    'We do not store your personal information on our website. We collect only the details necessary to understand and process your design requirements. We do not use your information for unauthorized, fraudulent or unrelated purposes. Your details are used only for communicating about your selected design and order.',
    'Your trust matters to us. Your information is provided for your order, not for misuse.',
  ],
};
