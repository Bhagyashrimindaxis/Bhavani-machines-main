'use client';

import { useState } from 'react';
import Link from 'next/link';

const modelsData = [
  {
    id: 'lt450l',
    name: 'LT450L',
    subtitle: 'L Sealing Machine with Conveyor',
    badge: 'Model LT450L (With Conveyor)',
    image: '/images/l-sealer-machine-lt450l.webp',
    heading: 'Semi-Automatic L-Sealer with Integrated Conveyor',
    description:
      'The LT450L L Sealing Machine with Conveyor is an efficient semi-automatic packaging machine engineered for seamless shrink packaging operations. Equipped with an integrated outfeed conveyor belt, it automatically transfers sealed packages to downstream shrink tunnels, maximizing throughput and reducing manual handling for boxes, books, and electronic items.',
    features: [
      {
        title: 'Automatic Shrink Film Feeding',
        desc: 'It automatically feeds POF, PE, or PVC shrink film with smooth tension control and precise cut-off.',
      },
      {
        title: 'Versatile Product Packaging',
        desc: 'Ideal for packaging boxes, books, stationery, hardware, and consumer electronics.',
      },
      {
        title: 'Production Line Integration',
        desc: 'It fits conveniently into a production line operation, pairing seamlessly with conveyor systems and shrink tunnels.',
      },
      {
        title: 'Durable All-Steel Construction',
        desc: 'With durable all steel construction, it will give you years of reliable service and consistently high quality seals.',
      },
    ],
  },
  {
    id: 'fql450a',
    name: 'FQL 450 A',
    subtitle: 'Pneumatic Industrial L-Sealer',
    badge: 'Model FQL 450 A',
    image: '/images/l-sealer-machine-fql450a.webp',
    heading: 'Heavy-Duty Pneumatic L-Bar & Side Sealing Machine',
    description:
      'The FQL 450 A L-Sealer Machine is a high-speed pneumatic packaging powerhouse engineered for demanding continuous operations. Capable of handling up to 30 bags per minute with an expansive 560 x 440 mm seal tangent capacity, it provides both L-bar and side-sealing options with customizable sizing to suit diverse commercial requirements.',
    features: [
      {
        title: 'Dual Sealing Capability',
        desc: 'L bar sealer / side sealing machine both options available to match your specific shrink packaging workflow.',
      },
      {
        title: 'Customizable Sizing',
        desc: 'Size can be customized as per customer requirement for distinct package formats.',
      },
      {
        title: 'Automatic Film Feeding',
        desc: 'It automatically feeds POF, PE, or PVC shrink film with precision alignment and minimal film wastage.',
      },
      {
        title: 'Enhanced Process Monitoring',
        desc: 'Easily monitor the packaging process, improve efficiency, and reduce operating errors with ergonomic controls.',
      },
    ],
  },
];

