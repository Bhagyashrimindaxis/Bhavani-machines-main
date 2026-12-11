'use client';

import { useState } from 'react';
import Link from 'next/link';

const productImages = [
  {
    id: 'g2wy',
    src: '/images/double-nozzle-g2wy.webp',
    alt: 'Double Nozzle Liquid Filling Machine - G2WY Series',
    name: 'G2WY Series',
    subtext: 'Double Nozzle (Liquid)',
    badge: 'G2WY Double Nozzle',
  },
  {
    id: 'g2wg',
    src: '/images/double-nozzle-g2wg.webp',
    alt: 'Double Nozzle Paste and Liquid Filling Machine - G2WG Series',
    name: 'G2WG Series',
    subtext: 'Double Nozzle (Liquid & Paste)',
    badge: 'G2WG Double Nozzle',
  },
  {
    id: 'g1wy',
    src: '/images/paste-filling-g1wy.webp',
    alt: 'G1WY Series Paste and Liquid Filling Machine',
    name: 'G1WY Series',
    subtext: 'Piston Filler with Hopper',
    badge: 'G1WY Series',
  },
];

export default function DoubleNozzleFillingMachinePage() {
  const [selectedImage, setSelectedImage] = useState(productImages[0]);

  return (
    <div className="product-page">
      {/* Product Header */}
      <section className="product-header-section bg-light" style={{ padding: '4rem 0', borderBottom: '1px solid #eaeaea' }}>
        <div className="container">
          <div className="breadcrumbs" style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
            <Link href="/">Home</Link> &gt; <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Double Nozzle Filling Machine for Liquids &amp; Pastes (G2WY / G2WG)</span>
          </div>
          <h1 className="section-title text-center" style={{ margin: '0', fontSize: '2.5rem' }}>Double Nozzle Filling Machine for Liquids &amp; Pastes (G2WY / G2WG)</h1>
          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', marginTop: '10px' }}>G2WY Series (Liquid) & G2WG Series (Liquid & Paste)</p>
        </div>
      </section>

      {/* Product Details Section */}
      <section className="section">
        <div className="container">
          <div className="product-layout">
            
            {/* Image Gallery */}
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
                  minHeight: '420px',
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
              <div className="thumbnail-gallery thumbnail-grid col-3">
                {productImages.map((img) => {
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
                        boxShadow: isSelected ? '0 4px 12px rgba(230, 81, 0, 0.18)' : 'none',
                        transition: 'all 0.2s ease',
                        textAlign: 'center',
                        outline: 'none',
                      }}
                    >
                      <div
                        style={{
                          width: '100%',
                          height: '52px',
                          borderRadius: '4px',
                          background: '#fff',
                          border: '1px solid #eee',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          overflow: 'hidden',
                          padding: '3px',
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
                      <div style={{ width: '100%', overflow: 'hidden' }}>
                        <div 
                          style={{ 
                            fontWeight: '600', 
                            fontSize: '0.8rem', 
                            color: isSelected ? 'var(--primary-color)' : 'var(--secondary-color)',
                            lineHeight: '1.2',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {img.name}
                        </div>
                        <div style={{ fontSize: '0.68rem', color: '#666', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {img.subtext}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              
              {/* Applicable Products */}
              <div style={{ marginTop: '2rem' }}>
                <h4 style={{ marginBottom: '1rem', color: 'var(--secondary-color)', fontSize: '1.05rem', fontWeight: '600' }}>Applicable Products:</h4>
                <div className="applicable-products-grid">
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', fontWeight: '500' }}>Liquid (G2WY)</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', fontWeight: '500' }}>Paste (G2WG)</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', fontWeight: '500' }}>Edible Oils</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', fontWeight: '500' }}>Shampoos & Lotions</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', fontWeight: '500' }}>Sauces & Honey</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', fontWeight: '500' }}>Liquid Beverages</div>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="product-info">
              <h2 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.5rem' }}>Efficient Double Nozzle Filling for Liquids & Pastes</h2>
              <p style={{ color: 'var(--text-light)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                The Double Nozzle Filling Machine is designed to double your production efficiency with dual filling heads. Available in G2WY Series for liquids and G2WG Series for both liquids and pastes, these machines offer versatile solutions for food, cosmetic, and chemical packaging.
              </p>

              <h3 style={{ fontSize: '1.3rem', color: 'var(--secondary-color)', marginBottom: '1rem' }}>Performance and Features</h3>
              <ul className="product-feature-list" style={{ listStyle: 'none', padding: '0', marginBottom: '2.5rem' }}>
                <li style={{ marginBottom: '1rem', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <i className="fas fa-check-circle" style={{ color: 'var(--primary-color)', marginTop: '4px' }}></i>
                  <span><strong>Pneumatic Working Principle:</strong> Adopts pneumatic working principle, ensuring simple operation and high filling precision.</span>
                </li>
                <li style={{ marginBottom: '1rem', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <i className="fas fa-check-circle" style={{ color: 'var(--primary-color)', marginTop: '4px' }}></i>
                  <span><strong>Durable Construction:</strong> Features a rugged rotary valve system design and stainless steel construction for long-lasting use.</span>
                </li>
                <li style={{ marginBottom: '1rem', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <i className="fas fa-check-circle" style={{ color: 'var(--primary-color)', marginTop: '4px' }}></i>
                  <span><strong>Adjustable Control:</strong> Piston feed speed adjustment allows for fine-tuning based on product viscosity and production needs.</span>
                </li>
              </ul>

              <div className="product-actions" style={{ display: 'flex', gap: '1rem' }}>
                <a href="/#contact" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>Request a Quote</a>
                <a href="https://wa.me/917517950451" className="btn btn-outline" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <i className="fab fa-whatsapp" style={{ fontSize: '1.2rem' }}></i> WhatsApp Us
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Specifications Table Section */}
      <section className="section bg-light" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="section-header text-center" style={{ marginBottom: '3rem' }}>
            <h3 className="section-title">Technical Specifications</h3>
            <p className="section-subtitle mx-auto">Detailed specifications for our G2WY and G2WG Double Nozzle Filling models.</p>
          </div>

          <div className="table-responsive" style={{ overflowX: 'auto', background: 'var(--white)', borderRadius: '8px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'var(--secondary-color)', color: 'white' }}>
                  <th style={{ padding: '1.2rem 1.5rem', borderBottom: '2px solid #eaeaea', fontSize: '1.1rem' }}>Model</th>
                  <th style={{ padding: '1.2rem 1.5rem', borderBottom: '2px solid #eaeaea', fontSize: '1.1rem' }}>G2WY1000</th>
                  <th style={{ padding: '1.2rem 1.5rem', borderBottom: '2px solid #eaeaea', fontSize: '1.1rem' }}>G2WG1000</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Voltage</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>220V 50Hz</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>220V 50Hz</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Power</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>500W</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>500W</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Application</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>For Liquid</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>For Liquid and Paste both</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Filling Range</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>100 - 1000 ml</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>100 - 1000 ml</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Working Speed</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>5 - 30 bpm</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>5 - 30 bpm</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Accuracy</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>≤ ±1%</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>≤ ±1%</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Air Pressure</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>0.4 - 0.6 MPa</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>0.4 - 0.6 MPa</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Machine Dimension</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>115 x 53 x 35 cm</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>119 x 58 x 71 cm</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Machine Weight</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>40 Kg</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>53 Kg</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
}
