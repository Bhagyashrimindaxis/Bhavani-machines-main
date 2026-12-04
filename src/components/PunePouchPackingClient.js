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

export default function PunePouchPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

  return (
    <div className="product-page pune-pouch-page">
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
              Automatic Pouch Packing Machine Manufacturer in <span className="location-highlight">Pune</span>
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
                Automatic Pouch Packing Machine in Pune
              </h2>
              <p className="siddhi-p">
                Walk into any small packing unit in Pune and you will see the same scene: someone weighing, someone filling, someone sealing, and a pile of orders waiting. It works, until a worker takes leave or a big order comes in. An automatic pouch packing machine does that whole job on its own, with the same weight and the same seal in every pack.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhawani Machines is a Pune-based maker of packaging machinery. Since 2021, we have been building automatic pouch packing machines in the 100, 500, 1000 and 5000 Series, plus a Four Head Series, for food sellers, packers and traders who want to move out of hand packing.
              </p>
            </div>
          </div>

          {/* What Is an Automatic Pouch Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is an Automatic Pouch Packing Machine?
          </h3>
          <p className="siddhi-p">
            Think of it as a small packing line inside one machine. It takes plain film from a roll, shapes it into a pouch, drops in the exact quantity of your product and seals it shut. Then it starts the next pouch, without anyone touching the pack in between.
          </p>
          <p className="siddhi-p">
            Our 100 Series is made for non-sticky solid particles and powders. A microchip computer and a high-precision sensor control the dosing, so the quantity you set is the quantity that goes into the pouch. If your sales grow, the higher series are there when you need more output.
          </p>

          {/* Why Choose Automatic Pouch Packing Machines From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Automatic Pouch Packing Machines From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            Packing machines are not something you replace every year, so it helps to know who you&#39;re buying from. Here&#39;s why Pune businesses prefer us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Built in Your Own City:</strong> Our machines are made in Pune, so you can visit, see the machine working and talk to the people who built it. No waiting on out-of-state dispatch for a simple question.
            </li>
            <li>
              <strong>Quick Help When You Need It:</strong> Being local means faster installation, easier training for your operators and quicker response if something needs attention after delivery.
            </li>
            <li>
              <strong>A Series for Every Output:</strong> The 100, 500, 1000 and 5000 Series and the Four Head Series give you a clear path from a small start-up unit to a high-speed line.
            </li>
            <li>
              <strong>Tailored to Your Product:</strong> We can customize the machine to your production needs, from the pouch style to the filling range, instead of making your product fit a standard set-up.
            </li>
            <li>
              <strong>Factory-Direct Pricing:</strong> You buy straight from the manufacturer, so pricing stays simple and there are no middle layers.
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
            <h4 className="siddhi-h4">Every Pack Weighs the Same:</h4>
            <p className="siddhi-p">
              Your customers get the quantity they paid for, and you stop giving away extra product in every pouch.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Packing That Doesn’t Slow Down:</h4>
            <p className="siddhi-p">
              The machine works at a steady speed through the day, so a big order is no longer a big worry.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Your Team Can Do More:</h4>
            <p className="siddhi-p">
              When filling and sealing happen automatically, your workers can move to checking, labelling, dispatch or other tasks that need a person.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Packs You Are Proud to Sell:</h4>
            <p className="siddhi-p">
              Clean, even seals make your product look more professional on the shelf and help it travel better.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">A Machine That Grows With You:</h4>
            <p className="siddhi-p">
              Start small and move to a higher series later, without changing your supplier or your way of working.
            </p>
          </div>

          {/* Automatic Pouch Packing Machine Supplier in Pune */}
          <h3 className="siddhi-h3">
            Automatic Pouch Packing Machine Supplier in Pune
          </h3>
          <p className="siddhi-p">
            If you run a food unit, a grain or masala packing business, a dry fruit shop or a small manufacturing workshop in Pune, we can supply the right pouch packing machine from our own base here. We will ask a few simple questions about your product, pouch size and daily quantity, and then suggest the series that makes sense, without pushing a bigger machine than you need. Along with pouch packing, we also offer filling machines, flow wrap and vacuum packaging, sealers and coding equipment, so you can build your whole packing line with one supplier.
          </p>

          {/* Automatic Pouch Packing Machine Trader in Pune */}
          <h3 className="siddhi-h3">
            Automatic Pouch Packing Machine Trader in Pune
          </h3>
          <p className="siddhi-p">
            Looking to buy an automatic pouch packing machine in Pune? Whether it is your first machine or a replacement for an old one, we will help you choose. Share what you pack, the pouch size and the output you need, and we will explain the right model, price and delivery time. You are also welcome to visit us in Pune and see the machines in person. Call <a href="tel:+917038300451" style={{ color: '#d31224', fontWeight: 600 }}>+91 7038300451</a> or write to <a href="mailto:info@bhawanimachines.com" style={{ color: '#d31224', fontWeight: 600 }}>info@bhawanimachines.com</a>.
          </p>

          {/* Frequently Asked Questions */}
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. Do you provide automatic pouch packing machines in Pune?
              </h4>
              <p className="siddhi-faq-a">
                Yes. We manufacture them in Pune and supply them to businesses in the city and nearby areas, with installation guidance and after-sales support from our local team.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. Which products can I pack with the 100 Series?
              </h4>
              <p className="siddhi-faq-a">
                It suits non-sticky solid particles and powders, such as flour, rice and grains, coffee beans, seeds, nuts, dry fruits and small components.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. Can I see the machine working before I buy it?
              </h4>
              <p className="siddhi-faq-a">
                Yes. Since our base is in Pune, you can visit us and see the machine in action. Call us first so we can plan a demo around your product.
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
                Yes. Share your product, pouch size and filling range, and we will advise what suits you best.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
