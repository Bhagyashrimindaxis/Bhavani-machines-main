'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const machineImages = [
  {
    id: 'gf-1000',
    src: '/images/particle-filling-gf-1000.webp',
    alt: 'Semi Automatic Pouch Packing Machine GF Series Particle Filler',
    name: 'GF Series'
  },
  {
    id: 'fr-900',
    src: '/images/flow-wrap-fr900-horizontal-ss.webp',
    alt: 'Continuous Band Sealer FR-900 Stainless Steel',
    name: 'Band Sealer'
  },
  {
    id: 'gf-1000d',
    src: '/images/particle-filling-gf-1000d.webp',
    alt: 'Double Head Semi Automatic Particle Filling Machine',
    name: 'Double Head'
  },
  {
    id: 'gf-1000c',
    src: '/images/particle-filling-gf-1000c.webp',
    alt: 'Semi Automatic Particle & Pouch Packing System GF-1000C',
    name: 'GF-1000C'
  },
  {
    id: 'fr-1100',
    src: '/images/fr-1100-continuous-band-sealer.webp',
    alt: 'Heavy Duty Continuous Band Sealer FR-1100',
    name: 'FR-1100'
  }
];

export default function MaharashtraSemiAutoPouchPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

  return (
    <div className="product-page maharashtra-semi-auto-pouch-page">
      {/* Hero Section */}
      <section className="location-hero-section">
        <div className="container">
          {/* Breadcrumbs - Left Top Corner */}
          <nav className="location-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: '#fff', fontWeight: '600' }}>Semi Automatic Pouch Packing Machine</span>
          </nav>

          <div className="location-hero-inner">
            {/* Centered H1 */}
            <h1 className="location-hero-title">
              Semi Automatic Pouch Packing Machine Manufacturer in <span className="location-highlight">Maharashtra</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <main className="siddhi-layout-main">
        <div className="siddhi-card">
          
          {/* Top 2-Column Product Showcase Row */}
          <div className="siddhi-top-grid">
            <div>
              <div className="siddhi-img-box">
                <img 
                  key={selectedImage.id}
                  src={selectedImage.src} 
                  alt={selectedImage.alt}
                  title={selectedImage.alt}
                />
              </div>

              {/* Thumbnails */}
              <div className="siddhi-thumbs-row">
                {machineImages.map((img) => {
                  const isActive = selectedImage.id === img.id;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setSelectedImage(img)}
                      className={`siddhi-thumb-btn ${isActive ? 'active' : ''}`}
                      title={img.name}
                    >
                      <img 
                        src={img.src} 
                        alt={img.name} title={img.name} 
                        style={{ width: '100%', height: '36px', objectFit: 'contain' }} 
                      />
                      <span style={{ fontSize: '0.65rem', fontWeight: 600, color: isActive ? '#d31224' : '#64748b', whiteSpace: 'nowrap' }}>
                        {img.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="siddhi-h2">
                Semi Automatic Pouch Packing Machine
              </h2>
              <p className="siddhi-p">
                Not every packing job needs a fully automatic line. If your volumes are moderate, your product changes from week to week or your budget is tight, a machine that keeps an operator at the loading point can be the smarter buy. You still get accurate dosing and a neat sealed pouch, without paying for speed you won&#39;t use.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhawani Machines, based in Pune, builds the table-top particle filling machines (GF Series) that sit at the heart of a semi-automatic pouch packing set-up, along with the continuous band sealers that close the pouch. As manufacturer, supplier and trader, we serve packers across Maharashtra and the rest of India.
              </p>
            </div>
          </div>

          {/* What Is a Semi Automatic Pouch Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Semi Automatic Pouch Packing Machine?
          </h3>
          <p className="siddhi-p">
            A semi-automatic pouch packing machine splits the job between operator and machine. The operator positions the pouch at the filling point, and the machine doses the product accurately. The filled pouch then goes to a sealer, such as a band sealer, to be closed.
          </p>
          <p className="siddhi-p">
            Our GF Series is a digital-control particle filling machine for non-sticky solid particles and powders. It comes in single head and double head versions, and uses a microcomputer control system to keep dosing consistent from the first pouch to the last.
          </p>

          {/* Why Choose Semi Automatic Pouch Packing Machines From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Semi Automatic Pouch Packing Machines From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            Choosing the right level of automation saves money twice: once when you buy and again when you run. Here&#39;s why Maharashtra packers come to us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Built in Pune:</strong> We manufacture the machines at our base in Pune, so you can talk directly to the people who build them about your product, your pouch and your output.
            </li>
            <li>
              <strong>Two Filling Ranges:</strong> The GF-100 fills 1 to 100 g and the GF-500 fills 5 to 500 g, so small sachets and larger packs can both be handled with the right model.
            </li>
            <li>
              <strong>Single or Double Head:</strong> Double head versions fill two pouches at a time, which roughly doubles the working speed without changing how the operator works.
            </li>
            <li>
              <strong>A Complete Packing Set-Up:</strong> Filling machines and continuous band sealers come from the same maker, so the filling and sealing steps are planned together from the start.
            </li>
            <li>
              <strong>Support After Delivery:</strong> A dedicated team handles installation guidance, training and after-sales support, so the machine keeps working long after it leaves our workshop.
            </li>
          </ul>

          {/* Applications of Semi Automatic Pouch Packing Machines */}
          <h3 className="siddhi-h3">
            Applications of Semi Automatic Pouch Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flour, Atta and Powders:</h4>
            <p className="siddhi-p">
              Dry powders can be dosed into measured pouches for retail and bulk customers, which gives much more consistent weights than scooping by hand.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Rice, Pulses and Grains:</h4>
            <p className="siddhi-p">
              Free-flowing grains suit accurate machine filling, so packs of a set weight can be made for shops, distributors and households without hand weighing.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Coffee Beans, Seeds and Nuts:</h4>
            <p className="siddhi-p">
              Whole beans, seeds and nuts can be dosed neatly, which keeps pack weights even and the finished pouches looking uniform across a batch.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Dry Fruits and Snacks:</h4>
            <p className="siddhi-p">
              Small, dry products fill cleanly, and a measured sealed pouch looks more professional on the shelf than a hand-packed one does.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Small Components:</h4>
            <p className="siddhi-p">
              The same machines can dose small parts into pouches, which suits workshops and traders who pack hardware or spares in measured quantities.
            </p>
          </div>

          {/* Salient Features of Semi Automatic Pouch Packing Machines */}
          <h3 className="siddhi-h3">
            Salient Features of Semi Automatic Pouch Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Microcomputer Control:</h4>
            <p className="siddhi-p">
              A microcomputer intelligent control system drives the dosing, and filling speed can be set to slow, medium or fast to suit the product you are packing.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Accurate Dosing:</h4>
            <p className="siddhi-p">
              Precision is rated at plus or minus 1 per cent, and an infrared sensor helps prevent leakage, so each pouch holds close to the weight you set.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Smooth, Non-Blocking Flow:</h4>
            <p className="siddhi-p">
              A strong vibration design keeps product moving, so filling stays fast and smooth and the hopper doesn&#39;t clog during a long run.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Compact Table-Top Build:</h4>
            <p className="siddhi-p">
              The single head GF-100 weighs about 10 kg and runs on 220V, so it fits easily on a work bench in a small unit without special installation.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Single and Double Head Output:</h4>
            <p className="siddhi-p">
              Speeds reach 10 to 15 bags a minute on single head models and up to 30 bags a minute on double head versions, depending on the model.
            </p>
          </div>

          {/* Benefits of Semi Automatic Pouch Packing Machines */}
          <h3 className="siddhi-h3">
            Benefits of Semi Automatic Pouch Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Lower Investment:</h4>
            <p className="siddhi-p">
              Semi-automatic machines cost far less than a full form-fill-seal line, which makes them a practical first step for new and growing packing businesses.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Consistent Pack Weights:</h4>
            <p className="siddhi-p">
              Accurate dosing means every pouch holds the same amount, which builds customer trust and reduces product wasted by over-filling.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flexible Production:</h4>
            <p className="siddhi-p">
              Changing product or pouch size is simple, so a small unit can pack several products on the same machine without long set-up times.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Less Strain on the Team:</h4>
            <p className="siddhi-p">
              The machine handles the repetitive dosing, so your people spend their time loading and sealing, not weighing every pack by hand.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Room to Grow:</h4>
            <p className="siddhi-p">
              When your volumes rise, you can move up to our automatic pouch packing series without changing suppliers or your relationship with the team.
            </p>
          </div>

          {/* Semi Automatic Pouch Packing Machine Supplier in Maharashtra */}
          <h3 className="siddhi-h3">
            Semi Automatic Pouch Packing Machine Supplier in Maharashtra
          </h3>
          <p className="siddhi-p">
            Bhawani Machines supplies semi-automatic pouch packing machines and filling machines to food businesses, traders and manufacturers across Maharashtra from our base in Pune. We build what we sell, so we can tell you plainly which model suits your product and output. Our range also covers continuous band sealers, automatic pouch packing series, flow wrap and vacuum packaging, so a complete line can come from one supplier with one point of contact for support.
          </p>

          {/* Semi Automatic Pouch Packing Machine Trader in Maharashtra */}
          <h3 className="siddhi-h3">
            Semi Automatic Pouch Packing Machine Trader in Maharashtra
          </h3>
          <p className="siddhi-p">
            Looking to buy a semi-automatic pouch packing machine in Maharashtra? We handle orders for new packing set-ups and for businesses upgrading from hand packing. Tell us your product, the pouch size and the output you need, and we&#39;ll go through the right model, pricing and availability with you. You can reach us on +91 7038300451 or at info@bhawanimachines.com, and our team will help you choose.
          </p>

          {/* Frequently Asked Questions */}
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. What&#39;s the difference between semi-automatic and automatic pouch packing?
              </h4>
              <p className="siddhi-faq-a">
                In a semi-automatic set-up, an operator positions the pouch and the machine doses it. In an automatic machine, forming, filling and sealing happen in one cycle.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. How accurate is the filling?
              </h4>
              <p className="siddhi-faq-a">
                The GF Series is rated at plus or minus 1 per cent. Accuracy also depends on the product, so share yours with our team for guidance.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. Can one machine fill both powders and granules?
              </h4>
              <p className="siddhi-faq-a">
                Yes, it suits non-sticky solid particles and powders such as flour, rice, coffee, seeds and dry fruits. Sticky products need a different machine.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. How do I choose between the 100 g and 500 g models?
              </h4>
              <p className="siddhi-faq-a">
                Pick by pack size. The GF-100 fills 1 to 100 g, and the GF-500 fills 5 to 500 g. Tell us your pouch sizes and we&#39;ll recommend one.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. Do I need a separate sealer?
              </h4>
              <p className="siddhi-faq-a">
                Yes, the filled pouch is closed on a sealer. We offer continuous band sealers that suit foil, plastic and multi-layer pouches.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
