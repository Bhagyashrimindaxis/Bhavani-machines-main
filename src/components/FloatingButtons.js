"use client";

import { useEffect, useState } from 'react';

export default function FloatingButtons() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <div className="floating-buttons-container">
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@bhawanimachines.com" target="_blank" rel="noopener noreferrer" className="float-btn email-btn" aria-label="Email Us" title="Email Us">
          <i className="fas fa-envelope"></i>
        </a>

        <a href="tel:+917038300451" className="float-btn call-btn" aria-label="Call Us" title="Call Us">
          <i className="fas fa-phone"></i>
        </a>

        <a href="https://wa.me/917517950451" target="_blank" rel="noopener noreferrer" className="float-btn whatsapp-btn" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
          <i className="fab fa-whatsapp"></i>
        </a>
      </div>

      {showTopBtn && (
        <button onClick={scrollToTop} className="float-btn scroll-top-btn" aria-label="Scroll to top" title="Back to top">
          <i className="fas fa-chevron-up"></i>
        </button>
      )}
    </>
  );
}
