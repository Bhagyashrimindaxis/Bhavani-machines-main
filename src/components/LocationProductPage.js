'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function LocationProductPage({ machine, location }) {
  const [selectedImage, setSelectedImage] = useState(machine.images[0]);

  return (
    <div className="product-page location-product-page">
      {/* Proper High-Impact Hero Section */}
      <section className="location-hero-section">
        <div className="container">
          {/* Breadcrumb - Left Top Corner */}
          <nav className="location-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: '#fff', fontWeight: '600' }}>{machine.name}</span>
          </nav>

          <div className="location-hero-inner">
            {/* Main H1 Title - Centered */}
            <h1 className="location-hero-title" style={{ margin: 0 }}>
              {machine.name} Manufacturer in <span className="location-highlight">{location.name}</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Main Product Layout */}
      <section className="section" style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="product-layout">
            
            {/* Left: Product Images Gallery */}
            <div className="product-gallery">
              <div 
                className="main-image" 
                style={{ 
                  background: '#ffffff', 
                  border: '1px solid #eaeaea', 
                  borderRadius: '12px', 
                  padding: '1.5rem', 
                  textAlign: 'center', 
                  marginBottom: '1rem',
                  position: 'relative',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.04)',
                  minHeight: '440px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: '14px',
                    left: '14px',
                    background: 'var(--primary-color)',
                    color: '#fff',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    padding: '5px 12px',
                    borderRadius: '20px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                    letterSpacing: '0.5px',
                  }}
                >
                  {selectedImage.badge}
                </span>
                <img 
                  key={selectedImage.id}
                  src={selectedImage.src} 
                  alt={selectedImage.alt} title={selectedImage.alt} 
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: '390px', 
                    objectFit: 'contain',
                    transition: 'all 0.3s ease',
                  }} 
                />
              </div>

              {/* Thumbnails */}
              <div className="thumbnail-gallery thumbnail-grid col-3" style={{ display: 'grid', gridTemplateColumns: `repeat(${machine.images.length}, 1fr)`, gap: '10px' }}>
                {machine.images.map((img) => {
                  const isSelected = selectedImage.id === img.id;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setSelectedImage(img)}
                      style={{
                        background: isSelected ? '#fff' : '#f9f9f9',
                        border: isSelected ? '2px solid var(--primary-color)' : '1px solid #eaeaea',
                        borderRadius: '8px',
                        padding: '8px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        cursor: 'pointer',
                        boxShadow: isSelected ? '0 4px 14px rgba(211, 18, 36, 0.15)' : 'none',
                        transition: 'all 0.2s ease',
                        textAlign: 'center',
                        outline: 'none',
                      }}
                    >
                      <div
                        style={{
                          width: '100%',
                          height: '55px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          overflow: 'hidden',
                        }}
                      >
                        <img
                          src={img.src}
                          alt={img.name} title={img.name}
                          style={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            objectFit: 'contain',
                          }}
                        />
                      </div>
                      <div style={{ fontSize: '0.78rem', fontWeight: '600', color: isSelected ? 'var(--primary-color)' : 'var(--secondary-color)', lineHeight: 1.2 }}>
                        {img.name}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Applicable Industries & Materials */}
              <div style={{ marginTop: '2.5rem' }}>
                <h4 style={{ marginBottom: '1rem', color: 'var(--secondary-color)', fontSize: '1.1rem' }}>
                  <i className="fas fa-boxes" style={{ color: 'var(--primary-color)', marginRight: '8px' }}></i>
                  Recommended Applications:
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                  {machine.applications.map((app, idx) => (
                    <div key={idx} style={{ background: '#f8fafc', padding: '10px 14px', borderRadius: '6px', border: '1px solid #eef2f6', fontSize: '0.88rem', color: '#444', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fas fa-check" style={{ color: '#10b981', fontSize: '0.8rem' }}></i>
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Product Info & Highlights */}
            <div className="product-info">
              <div style={{ display: 'inline-block', background: '#fee2e2', color: '#b91c1c', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '700', marginBottom: '1rem', letterSpacing: '0.5px' }}>
                {machine.category}
              </div>

              <h2 style={{ fontSize: '2rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', lineHeight: '1.3' }}>
                High-Performance {machine.name} in {location.name}
              </h2>

              <p style={{ color: 'var(--text-light)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                {machine.overview}
              </p>

              {/* Local Availability Box */}
              <div style={{ background: '#f0f7ff', borderLeft: '4px solid #0056b3', padding: '1.2rem 1.5rem', borderRadius: '0 8px 8px 0', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0056b3', fontWeight: '700', marginBottom: '6px' }}>
                  <i className="fas fa-map-marked-alt"></i>
                  <span>Supply & Installation in {location.name}</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.95rem', color: '#335', lineHeight: '1.6' }}>
                  {location.regionFocus} We provide on-site machine commissioning, operator training, and same-day spares dispatch.
                </p>
              </div>

              {/* Key Features */}
              <h3 style={{ fontSize: '1.3rem', color: 'var(--secondary-color)', marginBottom: '1.2rem' }}>
                Engineering Advantages & Features
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                {machine.features.map((feat, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(211, 18, 36, 0.08)', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                      <i className={feat.icon}></i>
                    </div>
                    <div>
                      <strong style={{ display: 'block', color: 'var(--secondary-color)', fontSize: '1rem', marginBottom: '3px' }}>
                        {feat.title}
                      </strong>
                      <span style={{ color: 'var(--text-light)', fontSize: '0.92rem', lineHeight: '1.5' }}>
                        {feat.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="product-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <a href="/contact" className="btn btn-primary" style={{ padding: '1rem 2.2rem', fontSize: '1.05rem', borderRadius: '6px' }}>
                  <i className="fas fa-file-invoice" style={{ marginRight: '8px' }}></i> Request a Quote
                </a>
                <a href="https://wa.me/917038300451" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '10px', borderRadius: '6px', border: '1px solid #25D366', color: '#128C7E', background: '#fff' }}>
                  <i className="fab fa-whatsapp" style={{ fontSize: '1.2rem', color: '#25D366' }}></i> WhatsApp Inquiry
                </a>
                <a href="tel:+917038300451" className="btn" style={{ padding: '1rem 1.8rem', fontSize: '1.05rem', borderRadius: '6px', background: '#f4f4f4', color: '#333' }}>
                  <i className="fas fa-phone" style={{ marginRight: '8px', color: 'var(--primary-color)' }}></i> +91 7038300451
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="section bg-light" style={{ padding: '4.5rem 0' }}>
        <div className="container">
          <div className="section-header text-center" style={{ marginBottom: '2.5rem' }}>
            <h3 className="section-title">Technical Specifications</h3>
            <p className="section-subtitle mx-auto">
              Precise engineering specifications for {machine.name} supplied in {location.name}.
            </p>
          </div>

          <div className="table-responsive" style={{ maxWidth: '850px', margin: '0 auto', overflowX: 'auto', background: 'var(--white)', borderRadius: '10px', boxShadow: '0 5px 20px rgba(0,0,0,0.06)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
              <thead>
                <tr style={{ background: 'var(--secondary-color)', color: 'white' }}>
                  <th style={{ padding: '1.1rem 1.5rem', width: '40%', fontSize: '0.95rem', letterSpacing: '0.5px' }}>Parameter / Feature</th>
                  <th style={{ padding: '1.1rem 1.5rem', width: '60%', fontSize: '0.95rem', letterSpacing: '0.5px' }}>Specification Standard</th>
                </tr>
              </thead>
              <tbody>
                {machine.specifications.map((spec, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #eaeaea', background: idx % 2 === 1 ? '#fafafa' : '#ffffff' }}>
                    <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>
                      {spec.label}
                    </td>
                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Choose Bhawani Machines in Location */}
      <section className="section" style={{ padding: '4.5rem 0', background: '#fff' }}>
        <div className="container">
          <div className="section-header text-center" style={{ marginBottom: '3rem' }}>
            <h3 className="section-title">Why Choose Bhawani Machines in {location.name}?</h3>
            <p className="section-subtitle mx-auto">
              {location.tagline}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {location.whyChooseUs.map((item, idx) => (
              <div key={idx} style={{ background: '#fdfdfd', border: '1px solid #eaeaea', borderRadius: '10px', padding: '2rem 1.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', transition: 'transform 0.3s ease' }}>
                <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: '#eef5fc', color: '#0056b3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', marginBottom: '1.2rem' }}>
                  <i className="fas fa-check-double"></i>
                </div>
                <h4 style={{ fontSize: '1.15rem', color: 'var(--secondary-color)', marginBottom: '0.75rem' }}>{item.title}</h4>
                <p style={{ color: 'var(--text-light)', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Quick Contact Strip */}
          <div style={{ marginTop: '3.5rem', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', borderRadius: '12px', padding: '2.5rem', color: '#fff', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
            <div>
              <h3 style={{ color: '#fff', fontSize: '1.6rem', marginBottom: '6px' }}>
                Looking for {machine.name} in {location.name}?
              </h3>
              <p style={{ color: '#94a3b8', margin: 0, fontSize: '1rem' }}>
                Get custom quotation, machine demonstration, or speak directly with our senior packaging engineer.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href="/contact" className="btn btn-primary" style={{ padding: '0.85rem 1.8rem', borderRadius: '6px' }}>
                Get Immediate Quote
              </a>
              <a href="tel:+917038300451" className="btn" style={{ padding: '0.85rem 1.8rem', borderRadius: '6px', background: 'rgba(255,255,255,0.12)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}>
                Call +91 7038300451
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
