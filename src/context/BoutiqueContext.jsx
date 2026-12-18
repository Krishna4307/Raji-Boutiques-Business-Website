import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  BOUTIQUE_INFO,
  CONTACT_INFO,
  DESIGNER_INFO,
  DESIGN_CATEGORIES,
  DESIGNS_COLLECTION,
  PRIVACY_NOTICE,
  SERVICES_LIST,
} from '../data/BoutiqueData';
const BoutiqueContext = createContext(null);
const INITIAL_ORDER_FORM = {
  selectedDesignName: '',
  customerName: '',
  customerAge: '',
  requiredDeliveryDate: '',
  streetAddress: '',
  city: '',
  measurements: '',
  gmailAddress: '',
};
export function BoutiqueProvider({ children }) {
  const [selectedDesignId, setSelectedDesignId] = useState(DESIGNS_COLLECTION[0].id);
  const [selectedCategory, setSelectedCategory] = useState('All Designs');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceSort, setPriceSort] = useState('default');
  const [orderFormData, setOrderFormData] = useState(INITIAL_ORDER_FORM);
  const selectedDesign = useMemo(() => {
    return (
      DESIGNS_COLLECTION.find((item) => item.id === selectedDesignId) ||
      DESIGNS_COLLECTION[0]
    );
  }, [selectedDesignId]);
    const filteredDesigns = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = DESIGNS_COLLECTION.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All Designs' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.designCode.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.fabric.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    });
    if (priceSort === 'low-to-high') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (priceSort === 'high-to-low') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [selectedCategory, searchQuery, priceSort]);
   const getItemByOrderId = (id) => {
    if (!id) return null;
    const designMatch = DESIGNS_COLLECTION.find(
      (d) => d.id.toLowerCase() === id.toLowerCase()
    );
    if (designMatch) {
      return {
        type: 'design',
        id: designMatch.id,
        name: `${designMatch.name} (${designMatch.designCode})`,
        rawName: designMatch.name,
        subtitle: `${designMatch.category} · ${designMatch.priceFormatted}`,
        image: designMatch.image,
        deliveryTime: designMatch.deliveryTime,
      };
    }
     const serviceMatch = SERVICES_LIST.find(
      (s) => s.id.toLowerCase() === id.toLowerCase()
    );
    if (serviceMatch) {
      return {
        type: 'service',
        id: serviceMatch.id,
        name: serviceMatch.name,
        rawName: serviceMatch.name,
        subtitle: `Bespoke Service · ${serviceMatch.pricePlaceholder}`,
        image: serviceMatch.image,
        deliveryTime: serviceMatch.deliveryPlaceholder,
      };
    }
    return null;
  };
    const updateOrderField = (field, value) => {
    setOrderFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  const resetOrderForm = (selectedName = '') => {
    setOrderFormData({
      ...INITIAL_ORDER_FORM,
      selectedDesignName: selectedName,
    });
  };
  const resetFilters = () => {
    setSelectedCategory('All Designs');
    setSearchQuery('');
    setPriceSort('default');
  };
  const value = {
    boutiqueInfo: BOUTIQUE_INFO,
    designerInfo: DESIGNER_INFO,
    designsCollection: DESIGNS_COLLECTION,
    services: SERVICES_LIST,
    categories: DESIGN_CATEGORIES,
    contactInfo: CONTACT_INFO,
    privacyNotice: PRIVACY_NOTICE,
    selectedDesignId,
    setSelectedDesignId,
    selectedDesign,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    priceSort,
    setPriceSort,
    filteredDesigns,
    resetFilters,
    orderFormData,
    setOrderFormData,
    updateOrderField,
    resetOrderForm,
    getItemByOrderId,
  };
   return (
    <BoutiqueContext.Provider value={value}>{children}</BoutiqueContext.Provider>
  );
}
export function useBoutique() {
  const context = useContext(BoutiqueContext);
  if (!context) {
    throw new Error('useBoutique must be used within a BoutiqueProvider');
  }
  return context;
}