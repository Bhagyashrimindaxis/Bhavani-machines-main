"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { megaMenuCategories } from '@/data/megaMenuData';

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('sealing');

  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);
  const lastTouchTime = useRef(0);

  const isHomeActive = pathname === '/';
  const isAboutActive = pathname === '/about' || pathname?.startsWith('/about');
  const isGalleryActive = pathname === '/gallery' || pathname?.startsWith('/gallery');
  const isContactActive = pathname === '/contact' || pathname?.startsWith('/contact');
  const isProductActive = pathname === '/products' || pathname === '/product' || (!isHomeActive && !isAboutActive && !isGalleryActive && !isContactActive);

  // Desktop Mouse Enter (open with hover, ignoring synthetic mouseenter from touches)
  const handleMouseEnter = () => {
    if (Date.now() - lastTouchTime.current < 600) {
      return;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsDropdownOpen(true);
  };

  // Desktop Mouse Leave (closes with 180ms debounce so diagonal movement doesn't flicker)
  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false);
    }, 180);
  };

  // Close dropdown helper
  const closeDropdown = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsDropdownOpen(false);
  };

  // Click/Tap on the "Products" trigger link
  const handleTriggerClick = (e) => {
    const isTouch = Date.now() - lastTouchTime.current < 600 || (e.nativeEvent && e.nativeEvent.pointerType === 'touch');

    if (isTouch) {
      // Touch laptop / tablet / touch screen tap
      if (!isDropdownOpen) {
        // First tap: open the mega-menu for exploration
        e.preventDefault();
        setIsDropdownOpen(true);
      } else {
        // Second tap while already open: navigate to /products
        closeDropdown();
      }
    } else {
      // Desktop mouse click: navigate to /products and close
      closeDropdown();
    }
  };

  // Handle touchstart on the trigger
  const handleTriggerTouchStart = () => {
    lastTouchTime.current = Date.now();
  };

  // Handle sidebar category selection (supports hover and touch tap)
  const handleCategorySelect = (categoryId) => {
    setActiveCategory(categoryId);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Close menus on outside click/tap or Escape key
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeDropdown();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeDropdown();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Reset dropdown and mobile menu during render when pathname changes (official React pattern)
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
  }

  const currentCategoryData = megaMenuCategories.find((c) => c.id === activeCategory) || megaMenuCategories[0];

  return (
    <>
      <header className="header-wrapper">
        <div className="topbar">
          <div className="header-container topbar-container topbar-desktop-only">
            <div className="topbar-left">
              <a 
                href="tel:+917038300451" 
                className="topbar-link" 
                title="Click to call: +91 7038300451"
              >
                <i className="fas fa-phone topbar-icon"></i>
                <span>+91 7038300451</span>
              </a>
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=info@bhawanimachines.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="topbar-link" 
                title="Send email: info@bhawanimachines.com"
              >
                <i className="fas fa-envelope topbar-icon"></i>
                <span>info@bhawanimachines.com</span>
              </a>
            </div>
            <div className="topbar-right">
              <span><i className="fas fa-map-marker-alt topbar-icon"></i> Pune, Maharashtra - 411046</span>
              <div className="topbar-social">
                <a href="https://www.instagram.com/bhawani_machines?stkn=Z25wcDc1cnp1ZDcx" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                <a href="https://youtube.com/@bhawani_machines?si=mz7ZdAF5TyRzqIkL" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
              </div>
            </div>
          </div>

          <div className="topbar-mobile-marquee">
            <div className="topbar-mobile-track">
              {[0, 1].map((dup) => (
                <div className="topbar-mobile-group" key={dup} aria-hidden={dup === 1}>
                  <a href="tel:+917038300451" className="topbar-link">
                    <i className="fas fa-phone topbar-icon"></i>
                    <span>+91 7038300451</span>
                  </a>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=info@bhawanimachines.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="topbar-link"
                  >
                    <i className="fas fa-envelope topbar-icon"></i>
                    <span>info@bhawanimachines.com</span>
                  </a>
                  <span className="topbar-link">
                    <i className="fas fa-map-marker-alt topbar-icon"></i>
                    <span>Pune, Maharashtra - 411046</span>
                  </span>
                  <div className="topbar-social">
                    <a href="https://www.instagram.com/bhawani_machines?stkn=Z25wcDc1cnp1ZDcx" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                    <a href="https://youtube.com/@bhawani_machines?si=mz7ZdAF5TyRzqIkL" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <nav className="navbar">
          <div className="header-container nav-container">
            <Link href="/" className="logo">
              <img src="/logo-01.webp" alt="Bhawani Machines Logo" title="Bhawani Machines Logo" style={{ height: '70px', width: 'auto' }} />
            </Link>
            
            {/* Desktop Navigation */}
            <div className="nav-links desktop-only">
              <Link href="/" className={isHomeActive ? 'active' : ''}>Home</Link>
              <Link href="/about" className={isAboutActive ? 'active' : ''}>About Us</Link>
              
              {/* Products Mega-Menu Dropdown */}
              <div 
                className={`dropdown ${isDropdownOpen ? 'is-open' : ''}`}
                ref={dropdownRef}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <Link 
                  href="/products" 
                  onClick={handleTriggerClick}
                  onTouchStart={handleTriggerTouchStart}
                  className={`nav-dropdown-trigger ${isProductActive ? 'active' : ''}`}
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="true"
                >
                  Products <i className="fas fa-chevron-down dropdown-icon"></i>
                </Link>

                <div className="dropdown-content" role="region" aria-label="Products Mega Menu">
                  <div className="mega-menu-wrapper">
                    {/* Left Sidebar - Category Selector */}
                    <div className="mega-menu-sidebar">
                      {megaMenuCategories.map((cat) => (
                        <div
                          key={cat.id}
                          className={`mega-sidebar-item ${activeCategory === cat.id ? 'active' : ''}`}
                          onMouseEnter={() => {
                            if (Date.now() - lastTouchTime.current > 600) {
                              handleCategorySelect(cat.id);
                            }
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCategorySelect(cat.id);
                          }}
                          onTouchStart={() => {
                            lastTouchTime.current = Date.now();
                            handleCategorySelect(cat.id);
                          }}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              handleCategorySelect(cat.id);
                            }
                          }}
                        >
                          <span className="sidebar-num">{cat.number}</span>
                          <div className="sidebar-info">
                            <span className="sidebar-title">
                              <i className={`${cat.icon} sidebar-icon`}></i>
                              {cat.title}
                            </span>
                            <span className="sidebar-sub">{cat.subtitle}</span>
                          </div>
                          <i className="fas fa-chevron-right sidebar-arrow"></i>
                        </div>
                      ))}
                    </div>

                    {/* Right Content Panel - Product Columns */}
                    <div className="mega-menu-content-panel">
                      <div className="mega-category-grid">
                        {currentCategoryData.groups.map((group, gIdx) => (
                          <div key={gIdx} className="mega-group-col">
                            <div className="group-col-header">
                              <i className={group.icon}></i>
                              <span>{group.header}</span>
                            </div>
                            <ul className="group-link-list">
                              {group.links.map((link, lIdx) => (
                                <li key={lIdx}>
                                  <Link 
                                    href={link.url}
                                    onClick={closeDropdown}
                                  >
                                    {link.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {/* Mega Menu Bottom Quick Bar */}
                      <div className="mega-menu-bottom-bar" style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <i className="fas fa-shield-alt" style={{ color: 'var(--primary-color)', fontSize: '0.95rem' }}></i>
                          <span style={{ fontSize: '0.86rem', color: '#64748b', fontWeight: 500 }}>
                            ISO 9001:2015 Certified Machinery with 1-Year Warranty & Free Lifetime Support
                          </span>
                        </div>
                        <Link 
                          href="/products" 
                          onClick={closeDropdown} 
                          className="btn btn-outline" 
                          style={{ padding: '6px 16px', fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                        >
                          View All 39+ Products <i className="fas fa-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Link href="/gallery" className={isGalleryActive ? 'active' : ''}>Gallery</Link>
              <Link href="/contact" className={isContactActive ? 'active' : ''}>Contact Us</Link>
            </div>
            
            <div className="nav-cta desktop-only">
              <Link href="/contact" className="btn btn-primary pill-btn">Get a Quote <i className="fas fa-arrow-right cta-icon"></i></Link>
            </div>

            {/* Hamburger Menu Icon (Mobile Only) */}
            <button className="mobile-menu-btn" onClick={toggleMobileMenu} aria-label="Toggle Menu">
              <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={closeMobileMenu}></div>
      <div className={`mobile-sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-sidebar-header">
          <img src="/logo-01.webp" alt="Bhawani Machines Logo" title="Bhawani Machines Logo" style={{ height: '40px' }} />
          <button className="close-sidebar-btn" onClick={closeMobileMenu} aria-label="Close menu">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="mobile-sidebar-content">
          <Link href="/" onClick={closeMobileMenu} className={`mobile-nav-link ${isHomeActive ? 'active' : ''}`}>Home</Link>
          <Link href="/about" onClick={closeMobileMenu} className={`mobile-nav-link ${isAboutActive ? 'active' : ''}`}>About Us</Link>
          <Link href="/products" onClick={closeMobileMenu} className={`mobile-nav-link ${isProductActive ? 'active' : ''}`}>Products</Link>
          <Link href="/gallery" onClick={closeMobileMenu} className={`mobile-nav-link ${isGalleryActive ? 'active' : ''}`}>Gallery</Link>
          <Link href="/contact" onClick={closeMobileMenu} className={`mobile-nav-link ${isContactActive ? 'active' : ''}`}>Contact Us</Link>
          
          <div style={{ marginTop: '20px', padding: '15px' }}>
            <Link href="/contact" onClick={closeMobileMenu} className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>Get a Quote</Link>
          </div>
        </div>
      </div>
    </>
  );
}