export default function LSealingMachinePage() {
  const [selectedModel, setSelectedModel] = useState(modelsData[0]);

  return (
    <div className="product-page">
      {/* Product Header */}
      <section className="product-header-section bg-light" style={{ padding: '4rem 0', borderBottom: '1px solid #eaeaea' }}>
        <div className="container">
          <div className="breadcrumbs" style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
            <Link href="/">Home</Link> &gt; <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>L Sealing Machine for Shrink Film (LT450L &amp; FQL 450 A)</span>
          </div>
          <h1 className="section-title text-center" style={{ margin: '0', fontSize: '2.5rem' }}>L Sealing Machine for Shrink Film (LT450L &amp; FQL 450 A)</h1>
          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', marginTop: '10px' }}>
            Models LT450L (With Conveyor) & FQL 450 A (Pneumatic L-Sealer)
          </p>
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
                    zIndex: 2,
                  }}
                >
                  {selectedModel.badge}
                </span>
                <img 
                  key={selectedModel.id}
                  src={selectedModel.image} 
                  alt={`L Sealing Machine - ${selectedModel.name}`}
                  title={`L Sealing Machine - ${selectedModel.name}`} 
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: '390px', 
                    objectFit: 'contain',
                    transition: 'all 0.3s ease',
                  }} 
                />
              </div>

              {/* Model Selector Tabs */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginBottom: '1.5rem' }}>
                {modelsData.map((model) => {
                  const isSelected = selectedModel.id === model.id;
                  return (
                    <button
                      key={model.id}
                      onClick={() => setSelectedModel(model)}
                      style={{
                        padding: '12px 14px',
                        borderRadius: '8px',
                        border: isSelected ? '2px solid var(--primary-color)' : '1px solid #eaeaea',
                        background: isSelected ? 'rgba(230, 0, 0, 0.04)' : '#ffffff',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.2s ease',
                        boxShadow: isSelected ? '0 4px 12px rgba(230, 0, 0, 0.1)' : 'none',
                      }}
                    >
                      <div
                        style={{
                          fontWeight: '700',
                          fontSize: '0.95rem',
                          color: isSelected ? 'var(--primary-color)' : 'var(--secondary-color)',
                          marginBottom: '3px',
                        }}
                      >
                        Model {model.name}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#666', lineHeight: '1.3' }}>
                        {model.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>
              
              <div style={{ marginTop: '2rem' }}>
                <h4 style={{ marginBottom: '1rem', color: 'var(--secondary-color)' }}>Applicable Materials & Products:</h4>
                <div className="applicable-products-grid">
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '4px', border: '1px solid #eee', fontSize: '0.9rem' }}>POF Shrink Film</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '4px', border: '1px solid #eee', fontSize: '0.9rem' }}>PE Shrink Film</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '4px', border: '1px solid #eee', fontSize: '0.9rem' }}>PVC Shrink Film</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '4px', border: '1px solid #eee', fontSize: '0.9rem' }}>Packaging Boxes</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '4px', border: '1px solid #eee', fontSize: '0.9rem' }}>Books & Print</div>
                  <div style={{ background: '#f9f9f9', padding: '10px', textAlign: 'center', borderRadius: '4px', border: '1px solid #eee', fontSize: '0.9rem' }}>Electronics</div>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="product-info">
              <h2 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.5rem' }}>
                {selectedModel.heading}
              </h2>
              <p style={{ color: 'var(--text-light)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                {selectedModel.description}
              </p>

              <h3 style={{ fontSize: '1.3rem', color: 'var(--secondary-color)', marginBottom: '1rem' }}>
                Performance and Features ({selectedModel.name})
              </h3>
              <ul className="product-feature-list" style={{ listStyle: 'none', padding: '0', marginBottom: '2.5rem' }}>
                {selectedModel.features.map((feat, idx) => (
                  <li key={idx} style={{ marginBottom: '1rem', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <i className="fas fa-check-circle" style={{ color: 'var(--primary-color)', marginTop: '4px' }}></i>
                    <span><strong>{feat.title}:</strong> {feat.desc}</span>
                  </li>
                ))}
              </ul>

              <div className="product-actions" style={{ display: 'flex', gap: '1rem' }}>
                <a href="/#contact" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>Request a Quote</a>
                <a 
                  href="https://wa.me/917517950451" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-outline" 
                  style={{ padding: '1rem 2.5rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '10px' }}
                >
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
            <p className="section-subtitle mx-auto">Detailed engineering specifications for LT450L and FQL 450 A L-Sealers.</p>
          </div>

          <div className="table-responsive" style={{ overflowX: 'auto', background: 'var(--white)', borderRadius: '8px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', maxWidth: '850px', margin: '0 auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
              <thead>
                <tr style={{ background: 'var(--secondary-color)', color: 'white' }}>
                  <th style={{ padding: '1.2rem 1.5rem', borderBottom: '2px solid #eaeaea', fontSize: '1.1rem', borderRight: '1px solid rgba(255,255,255,0.2)', width: '34%' }}>Model</th>
                  <th style={{ padding: '1.2rem 1.5rem', borderBottom: '2px solid #eaeaea', fontSize: '1.1rem', borderRight: '1px solid rgba(255,255,255,0.2)', width: '33%', textAlign: 'center' }}>LT450L (With Conveyor)</th>
                  <th style={{ padding: '1.2rem 1.5rem', borderBottom: '2px solid #eaeaea', fontSize: '1.1rem', width: '33%', textAlign: 'center' }}>FQL 450 A</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)', borderRight: '1px solid #eaeaea' }}>Voltage</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center', borderRight: '1px solid #eaeaea' }}>220V 50Hz</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center' }}>220V 50Hz</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)', borderRight: '1px solid #eaeaea' }}>Power</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center', borderRight: '1px solid #eaeaea' }}>1 KW</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center' }}>1.35 KW</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)', borderRight: '1px solid #eaeaea' }}>Sealing / Tangent Size</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center', borderRight: '1px solid #eaeaea' }}>400 x 300 mm</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center' }}>560 x 440 mm</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)', borderRight: '1px solid #eaeaea' }}>Speed / Production Capacity</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center', borderRight: '1px solid #eaeaea' }}>0 - 20 pcs/min</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center' }}>15 - 30 bags/min</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)', borderRight: '1px solid #eaeaea' }}>Film Material</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center', borderRight: '1px solid #eaeaea' }}>PE, POF, PVC</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center' }}>PE, POF, PVC</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)', borderRight: '1px solid #eaeaea' }}>Sealing Time / Air Pressure</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center', borderRight: '1px solid #eaeaea' }}>0 - 6 sec max</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center' }}>0.5 - 0.7 MPa</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)', borderRight: '1px solid #eaeaea' }}>Highest Packaging Height</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center', borderRight: '1px solid #eaeaea' }}>Standard Adjustable</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center' }}>140 mm</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)', borderRight: '1px solid #eaeaea' }}>Machine Dimension</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center', borderRight: '1px solid #eaeaea' }}>1007 x 680 x 900 mm</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center' }}>1650 x 920 x 1450 mm</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--secondary-color)', borderRight: '1px solid #eaeaea' }}>Machine Weight</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center', borderRight: '1px solid #eaeaea' }}>66 Kg</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-light)', textAlign: 'center' }}>300 Kg</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
}
