import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BoutiqueProvider } from './context/BoutiqueContext';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DesignerCollectionsPage from './pages/DesignerCollectionsPage';
import DesignDetailsPage from './pages/DesignDetailsPage';
import ServicesPage from './pages/ServicesPage';
import FounderPage from './pages/FounderPage';
import ContactPage from './pages/ContactPage';
import OrderFormPage from './pages/OrderFormPage';

export default function App() {
  return (
    <BoutiqueProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="app-shell">
          <Navbar />
          <main id="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/designers" element={<DesignerCollectionsPage />} />
              <Route path="/design/:id" element={<DesignDetailsPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/founder" element={<FounderPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/order/:id" element={<OrderFormPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </BoutiqueProvider>
  );
}