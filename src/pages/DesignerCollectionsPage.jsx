import React from 'react';
import { Search, SlidersHorizontal, Sparkles, RotateCcw } from 'lucide-react';
import { useBoutique } from '../context/BoutiqueContext';
import DesignCard from '../components/DesignCard';
import './DesignerCollectionsPage.css';
export default function DesignerCollectionsPage() {
  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    priceSort,
    setPriceSort,
    filteredDesigns,
    resetFilters,
  } = useBoutique();

  return (
    <div className="collections-page">
      <section className="page-banner">
        <div className="container">
          <span className="section-kicker">
            <Sparkles size={14} /> Couture Portfolio
          </span>
          <h1>Designer Collections</h1>
          <p style={{width:"90%"}}>
            Browse curated traditional wear, royal bridal couture, designer
            blouses, party wear, and custom silhouettes. Select any design to
            inspect it in 360° 3D.
          </p>
        </div>
      </section>

      <section className="section-padding surface-ivory section2">
        <div className="container">
          {/* Search & Price Sort Toolbar */}
          <div className="collections-toolbar">
            <div className="search-input-wrap">
              <Search size={18} />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by design name, ID, fabric, or category..."
                aria-label="Search boutique designs"
              />
            </div>

            <div className="sort-select-wrap">
              <SlidersHorizontal size={16} />
              <label htmlFor="price-sort-select">Sort:</label>
              <select
                id="price-sort-select"
                value={priceSort}
                onChange={(e) => setPriceSort(e.target.value)}
              >
                <option value="default">Featured Order</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div
            className="category-filter-bar"
            role="tablist"
            aria-label="Filter designs by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`category-tab-btn${
                  selectedCategory === category ? ' active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="results-summary-row">
            <span>
              Showing <strong>{filteredDesigns.length}</strong>{' '}
              {filteredDesigns.length === 1 ? 'design' : 'designs'}
              {selectedCategory !== 'All Designs' ? ` in ${selectedCategory}` : ''}
            </span>
            {(selectedCategory !== 'All Designs' ||
              searchQuery.trim() !== '' ||
              priceSort !== 'default') && (
              <button
                type="button"
                className="clear-filters-btn"
                onClick={resetFilters}
              >
                <RotateCcw size={14} /> Reset Filters
              </button>
            )}
          </div>

                    {filteredDesigns.length > 0 ? (
            <div className="collections-grid">
              {filteredDesigns.map((design) => (
                <DesignCard key={design.id} design={design} />
              ))}
            </div>
          ) : (
            <div className="empty-collections-state luxury-card">
              <h3>No Matching Designs Found</h3>
              <p>
                Try clearing your search term or switching back to All Designs to
                view our full boutique portfolio.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={resetFilters}
              >
                Show All Designs
              </button>
            </div>
          )}

            <p className="collections-placeholder-note">
            Note: Temporary sample designs, images, and prices are shown as
            placeholders until actual Raji Boutiques portfolio items are
            supplied.
          </p>
        </div>
      </section>
    </div>
  );
}