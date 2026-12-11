'use client';

import { useState } from 'react';
import Link from 'next/link';

const productImages = [
  {
    id: 'gf-1000',
    src: '/images/particle-filling-gf-1000.webp',
    alt: 'Floor Standing Particle Filling Machine - GF 1000',
    name: 'GF - 1000',
    subtext: '10 - 1000 g',
    badge: 'GF - 1000',
  },
  {
    id: 'gf-1000d',
    src: '/images/particle-filling-gf-1000d.webp',
    alt: 'Floor Standing Particle Filling Machine - GF 1000D (Double Head)',
    name: 'GF - 1000D',
    subtext: 'Double Head',
    badge: 'GF - 1000D Double',
  },
  {
    id: 'gf-5000',
    src: '/images/particle-filling-gf-5000.webp',
    alt: 'Floor Standing Particle Filling Machine - GF 5000',
    name: 'GF - 5000',
    subtext: '50 - 5000 g',
    badge: 'GF - 5000',
  },
  {
    id: 'gf-1000c',
    src: '/images/particle-filling-gf-1000c.webp',
    alt: 'Floor Standing Particle Filling Machine - GF C1000',
    name: 'GF - C1000',
    subtext: 'High Capacity',
    badge: 'GF - C1000',
  },
];

export default function LargeParticleFillingMachinePage() {
  const [selectedImage, setSelectedImage] = useState(productImages[0]);

  return (
    <div className="product-page">
      {/* Product Header */}
      <section className="product-header-section bg-light" style={{ padding: '4rem 0', borderBottom: '1px solid #eaeaea' }}>
        <div className="container">
          <div className="breadcrumbs" style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
            <Link href="/">Home</Link> &gt; <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Floor Standing Particle Filling Machine (GF-1000 to GF-5000)</span>
          </div>
          <h1 className="section-title text-center" style={{ margin: '0', fontSize: '2.5rem' }}>Floor Standing Particle Filling Machine (GF-1000 to GF-5000)</h1>
          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', marginTop: '10px' }}>High Capacity Models: GF-1000, GF-1000D, GF-5000, GF-C1000</p>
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

              {/* Thumbnails Grid */}
              <div className="thumbnail-gallery thumbnail-grid col-4" style={{ gap: '8px' }}>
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
                        padding: '6px',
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
                        <div style={{ fontSize: '0.7rem', color: '#666', marginTop: '2px' }}>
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
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', fontWeight: '500' }}>Tea Leaves</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', fontWeight: '500' }}>Coffee Beans</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', fontWeight: '500' }}>Seeds & Grains</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', fontWeight: '500' }}>Whole Grains</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', fontWeight: '500' }}>Nuts & Dry Fruits</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', fontWeight: '500' }}>Hardware Parts</div>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="product-info">
              <h2 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.5rem' }}>High Capacity Filling for Industrial Applications</h2>
              <p style={{ color: 'var(--text-light)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                Our Floor Standing Particle Filling Machine is built for high-volume packaging needs. Featuring a digital display controller and robust stainless steel construction, these models offer superior precision and efficiency for a wide variety of granular and solid materials.
              </p>

              <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', border: '1px solid #eaeaea', marginBottom: '2rem' }}>
                <h4 style={{ color: 'var(--secondary-color)', marginBottom: '10px' }}>Digital Display Controller</h4>
                <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>More stable, more efficient, easier to operate. Features Set Weight, Filled Quantity, +/- Weight, Set Speed, and Start/Suspend controls.</p>
              </div>

              <h3 style={{ fontSize: '1.3rem', color: 'var(--secondary-color)', marginBottom: '1rem' }}>Performance and Features</h3>
              <ul className="product-feature-list" style={{ listStyle: 'none', padding: '0', marginBottom: '2.5rem' }}>
                <li style={{ marginBottom: '1rem', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <i className="fas fa-check-circle" style={{ color: 'var(--primary-color)', marginTop: '4px' }}></i>
                  <span><strong>Intelligent Control:</strong> Using microcomputer intelligent control, filling speed can be adjusted as slow, medium and fast.</span>
                </li>
                <li style={{ marginBottom: '1rem', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <i className="fas fa-check-circle" style={{ color: 'var(--primary-color)', marginTop: '4px' }}></i>
                  <span><strong>High Accuracy:</strong> Infrared sensor for high leakage prevention accuracy.</span>
                </li>
                <li style={{ marginBottom: '1rem', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <i className="fas fa-check-circle" style={{ color: 'var(--primary-color)', marginTop: '4px' }}></i>
                  <span><strong>Versatile Application:</strong> Suitable for flour, rice, coffee powder, coffee beans, seeds, dry fruits, micro and small components such as non-sticky solid particles.</span>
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
            <p className="section-subtitle mx-auto">Detailed specifications for high-capacity floor-standing models.</p>
          </div>

          <div className="table-responsive" style={{ overflowX: 'auto', background: 'var(--white)', borderRadius: '8px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'var(--secondary-color)', color: 'white' }}>
                  <th style={{ padding: '1.2rem 1.5rem', borderBottom: '2px solid #eaeaea', fontSize: '1.1rem' }}>Model</th>
                  <th style={{ padding: '1.2rem 1.5rem', borderBottom: '2px solid #eaeaea', fontSize: '1.1rem' }}>GF - 1000</th>
                  <th style={{ padding: '1.2rem 1.5rem', borderBottom: '2px solid #eaeaea', fontSize: '1.1rem' }}>GF - 1000D</th>
                  <th style={{ padding: '1.2rem 1.5rem', borderBottom: '2px solid #eaeaea', fontSize: '1.1rem' }}>GF - 5000</th>
                  <th style={{ padding: '1.2rem 1.5rem', borderBottom: '2px solid #eaeaea', fontSize: '1.1rem' }}>GF - C1000</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Voltage</td>
                  <td colSpan="4" style={{ padding: '1rem 1.5rem', textAlign: 'center', color: 'var(--text-light)' }}>220V 50Hz</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Power</td>
                  <td colSpan="2" style={{ padding: '1rem 1.5rem', textAlign: 'center', color: 'var(--text-light)' }}>200W</td>
                  <td colSpan="2" style={{ padding: '1rem 1.5rem', textAlign: 'center', color: 'var(--text-light)' }}>300W</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Filling Range</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>10 - 1000 g</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>10 - 1000 g x 2</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>50 - 5000 g</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>50 - 5000 g</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Working Speed</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>10 - 20 bags/min</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>20 - 30 bags/min</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>5 - 15 bags/min</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>5 - 15 bags/min</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Application</td>
                  <td colSpan="2" style={{ padding: '1rem 1.5rem', textAlign: 'center', color: 'var(--text-light)' }}>Granules & Powder</td>
                  <td colSpan="2" style={{ padding: '1rem 1.5rem', textAlign: 'center', color: 'var(--text-light)' }}>Chips, etc</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Hopper Size</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>30 x 30.5 x 35 cm</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>44 x 22 x 32 cm</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>22 x 22 x 32 cm</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>35 x 55 x 39 cm</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Precision</td>
                  <td colSpan="4" style={{ padding: '1rem 1.5rem', textAlign: 'center', color: 'var(--text-light)' }}>± 1 %</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Machine Dimension</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>30.5 x 51 x 125 cm</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>60 x 51 x 125 cm</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>37 x 66 x 145 cm</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>43 x 90 x 109 cm</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)' }}>Machine Weight</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>25 Kg</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>55 Kg</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>45 Kg</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)' }}>50 Kg</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
}
