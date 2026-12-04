'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const machineImages = [
  {
    id: 'ags-100',
    src: '/images/automatic-pouch-ags-100.webp',
    alt: 'Automatic Pouch Packing Machine AGS-100',
    name: 'AGS-100'
  },
  {
    id: 'agd-100',
    src: '/images/automatic-pouch-agd-100.webp',
    alt: 'Automatic Pouch Packing Machine AGD-100',
    name: 'AGD-100'
  },
  {
    id: 'ags-500',
    src: '/images/automatic-pouch-ags-500.webp',
    alt: 'Automatic Pouch Packing Machine AGS-500',
    name: 'AGS-500'
  },
  {
    id: 'ags-1000',
    src: '/images/automatic-pouch-ags-1000.webp',
    alt: 'Automatic Pouch Packing Machine AGS-1000',
    name: 'AGS-1000'
  },
  {
    id: 'four-head',
    src: '/images/automatic-pouch-agf-100-four-head.webp',
    alt: 'Four Head Automatic Pouch Packing Machine',
    name: 'Four Head'
  }
];

export default function MaharashtraPouchPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

  return (
    <div className="product-page maharashtra-pouch-page">
      {/* Hero Section */}
      <section className="location-hero-section">
        <div className="container">
          {/* Breadcrumbs - Left Top Corner */}
          <nav className="location-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: '#fff', fontWeight: '600' }}>Automatic Pouch Packing Machine</span>
          </nav>

          <div className="location-hero-inner">
            {/* Centered H1 */}
            <h1 className="location-hero-title">
              Automatic Pouch Packing Machine Manufacturer in <span className="location-highlight">Maharashtra</span>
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
                Automatic Pouch Packing Machine
              </h2>
              <p className="siddhi-p">
                Three problems turn up in almost every manual packing room: weights that vary from pack to pack, output that depends on how many people turn up, and pouches that don&#39;t always seal properly. An automatic pouch packing machine is built to fix all three, by forming, filling and sealing each pack the same way every time.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                At Bhawani Machines in Pune, we build packaging machinery for food and product businesses. Our automatic pouch packing range runs from the 100 Series up to the 5000 Series, plus a Four Head Series, and as manufacturer, supplier and trader we serve customers across Maharashtra and the rest of India, having started in 2021.
              </p>
            </div>
          </div>

          {/* What Is an Automatic Pouch Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is an Automatic Pouch Packing Machine?
          </h3>
          <p className="siddhi-p">
            An automatic pouch packing machine is a form-fill-seal machine. It forms a pouch from a roll of film, fills it with a measured amount of product and seals it, all in one continuous cycle with very little handling in between.
          </p>
          <p className="siddhi-p">
            The 100 Series, for example, handles non-sticky solid particles and powders, and is controlled by a microchip computer with a high-precision sensor for accurate dosing. Larger series are available for higher output, so the machine can grow with the business.
          </p>

          {/* Why Choose Automatic Pouch Packing Machines From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Automatic Pouch Packing Machines From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            Buying a packing machine is a long-term decision, so it pays to know what you&#39;re getting. Here&#39;s why Maharashtra businesses come to us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Made in Pune:</strong> We manufacture our machines at our base in Pune, so you deal directly with the people who build them and can ask about the machine, the pouch and the product in one conversation.
            </li>
            <li>
              <strong>A Series for Every Output:</strong> The 100, 500, 1000 and 5000 Series and the Four Head Series give you a clear path from a small start-up line to a larger, higher-speed set-up.
            </li>
            <li>
              <strong>Tailored to Your Product:</strong> Machines can be customized to your exact production needs, from the pouch style to the filling range, instead of forcing your product to fit a standard set-up.
            </li>
            <li>
              <strong>Support After Delivery:</strong> A dedicated team handles installation guidance, training and after-sales support, so the machine keeps running long after it has been delivered.
            </li>
            <li>
              <strong>Factory-Direct Pricing:</strong> Buying directly from the manufacturer means fewer layers between you and the machine, which keeps pricing straightforward and conversations simple.
            </li>
          </ul>

          {/* Applications of Automatic Pouch Packing Machines */}
          <h3 className="siddhi-h3">
            Applications of Automatic Pouch Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flour, Atta and Powders:</h4>
            <p className="siddhi-p">
              Dry powders can be filled and sealed in measured pouches, which gives consistent packs for retail and bulk customers alike without hand weighing.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Rice, Pulses and Grains:</h4>
            <p className="siddhi-p">
              Free-flowing grains suit automatic filling well, so packs of a standard weight can be produced quickly for shops, distributors and household buyers.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Coffee Beans, Seeds and Nuts:</h4>
            <p className="siddhi-p">
              Whole beans, seeds and nuts can be dosed and sealed accurately, which keeps pack weights even and presentation neat across a whole batch.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Dry Fruits and Snacks:</h4>
            <p className="siddhi-p">
              Small, dry products fill cleanly into pouches. A neat, sealed pack looks better on the shelf and holds up better than packing by hand.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Small Components:</h4>
            <p className="siddhi-p">
              Beyond food, small parts can be filled into pouches too, which suits workshops and trading businesses that pack in measured amounts.
            </p>
          </div>

          {/* Salient Features of Automatic Pouch Packing Machines */}
          <h3 className="siddhi-h3">
            Salient Features of Automatic Pouch Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Form-Fill-Seal in One Cycle:</h4>
            <p className="siddhi-p">
              The machine forms the pouch, fills it and seals it in a single continuous run, which reduces handling and keeps the line moving without breaks.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Intelligent Control:</h4>
            <p className="siddhi-p">
              A microchip computer and a high-precision sensor work together to dose accurately, so each pouch holds the amount you set rather than a rough estimate.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Single and Double Head Options:</h4>
            <p className="siddhi-p">
              The 100 Series comes in single head (1 to 100 g) and double head (1 to 100 g x 2) versions, so you can fill one or two pouches at a time.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flexible Sealing Styles:</h4>
            <p className="siddhi-p">
              Bag formers can be changed to suit your size, and centre-sealing, side-sealing and 4-side sealing options are available for different pouch styles.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Electric or Pneumatic Drive:</h4>
            <p className="siddhi-p">
              You can choose electric or pneumatic actuation, and straight or pulling frame configurations, to match your workshop and the way your team works.
            </p>
          </div>

          {/* Benefits of Automatic Pouch Packing Machines */}
          <h3 className="siddhi-h3">
            Benefits of Automatic Pouch Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Consistent Pack Weights:</h4>
            <p className="siddhi-p">
              Accurate dosing means every pouch holds the same amount, which builds trust with customers and cuts wasted product from over-filling.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Faster, Steadier Output:</h4>
            <p className="siddhi-p">
              An automatic line runs at a steady pace, so you can plan production, meet deadlines and serve larger orders without adding more hands.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Fewer Hands, Lower Costs:</h4>
            <p className="siddhi-p">
              Automating filling and sealing frees your team for other jobs and reduces the labour needed for repetitive packing, which helps over the long term.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">A Neater, Cleaner Pack:</h4>
            <p className="siddhi-p">
              Machine-sealed pouches look uniform and hold up better in transit and on the shelf, giving your product a more professional finish.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Room to Grow:</h4>
            <p className="siddhi-p">
              Because larger series are available, you can start with a smaller machine and move up as demand rises, without changing your supplier or your packing process.
            </p>
          </div>

          {/* Automatic Pouch Packing Machine Supplier in Maharashtra */}
          <h3 className="siddhi-h3">
            Automatic Pouch Packing Machine Supplier in Maharashtra
          </h3>
          <p className="siddhi-p">
            Bhawani Machines supplies automatic pouch packing machines to food businesses, traders and manufacturers across Maharashtra from our base in Pune. We build what we sell, so we can tell you plainly which series suits your product, pouch size and output. Our packaging range also covers filling machines, flow wrap and vacuum packaging, sealers and coding equipment, so a whole line can come from one supplier with one point of contact for support.
          </p>

          {/* Automatic Pouch Packing Machine Trader in Maharashtra */}
          <h3 className="siddhi-h3">
            Automatic Pouch Packing Machine Trader in Maharashtra
          </h3>
          <p className="siddhi-p">
            Looking to buy an automatic pouch packing machine in Maharashtra? We handle orders for new packing lines and for businesses upgrading existing ones. Tell us your product, the pouch size and the output you need, and we&#39;ll go through the right model, pricing and availability with you. You can reach us on +91 7038300451 or at info@bhawanimachines.com, and our team will help you choose the right machine.
          </p>



          {/* Frequently Asked Questions */}
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. What products can an automatic pouch packing machine handle?
              </h4>
              <p className="siddhi-faq-a">
                The 100 Series suits non-sticky solid particles and powders, such as flour, rice and grains, coffee beans, seeds, nuts, dry fruits and small components.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. Which pouch sealing styles are available?
              </h4>
              <p className="siddhi-faq-a">
                Centre sealing, side sealing and 4-side sealing are available, and bag formers can be changed to suit different pouch sizes.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. Should I choose an electric or pneumatic drive?
              </h4>
              <p className="siddhi-faq-a">
                Electric needs no air supply, while pneumatic uses compressed air. Share your workshop set-up with our team and they&#39;ll recommend the better fit.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. How many pouches can the machine make per minute?
              </h4>
              <p className="siddhi-faq-a">
                The 100 Series runs at roughly 10 to 25 bags a minute, depending on the model. Higher series are available for greater output.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. Can the machine be customized for my product?
              </h4>
              <p className="siddhi-faq-a">
                Yes. We build machines to match production requirements, so share your product, pouch size and filling range and we&#39;ll advise what suits you.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
