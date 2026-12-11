'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const categories = [
  { id: 'all', label: 'All Equipment', icon: 'fa-th-large' },
  { id: 'sealing', label: 'Sealing & Capping', icon: 'fa-tape' },
  { id: 'carton', label: 'Carton Packaging Lines', icon: 'fa-boxes' },
  { id: 'filling', label: 'Filling & Pouch Packing', icon: 'fa-fill-drip' },
  { id: 'wrapping', label: 'Wrapping & Vacuum', icon: 'fa-shield-alt' },
  { id: 'coding', label: 'Coding & Conveyors', icon: 'fa-barcode' },
];

const galleryItems = [
  // 1. Sealing & Capping Machinery
  {
    id: 'l-sealer-lt450l',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'L Sealing Machine with Conveyor',
    model: 'LT450L',
    image: '/images/l-sealer-machine-lt450l.webp',
    spec: '0 - 20 pcs/min • 400 x 300 mm Sealing Size',
    link: '/l-sealing-machine',
  },
  {
    id: 'l-sealer-fql450a',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'Pneumatic Industrial L-Sealer',
    model: 'FQL 450 A',
    image: '/images/l-sealer-machine-fql450a.webp',
    spec: '15 - 30 bags/min • 560 x 440 mm Seal Tangent',
    link: '/l-sealing-machine',
  },
  {
    id: 'cbs-fr900-h-ms',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'Continuous Band Sealer (Horizontal MS)',
    model: 'FR-900 MS',
    image: '/images/flow-wrap-fr900-horizontal-ms.webp',
    spec: '0 - 12 m/min • Horizontal Mild Steel Body',
    link: '/continuous-band-sealer',
  },
  {
    id: 'cbs-fr900-h-ss',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'Continuous Band Sealer (Horizontal SS)',
    model: 'FR-900 SS',
    image: '/images/flow-wrap-fr900-horizontal-ss.webp',
    spec: 'Stainless Steel Food & Pharma Grade Body',
    link: '/continuous-band-sealer',
  },
  {
    id: 'cbs-fr900-v-ms',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'Continuous Band Sealer (Vertical MS)',
    model: 'FR-900V MS',
    image: '/images/flow-wrap-fr900-vertical-ms.webp',
    spec: 'Vertical Orientation for Liquid & Powder Pouches',
    link: '/continuous-band-sealer',
  },
  {
    id: 'cbs-fr900-v-ss',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'Continuous Band Sealer (Vertical SS)',
    model: 'FR-900V SS',
    image: '/images/flow-wrap-fr900-vertical-ss.webp',
    spec: 'Corrosion-Resistant Stainless Steel Vertical Frame',
    link: '/continuous-band-sealer',
  },
  {
    id: 'cbs-fr1100',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'Heavy-Duty Continuous Band Sealer',
    model: 'FR-1100',
    image: '/images/fr-1100-continuous-band-sealer.webp',
    spec: '25 Kg Loading Capacity • 80 - 600 mm Bag Height',
    link: '/continuous-band-sealer-1100',
  },
  {
    id: 'cap-hc50',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'Handheld Cap Sealing Machine',
    model: 'HC-50',
    image: '/images/cap-sealing-handheld-hc-50.webp',
    spec: '10 - 50 mm Diameter • Flexible Torque Control',
    link: '/cap-sealing-machine',
  },
  {
    id: 'cap-ddx450',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'Desktop Electric Cap Sealing Machine',
    model: 'DDX-450',
    image: '/images/cap-sealing-ddx-450.webp',
    spec: 'Semi-Automatic Tabletop Screw Capping',
    link: '/cap-sealing-machine-desktop',
  },
  {
    id: 'cap-dk50',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'ROPP Cap Sealing Machine',
    model: 'DK-50/D',
    image: '/images/cap-sealing-ropp-dk-50.webp',
    spec: 'Heavy-Duty Aluminum Pilfer-Proof Capping',
    link: '/cap-sealing-machine-ropp',
  },
  {
    id: 'can-lt100',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'Semi-Automatic Can Sealing Machine',
    model: 'LT-100',
    image: '/images/can-sealing-machines-lt-100.webp',
    spec: 'Tin, PET, Paper Can Hermetic Double-Seam',
    link: '/can-sealing-machine-lt160',
  },
  {
    id: 'ind-dgyf200',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'Manual Induction Foil Sealer',
    model: 'DGYF-200',
    image: '/images/induction-sealing-dgyf-200.webp',
    spec: 'Electromagnetic Foil Cap Sealer (20 - 100 mm)',
    link: '/induction-sealing-machine',
  },
  {
    id: 'ind-lgyf2000',
    category: 'sealing',
    categoryName: 'Sealing & Capping',
    title: 'Continuous Conveyor Induction Sealer',
    model: 'LGYF-2000',
    image: '/images/induction-sealing-lgyf-2000.webp',
    spec: 'Water-Cooled High-Speed In-line Foil Sealing',
    link: '/induction-sealing-machine-continuous',
  },

  // 2. Carton Packaging & Strapping Lines
  {
    id: 'carton-line',
    category: 'carton',
    categoryName: 'Carton Packaging Lines',
    title: 'Automatic Carton Packaging Line',
    model: 'Auto System',
    image: '/images/automatic-carton-packaging-line.webp',
    spec: 'Integrated Erecting, Sealing, Strapping & Conveying',
    link: '/automatic-carton-packing-line',
  },
  {
    id: 'carton-fxj6050',
    category: 'carton',
    categoryName: 'Carton Packaging Lines',
    title: 'Carton Sealing Machine',
    model: 'FXJ-6050',
    image: '/images/carton-sealing-machine-fxj-6050.webp',
    spec: '20 m/min • Top & Bottom Uniform Tape Sealing',
    link: '/carton-sealing-machine',
  },
  {
    id: 'carton-auto-flap',
    category: 'carton',
    categoryName: 'Carton Packaging Lines',
    title: 'Auto Flap Folding Carton Sealer',
    model: 'CS-Auto',
    image: '/images/carton-sealer-auto-flap-folding.webp',
    spec: 'Automatic Top Flap Folding & Fast Tape Sealing',
    link: '/auto-flap-carton-sealer',
  },
  {
    id: 'carton-edge-mh',
    category: 'carton',
    categoryName: 'Carton Packaging Lines',
    title: 'Carton Edge Sealing Machine',
    model: 'MH-FJ-P1',
    image: '/images/edge-sealing-machine-mh-fj-p1.webp',
    spec: 'Four Corner & Edge Taping for Heavy Export Cartons',
    link: '/edge-sealing-machine',
  },
  {
    id: 'case-erector-auto',
    category: 'carton',
    categoryName: 'Carton Packaging Lines',
    title: 'Automatic Case Erector & Bottom Sealer',
    model: 'CE-Series',
    image: '/images/case-erector.webp',
    spec: 'Fast Carton Forming & Bottom Tape Sealing',
    link: '/case-erector',
  },
  {
    id: 'strap-tp6000',
    category: 'carton',
    categoryName: 'Carton Packaging Lines',
    title: 'Automatic Box Strapping Machine',
    model: 'TP-6000',
    image: '/images/automatic-strapping-machine-tp-6000.webp',
    spec: 'High-Speed Polypropylene Arch Strapping',
    link: '/automatic-strapping-machine',
  },
  {
    id: 'strap-as100h',
    category: 'carton',
    categoryName: 'Carton Packaging Lines',
    title: 'Semi-Automatic Box Strapping Machine',
    model: 'AS-100H',
    image: '/images/box-strapping-machine-as-100h.webp',
    spec: 'Tension Adjustable Box & Parcel Strapping',
    link: '/box-strapping-machine',
  },

  // 3. Filling & Pouch Packing Machines
  {
    id: 'pouch-ags1000',
    category: 'filling',
    categoryName: 'Filling & Pouch Packing',
    title: 'Automatic Pouch Packing Machine',
    model: 'AGS-1000',
    image: '/images/automatic-pouch-ags-1000.webp',
    spec: 'Vertical Form Fill Seal for Granules & Powders',
    link: '/automatic-pouch-packing-machine',
  },
  {
    id: 'pouch-agf100',
    category: 'filling',
    categoryName: 'Filling & Pouch Packing',
    title: '4-Head Particle Packaging Machine',
    model: 'AGF-100',
    image: '/images/automatic-pouch-agf-100-four-head.webp',
    spec: 'High-Precision 4-Head Linear Weigher Packer',
    link: '/automatic-particle-filling-machine-four-head',
  },
  {
    id: 'pouch-paste-afm',
    category: 'filling',
    categoryName: 'Filling & Pouch Packing',
    title: 'Automatic Paste Pouch Packing Machine',
    model: 'AFM-Mixer',
    image: '/images/automatic-pouch-paste-afm-mixer.webp',
    spec: 'Heated Hopper & Agitator for Viscous Liquids & Pastes',
    link: '/automatic-paste-filling-machine-mixer',
  },
  {
    id: 'fill-liq-g1wy',
    category: 'filling',
    categoryName: 'Filling & Pouch Packing',
    title: 'Pneumatic Single-Head Liquid Filler',
    model: 'G1WY',
    image: '/images/pneumatic-liquid-filling-g1wy.webp',
    spec: 'High Accuracy Piston Dosing (100 - 1000 ml)',
    link: '/pneumatic-liquid-filling-machine',
  },
  {
    id: 'fill-liq-double',
    category: 'filling',
    categoryName: 'Filling & Pouch Packing',
    title: 'Double Head Liquid Filling Machine',
    model: 'G2WY',
    image: '/images/double-head-filling-machine.webp',
    spec: 'Dual Nozzle High Throughput Liquid Dispenser',
    link: '/double-nozzle-filling-machine',
  },
  {
    id: 'fill-paste-mixer',
    category: 'filling',
    categoryName: 'Filling & Pouch Packing',
    title: 'Horizontal Hopper Paste Filling Machine',
    model: 'PM-Mixer',
    image: '/images/paste-horizontal-hopper-mixer.webp',
    spec: 'Integrated Ribbon Agitator for Heavy Creams & Pastes',
    link: '/paste-filling-machine',
  },
  {
    id: 'fill-powder-vpf',
    category: 'filling',
    categoryName: 'Filling & Pouch Packing',
    title: 'Automatic Powder Auger Filling Machine',
    model: 'VPF-1000',
    image: '/images/powder-filling-vpf-1000.webp',
    spec: 'Servo Auger Dispenser for Spices & Fine Powders',
    link: '/automatic-powder-filling-machine',
  },
  {
    id: 'fill-manual-a02',
    category: 'filling',
    categoryName: 'Filling & Pouch Packing',
    title: 'Manual Liquid & Paste Filling Machine',
    model: 'A02 / A03',
    image: '/images/manual-paste-filling-a02.webp',
    spec: 'Compact Benchtop Dispenser (5 - 50 ml)',
    link: '/manual-paste-filling-machine',
  },

  // 4. Wrapping & Vacuum Packaging
  {
    id: 'shrink-bs',
    category: 'wrapping',
    categoryName: 'Wrapping & Vacuum',
    title: 'Industrial Shrink Wrapping Machine',
    model: 'BS-4525',
    image: '/images/shrink-wrapping-machine.webp',
    spec: 'Hot Air Circulating Tunnel with Quartz Heaters',
    link: '/shrink-wrapping-machine',
  },
  {
    id: 'web-sealer',
    category: 'wrapping',
    categoryName: 'Wrapping & Vacuum',
    title: 'Heavy-Duty Web Sealer Machine',
    model: 'WS-Series',
    image: '/images/web-sealer-machine.webp',
    spec: 'Continuous PE Film Sleeve Sealing for Bottled Bundles',
    link: '/web-sealer-machine',
  },
  {
    id: 'stretch-wrap',
    category: 'wrapping',
    categoryName: 'Wrapping & Vacuum',
    title: 'Pallet & Box Stretch Wrapping Machine',
    model: 'SW-Series',
    image: '/images/stretch-wrapping-machine.webp',
    spec: 'Rotary Turntable with Pre-Stretch Film Carriage',
    link: '/stretch-wrapping-machine',
  },
  {
    id: 'vac-vs600',
    category: 'wrapping',
    categoryName: 'Wrapping & Vacuum',
    title: 'External Vacuum Packaging Machine',
    model: 'VS-600',
    image: '/images/vacuum-packaging-vs-600-full-table.webp',
    spec: 'External Nozzle Suction for Large & Heavy Bags',
    link: '/vacuum-packaging-machine',
  },
  {
    id: 'vac-dz260',
    category: 'wrapping',
    categoryName: 'Wrapping & Vacuum',
    title: 'Single Chamber Tabletop Vacuum Packager',
    model: 'DZ-260',
    image: '/images/vacuum-packaging-dz-260-l.webp',
    spec: 'Commercial Transparent Acrylic Chamber Vacuum Sealer',
    link: '/vacuum-packaging-machine',
  },
  {
    id: 'vac-double',
    category: 'wrapping',
    categoryName: 'Wrapping & Vacuum',
    title: 'Double Chamber Industrial Vacuum Packaging',
    model: 'DZ-600/2S',
    image: '/images/vacuum-packaging-double-chamber.webp',
    spec: 'Continuous Heavy-Duty Dual Working Chambers',
    link: '/vacuum-packaging-machine-double',
  },

  // 5. Coding, Labeling & Conveyors
  {
    id: 'tij-qm5001',
    category: 'coding',
    categoryName: 'Coding & Conveyors',
    title: 'Online Conveyor Thermal Inkjet Printer',
    model: 'QM-5001',
    image: '/images/coding-machine-tij-qm-5001.webp',
    spec: '600 DPI Variable Data & Barcode Online Coder',
    link: '/coding-machine-tij',
  },
  {
    id: 'tij-qm860',
    category: 'coding',
    categoryName: 'Coding & Conveyors',
    title: 'Handheld Portable Thermal Inkjet Printer',
    model: 'QM-860',
    image: '/images/coding-machine-tij-qm-860.webp',
    spec: 'Ultra-Light 0.6 kg Body • Quick-Swap Cartridges',
    link: '/coding-machine-tij',
  },
  {
    id: 'cij-pm3001',
    category: 'coding',
    categoryName: 'Coding & Conveyors',
    title: 'Continuous Inkjet Printer (CIJ)',
    model: 'PM-3001',
    image: '/images/coding-machine-cij-pm-3001.webp',
    spec: 'Non-Contact Industrial High-Speed Batch Printing',
    link: '/coding-machine-cij',
  },
  {
    id: 'label-lt150n',
    category: 'coding',
    categoryName: 'Coding & Conveyors',
    title: 'Automatic Round Bottle Labeling Machine',
    model: 'LT-150N',
    image: '/images/bottle-labelling-lt-150n.webp',
    spec: 'In-line Conveyor Label Applicator for Bottles & Jars',
    link: '/bottle-labelling-machine-auto',
  },
  {
    id: 'label-lt50',
    category: 'coding',
    categoryName: 'Coding & Conveyors',
    title: 'Semi-Automatic Round Bottle Labeler',
    model: 'LT-50',
    image: '/images/bottle-labelling-lt-50.webp',
    spec: 'Benchtop Precision Labeler for Glass & Plastic Bottles',
    link: '/bottle-labelling-machine',
  },
  {
    id: 'page-cpm300',
    category: 'coding',
    categoryName: 'Coding & Conveyors',
    title: 'High-Speed Automatic Paging Machine',
    model: 'CPM-300',
    image: '/images/paging-machine-cpm-300.webp',
    spec: 'Friction Feeder for Bags, Pouches & Carton Sheets',
    link: '/paging-machine',
  },
  {
    id: 'conv-cb',
    category: 'coding',
    categoryName: 'Coding & Conveyors',
    title: 'Industrial Slat & Belt Conveyor System',
    model: 'CB Series',
    image: '/images/standard-conveyor-cb.webp',
    spec: 'Variable Speed Food-Grade Stainless Steel Conveyor',
    link: '/conveyor',
  },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeModalItem, setActiveModalItem] = useState(null);

  // Filter items
  const filteredItems = selectedCategory === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === selectedCategory);

  // Grouped by category when viewing all
  const categoryGroups = categories
    .filter((c) => c.id !== 'all')
    .map((cat) => ({
      ...cat,
      items: galleryItems.filter((item) => item.category === cat.id),
    }));

  return (
    <div className="gallery-page" style={{ background: '#f8fafc', minHeight: '100vh', paddingBottom: '5rem' }}>
      {/* Hero Header */}
      <section className="gallery-hero" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#fff', padding: '4.5rem 0 3.5rem', textAlign: 'center', borderBottom: '3px solid var(--primary-color)' }}>
        <div className="container">
          <div className="gallery-breadcrumb" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>
            <Link href="/" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>Home</Link>
            <i className="fas fa-chevron-right" style={{ fontSize: '0.75rem' }}></i>
            <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Packaging Machine Gallery: Sealers, Fillers, Strappers &amp; Coders</span>
          </div>
          <span style={{ display: 'inline-block', background: 'rgba(230, 0, 0, 0.15)', color: '#ff6b6b', border: '1px solid rgba(230, 0, 0, 0.35)', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '2px', padding: '0.35rem 1rem', borderRadius: '50px', marginBottom: '1rem' }}>
            Industrial Equipment Showcase
          </span>
          <h1 style={{ fontSize: '2.8rem', fontWeight: '800', marginBottom: '0.75rem', letterSpacing: '-0.5px', color: '#ffffff' }}>Packaging Machine Gallery: Sealers, Fillers, Strappers &amp; Coders</h1>
          <h2 style={{ fontSize: '1.25rem', color: 'rgba(255, 255, 255, 0.85)', fontWeight: 600, maxWidth: '680px', margin: '0.5rem auto 1rem', lineHeight: '1.5' }}>
            Industrial Packaging &amp; Processing Machinery Photo Showcase
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.8)', maxWidth: '680px', margin: '0 auto', lineHeight: '1.6' }}>
            Browse our complete range of packaging, sealing, filling, wrapping, and coding machinery organized category-wise.
          </p>

          {/* Quick Category Filter Bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginTop: '2.5rem' }}>
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              const count = cat.id === 'all'
                ? galleryItems.length
                : galleryItems.filter((i) => i.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    background: isActive ? 'var(--primary-color)' : 'rgba(255, 255, 255, 0.1)',
                    color: '#ffffff',
                    border: isActive ? '1px solid var(--primary-color)' : '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '30px',
                    padding: '8px 18px',
                    fontSize: '0.88rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.2s ease',
                    boxShadow: isActive ? '0 4px 14px rgba(230, 0, 0, 0.35)' : 'none',
                  }}
                >
                  <i className={`fas ${cat.icon}`} style={{ fontSize: '0.85rem' }}></i>
                  <span>{cat.label}</span>
                  <span
                    style={{
                      background: isActive ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.15)',
                      borderRadius: '12px',
                      padding: '2px 7px',
                      fontSize: '0.72rem',
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Gallery Section */}
      <section className="section" style={{ padding: '3.5rem 0' }}>
        <div className="container">
          
          {selectedCategory === 'all' ? (
            // Render Grouped Category-Wise Sections
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
              {categoryGroups.map((group) => (
                <div key={group.id} id={group.id}>
                  {/* Category Header */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '10px',
                          background: 'rgba(230, 0, 0, 0.08)',
                          color: 'var(--primary-color)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.2rem',
                        }}
                      >
                        <i className={`fas ${group.icon}`}></i>
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--secondary-color)', margin: 0 }}>
                          {group.label}
                        </h3>
                        <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
                          {group.items.length} Machines Available
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedCategory(group.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--primary-color)',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      View Category Only <i className="fas fa-arrow-right" style={{ fontSize: '0.75rem' }}></i>
                    </button>
                  </div>

                  {/* Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '22px' }}>
                    {group.items.map((item) => (
                      <GalleryCard
                        key={item.id}
                        item={item}
                        onEnlarge={() => setActiveModalItem(item)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Render Single Selected Category Grid
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <div>
                  <span style={{ color: 'var(--primary-color)', fontWeight: '700', fontSize: '0.85rem', letterSpacing: '1px' }}>
                    Category View
                  </span>
                  <h3 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--secondary-color)', marginTop: '4px', marginBottom: '4px' }}>
                    {categories.find((c) => c.id === selectedCategory)?.label}
                  </h3>
                  <p style={{ color: '#64748b', fontSize: '0.95rem', margin: 0 }}>
                    Showing {filteredItems.length} machines in this category
                  </p>
                </div>

                <button
                  onClick={() => setSelectedCategory('all')}
                  style={{
                    background: '#f1f5f9',
                    border: '1px solid #cbd5e1',
                    color: '#334155',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    fontSize: '0.88rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <i className="fas fa-th-large"></i> View All Categories
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '22px' }}>
                {filteredItems.map((item) => (
                  <GalleryCard
                    key={item.id}
                    item={item}
                    onEnlarge={() => setActiveModalItem(item)}
                  />
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Lightbox Modal */}
      {activeModalItem && (
        <div
          onClick={() => setActiveModalItem(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(5px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              maxWidth: '700px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
              position: 'relative',
              animation: 'fadeIn 0.25s ease',
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModalItem(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: '#f1f5f9',
                border: 'none',
                color: '#334155',
                fontSize: '1.1rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                transition: 'background 0.2s',
              }}
            >
              <i className="fas fa-times"></i>
            </button>

            {/* Modal Image */}
            <div
              style={{
                background: '#ffffff',
                padding: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '360px',
                borderBottom: '1px solid #f1f5f9',
              }}
            >
              <img
                src={activeModalItem.image}
                alt={activeModalItem.title} title={activeModalItem.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '340px',
                  objectFit: 'contain',
                }}
              />
            </div>

            {/* Modal Info */}
            <div style={{ padding: '1.75rem 2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span
                  style={{
                    background: 'rgba(230, 0, 0, 0.08)',
                    color: 'var(--primary-color)',
                    fontSize: '0.78rem',
                    fontWeight: '700',
                    padding: '3px 10px',
                    borderRadius: '20px',
                  }}
                >
                  {activeModalItem.categoryName}
                </span>
                <span
                  style={{
                    background: '#f1f5f9',
                    color: '#475569',
                    fontSize: '0.78rem',
                    fontWeight: '700',
                    padding: '3px 10px',
                    borderRadius: '20px',
                  }}
                >
                  Model {activeModalItem.model}
                </span>
              </div>

              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--secondary-color)', marginBottom: '6px' }}>
                {activeModalItem.title}
              </h3>
              <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                {activeModalItem.spec}
              </p>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link
                  href={activeModalItem.link}
                  className="btn btn-primary"
                  style={{ padding: '0.8rem 1.6rem', fontSize: '0.95rem', textDecoration: 'none' }}
                >
                  View Product Page <i className="fas fa-arrow-right" style={{ marginLeft: '6px' }}></i>
                </Link>
                <a
                  href={`https://wa.me/917517950451?text=Hi%2C%20I%20am%20interested%20in%20${encodeURIComponent(activeModalItem.title)}%20(${activeModalItem.model}).%20Please%20share%20quotation.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ padding: '0.8rem 1.6rem', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <i className="fab fa-whatsapp" style={{ color: '#25d366' }}></i> Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Sub-component for individual card
function GalleryCard({ item, onEnlarge }) {
  return (
    <div
      style={{
        background: '#ffffff',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
      }}
      className="gallery-card-hover"
    >
      {/* Image Container */}
      <div
        onClick={onEnlarge}
        style={{
          position: 'relative',
          padding: '1.5rem',
          background: '#ffffff',
          minHeight: '220px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          borderBottom: '1px solid #f1f5f9',
        }}
      >
        {/* Model Badge */}
        <span
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            background: 'var(--primary-color)',
            color: '#ffffff',
            fontSize: '0.72rem',
            fontWeight: '700',
            padding: '3px 9px',
            borderRadius: '12px',
            zIndex: 2,
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          }}
        >
          {item.model}
        </span>

        {/* Zoom Hint */}
        <span
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: 'rgba(0,0,0,0.05)',
            color: '#64748b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.75rem',
            zIndex: 2,
          }}
          title="Click to view full photo"
        >
          <i className="fas fa-search-plus"></i>
        </span>

        <img
          src={item.image}
          alt={item.title} title={item.title}
          style={{
            maxWidth: '100%',
            maxHeight: '180px',
            objectFit: 'contain',
            transition: 'transform 0.3s ease',
          }}
        />
      </div>

      {/* Card Content */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3
          style={{
            fontSize: '1.05rem',
            fontWeight: '700',
            color: 'var(--secondary-color)',
            marginBottom: '6px',
            lineHeight: '1.4',
          }}
        >
          {item.title}
        </h3>
        <p
          style={{
            fontSize: '0.82rem',
            color: '#64748b',
            lineHeight: '1.4',
            marginBottom: '1.25rem',
          }}
        >
          {item.spec}
        </p>

        {/* Action Link */}
        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
          <button
            onClick={onEnlarge}
            style={{
              background: 'none',
              border: 'none',
              color: '#64748b',
              fontSize: '0.82rem',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              padding: 0,
            }}
          >
            <i className="fas fa-eye"></i> Quick View
          </button>

          <Link
            href={item.link}
            style={{
              color: 'var(--primary-color)',
              fontSize: '0.82rem',
              fontWeight: '700',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            Details <i className="fas fa-arrow-right" style={{ fontSize: '0.7rem' }}></i>
          </Link>
        </div>
      </div>
    </div>
  );
}
