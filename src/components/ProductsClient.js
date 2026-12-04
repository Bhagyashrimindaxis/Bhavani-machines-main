"use client";

import React, { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import { allProducts, productCategories } from '@/data/allProducts';

export default function ProductsClient() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(9); // Default 9 items per page (3x3 grid)

  const gridTopRef = useRef(null);

  // Filter products by category and search term
  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.spec.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Compute category counts
  const categoryCounts = useMemo(() => {
    const counts = { all: allProducts.length };
    allProducts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Pagination computations
  const isAll = itemsPerPage === -1;
  const effectivePageSize = isAll ? Math.max(1, filteredProducts.length) : itemsPerPage;
  const totalPages = isAll ? 1 : Math.ceil(filteredProducts.length / effectivePageSize) || 1;
  const startIndex = isAll ? 0 : (currentPage - 1) * effectivePageSize;
  const endIndex = isAll ? filteredProducts.length : Math.min(startIndex + effectivePageSize, filteredProducts.length);
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
    if (gridTopRef.current) {
      const topOffset = gridTopRef.current.getBoundingClientRect().top + window.scrollY - 90;
      if (window.scrollY > topOffset) {
        window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
      }
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (size) => {
    setItemsPerPage(size);
    setCurrentPage(1);
    if (gridTopRef.current) {
      const topOffset = gridTopRef.current.getBoundingClientRect().top + window.scrollY - 90;
      if (window.scrollY > topOffset) {
        window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
      }
    }
  };

  const handlePageChange = (pageNum) => {
    if (pageNum < 1 || pageNum > totalPages) return;
    setCurrentPage(pageNum);
    if (gridTopRef.current) {
      const topOffset = gridTopRef.current.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
    }
  };

  return (
    <div className="products-page">
      {/* Products Page Hero & Breadcrumbs */}
      <section className="products-hero-section">
        <div className="header-container" style={{ position: 'relative', zIndex: 2 }}>
          <nav className="products-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span className="current">Products</span>
          </nav>
          <div className="text-center" style={{ marginTop: '0.5rem' }}>
            <h1 className="section-title" style={{ color: 'var(--secondary-color)', margin: '0 auto', fontSize: '3.2rem', fontWeight: 900, display: 'inline-block', position: 'relative' }}>
              All Products
              <div style={{ position: 'absolute', bottom: '-4px', left: '50%', transform: 'translateX(-50%)', width: '60px', height: '4px', backgroundColor: 'var(--primary-color)', borderRadius: '2px' }}></div>
            </h1>
            <h2 style={{ fontSize: '1.15rem', color: '#64748b', fontWeight: 600, margin: '0.75rem auto 0', maxWidth: '720px', lineHeight: 1.6 }}>
              Industrial Packaging &amp; Processing Machinery Catalogue
            </h2>
            <p style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: '680px', margin: '0.5rem auto 0', lineHeight: 1.6 }}>
              Explore our complete range of packaging, sealing, filling, wrapping, and coding machinery engineered for continuous 24/7 industrial operations.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content & Filter Area */}
      <section className="products-filter-section" ref={gridTopRef}>
        <div className="header-container">
          <div className="products-filter-container">
            {/* Search Input & Pagination Summary */}
            <div className="products-search-row">
              <div className="products-search-box">
                <i className="fas fa-search"></i>
                <input
                  type="text"
                  className="products-search-input"
                  placeholder="Search machines, models (e.g. FR-900, pouch, vacuum)..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '0.9rem' }}
                    aria-label="Clear search"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                )}
              </div>

              {/* Status and Items Per Page Selector */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <div className="products-count-badge">
                  {filteredProducts.length > 0 ? (
                    <span>
                      Showing <strong>{startIndex + 1}–{endIndex}</strong> of <strong>{filteredProducts.length}</strong> machines
                      {totalPages > 1 && <span> • Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong></span>}
                    </span>
                  ) : (
                    <span>0 machines found</span>
                  )}
                </div>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.84rem', color: '#64748b', background: '#f1f5f9', padding: '3px 8px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <span style={{ fontWeight: 600 }}>Show:</span>
                  {[9, 12, 18].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => handleItemsPerPageChange(size)}
                      style={{
                        padding: '3px 8px',
                        fontSize: '0.8rem',
                        fontWeight: itemsPerPage === size ? '700' : '500',
                        borderRadius: '5px',
                        border: 'none',
                        background: itemsPerPage === size ? 'var(--primary-color)' : 'transparent',
                        color: itemsPerPage === size ? '#ffffff' : '#475569',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                      title={`Show ${size} machines per page`}
                    >
                      {size}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleItemsPerPageChange(-1)}
                    style={{
                      padding: '3px 8px',
                      fontSize: '0.8rem',
                      fontWeight: itemsPerPage === -1 ? '700' : '500',
                      borderRadius: '5px',
                      border: 'none',
                      background: itemsPerPage === -1 ? 'var(--primary-color)' : 'transparent',
                      color: itemsPerPage === -1 ? '#ffffff' : '#475569',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    title="Show all machines on one page"
                  >
                    All
                  </button>
                </div>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="products-cat-pills">
              {productCategories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                const count = categoryCounts[cat.id] || 0;
                return (
                  <button
                    key={cat.id}
                    className={`products-cat-btn ${isActive ? 'active' : ''}`}
                    onClick={() => handleCategoryChange(cat.id)}
                  >
                    <i className={`fas ${cat.icon}`}></i>
                    <span>{cat.label}</span>
                    <span className="products-cat-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Cards Grid */}
          {currentProducts.length > 0 ? (
            <div className="products-grid">
              {currentProducts.map((product) => (
                <div className="product-card prod-catalog-card" key={product.id}>
                  <Link href={product.link} className="product-img-box" style={{ textDecoration: 'none' }}>
                    <img
                      src={product.image}
                      alt={product.title}
                      title={product.title}
                      className="product-card-img"
                      loading="lazy"
                    />
                  </Link>
                  <div className="product-content">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                      <span className="product-cat-tag">{product.categoryName}</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b', background: '#f1f5f9', padding: '2px 8px', borderRadius: '4px' }}>
                        {product.model}
                      </span>
                    </div>

                    <h3 className="product-title" style={{ fontSize: '1.25rem', minHeight: 'auto', marginBottom: '0.75rem' }}>
                      <Link href={product.link} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {product.title}
                      </Link>
                    </h3>

                    <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.5, marginBottom: '1.25rem', flexGrow: 1 }}>
                      {product.spec}
                    </p>

                    {/* Enquiry Button (Strictly No "View Now" / "View Details" button) */}
                    <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                      <Link
                        href={`/contact?product=${encodeURIComponent(product.title)}`}
                        className="btn btn-primary"
                        style={{
                          width: '100%',
                          padding: '12px 18px',
                          fontSize: '0.92rem',
                          fontWeight: '700',
                          letterSpacing: '0.5px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          borderRadius: '6px',
                          boxShadow: '0 4px 12px rgba(211, 18, 36, 0.22)',
                          textDecoration: 'none',
                          textAlign: 'center'
                        }}
                      >
                        <i className="fas fa-envelope"></i> Enquiry
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Empty State */
            <div style={{ textAlign: 'center', padding: '4rem 1rem', background: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', marginTop: '2rem' }}>
              <i className="fas fa-search" style={{ fontSize: '3rem', color: '#cbd5e1', marginBottom: '1rem' }}></i>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.5rem' }}>No machinery found</h3>
              <p style={{ color: '#64748b', maxWidth: '420px', margin: '0 auto 1.5rem', fontSize: '0.95rem' }}>
                We couldn't find any machines matching your filter. Try adjusting your search term or select another category.
              </p>
              <button onClick={handleClearFilters} className="btn btn-primary">
                Clear Filters & Reset
              </button>
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="products-pagination-container">
              <div className="products-pagination">
                <button
                  className="pagination-btn"
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                  aria-label="First Page"
                  title="First Page"
                >
                  <i className="fas fa-angle-double-left"></i>
                </button>

                <button
                  className="pagination-btn"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  aria-label="Previous Page"
                  title="Previous Page"
                >
                  <i className="fas fa-chevron-left" style={{ marginRight: '6px' }}></i> Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    className={`pagination-btn ${currentPage === pageNum ? 'active' : ''}`}
                    onClick={() => handlePageChange(pageNum)}
                    aria-label={`Page ${pageNum}`}
                    aria-current={currentPage === pageNum ? 'page' : undefined}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  className="pagination-btn"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  aria-label="Next Page"
                  title="Next Page"
                >
                  Next <i className="fas fa-chevron-right" style={{ marginLeft: '6px' }}></i>
                </button>

                <button
                  className="pagination-btn"
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages}
                  aria-label="Last Page"
                  title="Last Page"
                >
                  <i className="fas fa-angle-double-right"></i>
                </button>
              </div>

              <div className="products-pagination-info">
                Showing machines <strong>{startIndex + 1}–{endIndex}</strong> of <strong>{filteredProducts.length}</strong> • Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Custom Solution CTA */}
      <section style={{ marginTop: '4rem' }}>
        <div className="header-container">
          <div className="custom-machine-cta" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '3.5rem 2rem', borderRadius: '16px', borderTop: '4px solid var(--primary-color)' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.75rem', color: '#ffffff' }}>
              Need a Custom Machinery Solution?
            </h3>
            <p style={{ fontSize: '1.05rem', color: '#94a3b8', maxWidth: '600px', margin: '0 auto 1.75rem' }}>
              We build specialized packing, filling, and conveyor lines tailored to your exact production capacity and bag dimensions.
            </p>
            <Link href="/contact" className="btn btn-primary" style={{ padding: '12px 28px', fontSize: '1rem' }}>
              Request Custom Quote <i className="fas fa-arrow-right" style={{ marginLeft: '8px' }}></i>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
