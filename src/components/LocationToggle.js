'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MACHINE_DEFINITIONS } from '@/data/locationProducts';

export default function LocationToggle() {
  const pathname = usePathname();
  // By default, location dropdown is closed on all pages
  const [isOpen, setIsOpen] = useState(false);

  // Whenever user navigates to any new page, keep it closed by default
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  // Only render on product pages and location pages
  // Exclude static corporate pages like Home, About, Contact, Gallery
  const isNonProductPage =
    !pathname ||
    pathname === '/' ||
    pathname === '/about' ||
    pathname === '/about/' ||
    pathname === '/contact' ||
    pathname === '/contact/' ||
    pathname === '/gallery' ||
    pathname === '/gallery/' ||
    pathname === '/customer-reviews' ||
    pathname === '/customer-reviews/';

  if (isNonProductPage) {
    return null;
  }

  // Normalize pathname for active checking (strip trailing slash)
  const currentPath = pathname ? pathname.replace(/\/$/, '') : '';

  return (
    <section className="location-toggle-section">
      <div className="container">
        <div className={`location-toggle-wrapper ${isOpen ? 'is-open' : 'is-closed'}`}>
          {/* Top Pill / Bar */}
          <div 
            className="location-header-bar" 
            onClick={handleToggle} 
            role="button" 
            tabIndex={0} 
            aria-expanded={isOpen}
          >
            <div className="location-header-title">
              <span className="location-pin-icon">
                <i className="fas fa-map-marker-alt"></i>
              </span>
              <span className="location-heading-text">Location</span>
            </div>

            <button 
              type="button" 
              className="location-close-btn" 
              onClick={(e) => {
                e.stopPropagation();
                handleToggle();
              }}
              aria-label={isOpen ? 'Close Location Menu' : 'Open Location Menu'}
            >
              <span>Choose Location</span>
              <i className={`fas ${isOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
            </button>
          </div>

          {/* Collapsible Location Columns Content */}
          {isOpen && (
            <div className="location-content-panel">
              <div className="location-columns-grid">
                
                {/* Column 1: Maharashtra */}
                <div className="location-column-card">
                  <div className="location-col-header">
                    <i className="fas fa-city location-col-icon"></i>
                    <h3 className="location-col-title">Maharashtra</h3>
                  </div>
                  <ul className="location-links-list">
                    {MACHINE_DEFINITIONS.map((machine) => {
                      const isActive = currentPath === machine.maharashtraUrl;
                      return (
                        <li key={`mh-${machine.slug}`}>
                          <Link 
                            href={machine.maharashtraUrl} 
                            className={`location-link-item ${isActive ? 'active' : ''}`}
                          >
                            <span className="location-link-label">
                              <span className="location-bullet">•</span>
                              <span className="location-machine-name">{machine.name}</span>
                            </span>
                            <i className="fas fa-arrow-right location-arrow"></i>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Column 2: Pune */}
                <div className="location-column-card">
                  <div className="location-col-header">
                    <i className="fas fa-building location-col-icon"></i>
                    <h3 className="location-col-title">Pune</h3>
                  </div>
                  <ul className="location-links-list">
                    {MACHINE_DEFINITIONS.map((machine) => {
                      const isActive = currentPath === machine.puneUrl;
                      return (
                        <li key={`pune-${machine.slug}`}>
                          <Link 
                            href={machine.puneUrl} 
                            className={`location-link-item ${isActive ? 'active' : ''}`}
                          >
                            <span className="location-link-label">
                              <span className="location-bullet">•</span>
                              <span className="location-machine-name">{machine.name}</span>
                            </span>
                            <i className="fas fa-arrow-right location-arrow"></i>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
