import React, { Suspense } from 'react';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: "Contact Bhawani Machines | Packaging Machinery in Pune",
  description: "Contact Bhawani Machines, packaging and food processing machinery manufacturer and supplier in Pune. Call +91 7038300451 or WhatsApp for a free quote today.",
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      {/* Contact Page Hero */}
      <section
        className="about-page-hero"
        style={{ backgroundImage: "url('/about-hero-01111.webp')" }}
        role="img"
        aria-label="Contact Bhawani Machines"
        title="Contact Bhawani Machines"
      >
        <div className="about-hero-inner">
          <nav className="about-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Contact Bhawani Machines for Packaging Machinery Quotes</span>
          </nav>
          <h1 className="about-hero-heading">Contact Bhawani Machines for Packaging Machinery Quotes</h1>
          <p className="about-hero-desc">
            Reach out to our experts for inquiries, support, or custom industrial machinery solutions.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="section contact-section" style={{ backgroundColor: '#f7f8fa' }}>
        <div className="header-container">
          <div className="contact-grid">
            {/* Contact Details */}
            <div className="contact-info-panel" style={{ background: '#fff', padding: '3rem', borderLeft: '4px solid var(--primary-color)', boxShadow: 'var(--shadow)' }}>
              <div className="contact-company-brand" style={{ marginBottom: '0.4rem' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--secondary-color)', margin: 0, letterSpacing: '0.5px' }}>
                  Bhawani Machines
                </h3>
              </div>
              <span className="section-pre-title">Get In Touch</span>
              <h2 className="section-title text-left">We're Here to Help</h2>
              <p className="lead-text mb-4">Reach out to our experts for inquiries, support, or custom machinery solutions.</p>
              
              <div className="contact-methods">
                <div className="contact-method">
                  <div className="cm-icon"><i className="fas fa-phone"></i></div>
                  <div className="cm-details">
                    <h4>Call Us</h4>
                    <a href="tel:+917038300451">+91 7038300451</a>
                    <span>Mon–Sat, 9 AM – 7 PM</span>
                  </div>
                </div>
                
                <div className="contact-method">
                  <div className="cm-icon"><i className="fab fa-whatsapp"></i></div>
                  <div className="cm-details">
                    <h4>WhatsApp</h4>
                    <a href="https://wa.me/917517950451">+91 7517950451</a>
                    <span>Quick response guaranteed</span>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="cm-icon"><i className="fas fa-envelope"></i></div>
                  <div className="cm-details">
                    <h4>Email Us</h4>
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@bhawanimachines.com" target="_blank" rel="noopener noreferrer">info@bhawanimachines.com</a>
                    <span>We reply within 24 hours</span>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="cm-icon"><i className="fas fa-map-marker-alt"></i></div>
                  <div className="cm-details">
                    <h4>Our Location</h4>
                    <p>Ambegaon Bk., Dalvinagar, Katraj-Narhe Road, Pune – 411046</p>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="contact-social-section" style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #eef2f6' }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '0.8rem', color: 'var(--secondary-color)', fontWeight: '600' }}>Connect With Us</h4>
                <div className="contact-social-links" style={{ display: 'flex', gap: '12px' }}>
                  <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="contact-social-icon"><i className="fab fa-facebook-f"></i></a>
                  <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="contact-social-icon"><i className="fab fa-instagram"></i></a>
                  <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="contact-social-icon"><i className="fab fa-linkedin-in"></i></a>
                  <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="contact-social-icon"><i className="fab fa-youtube"></i></a>
                </div>
              </div>
            </div>

            {/* Contact Form Panel */}
            <div className="contact-form-panel">
              <Suspense fallback={
                <div className="form-box" style={{ textAlign: 'center', padding: '3rem' }}>
                  <i className="fas fa-spinner fa-spin" style={{ fontSize: '2rem', color: 'var(--primary-color)' }}></i>
                  <p style={{ marginTop: '1rem', color: '#64748b' }}>Loading inquiry form...</p>
                </div>
              }>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2882.9145713157313!2d73.8408077!3d18.449684599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc29581d19b7859%3A0xe3610222a5eb9ba!2sBHAWANI%20MACHINES!5e1!3m2!1sen!2sin!4v1793443282430!5m2!1sen!2sin" 
          width="100%" 
          height="500" 
          style={{ border: 0, display: 'block' }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="strict-origin-when-cross-origin"
          title="Bhawani Machines Location"
        ></iframe>
      </section>
    </div>
  );
}
