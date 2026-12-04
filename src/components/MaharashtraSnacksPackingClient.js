'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const machineImages = [
  {
    id: 'bg350',
    src: '/images/flow-wrap-machine.webp',
    alt: 'High-Speed Flow Wrap Snacks Packaging Machine BG-350',
    name: 'BG-350 Flow Wrap'
  },
  {
    id: 'ags-500-snack',
    src: '/images/automatic-pouch-ags-500.webp',
    alt: 'Automatic Vertical Snacks Pouch Packing Machine',
    name: 'Vertical Pouch Line'
  },
  {
    id: 'four-head-snack',
    src: '/images/automatic-pouch-agf-100-four-head.webp',
    alt: 'Multi-Head Snacks Weigher & Pouch Packing Machine',
    name: 'Multi-Head Weigher'
  },
  {
    id: 'ags-1000-snack',
    src: '/images/automatic-pouch-ags-1000.webp',
    alt: 'High Capacity Snacks Pouch Packing Machine AGS-1000',
    name: 'AGS-1000'
  }
];

export default function MaharashtraSnacksPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

  return (
    <div className="product-page maharashtra-snacks-packing-page">
      {/* Hero Section */}
      <section className="location-hero-section">
        <div className="container">
          {/* Breadcrumbs - Left Top Corner */}
          <nav className="location-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: '#fff', fontWeight: '600' }}>Snacks Packing Machine</span>
          </nav>

          <div className="location-hero-inner">
            {/* Centered H1 */}
            <h1 className="location-hero-title">
              Snacks Packing Machine Manufacturer in <span className="location-highlight">Maharashtra</span>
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
              <div className="siddhi-thumbs-row" style={{ gridTemplateColumns: `repeat(${machineImages.length}, 1fr)` }}>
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
                Snacks Packing Machine
              </h2>
              <p className="siddhi-p">
                Walk into any kirana store or supermarket in Maharashtra and the snack aisle tells the story. Chips, namkeen, puffed snacks and roasted nuts all sit side by side, and the pouch that holds them has to keep the product crisp, look neat and survive the journey from factory to shelf.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhawani Machines is a manufacturer, supplier and trader of snacks packing machines in Maharashtra, based in Pune. This page explains what a snacks packing machine does, where it is used and what to check before you buy one for your unit.
              </p>
            </div>
          </div>

          {/* What Is a Snacks Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Snacks Packing Machine?
          </h3>
          <p className="siddhi-p">
            A snacks packing machine fills a measured quantity of snacks into a pouch and seals it, usually in one continuous cycle. Pouch packing machines form the bag from a roll of film, drop in the product, seal it and cut it. For solid items like biscuits and bakery snacks, flow wrap machines wrap each piece individually. Both save the time and mess of packing by hand.
          </p>

          {/* Why Choose Snacks Packing Machine From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Snacks Packing Machine From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            Buying a packing machine is a big decision for a food business, and a wrong choice is expensive. Here&#39;s why buyers in Maharashtra talk to us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Made in Pune:</strong> We manufacture packaging machinery from our base in Pune, so you can speak directly with the people who build the machines.
            </li>
            <li>
              <strong>Machines for Different Snacks:</strong> Pouch packing and flow wrap options are available, so you can pick the style that suits your product and your pack.
            </li>
            <li>
              <strong>Customised Solutions:</strong> If your pack size, product or production target is unusual, tell us about it, and we&#39;ll discuss a machine built around it.
            </li>
            <li>
              <strong>After-Sales Support:</strong> A dedicated team looks after installation help and service after delivery, so a breakdown does not leave you stuck for long.
            </li>
            <li>
              <strong>Direct Dealing:</strong> Buying from the manufacturer means clear pricing and straight answers, without layers of sellers in between to slow things down.
            </li>
          </ul>

          {/* Applications of Snacks Packing Machines */}
          <h3 className="siddhi-h3">
            Applications of Snacks Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Chips and Wafers:</h4>
            <p className="siddhi-p">
              Light, crisp products need gentle, consistent filling. Pouch machines help keep each pack at a steady weight, ready for retail shelves.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Namkeen and Savoury Mixes:</h4>
            <p className="siddhi-p">
              Maharashtra&#39;s namkeen makers pack many varieties in different pouch sizes. A machine with adjustable bag formers makes that switching simpler.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Puffed and Extruded Snacks:</h4>
            <p className="siddhi-p">
              Bulky, lightweight snacks need large pouches filled quickly. Automatic packing keeps output steady during busy production runs.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Nuts, Dry Fruits and Roasted Seeds:</h4>
            <p className="siddhi-p">
              Pouch packing suits nuts, seeds and similar items, which are sold in small and large packs through shops and gift counters.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Biscuits and Bakery Snacks:</h4>
            <p className="siddhi-p">
              Flow wrap machines suit biscuits, cookies and similar solid items, wrapping each piece or stack in a neat, sealed pack.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Pulses and Dry Snack Mixes:</h4>
            <p className="siddhi-p">
              Roasted pulses and trail-style mixes are often packed in pouches too, and the same machine can handle several product types.
            </p>
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              From a small home-scale unit to a growing factory, a good packing machine makes every snack pack look consistent and professional.
            </p>
          </div>

          {/* Salient Features of Snacks Packing Machines */}
          <h3 className="siddhi-h3">
            Salient Features of Snacks Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Form-Fill-Seal Operation:</h4>
            <p className="siddhi-p">
              The machine forms the pouch, fills the snack and seals it in one continuous cycle, which cuts down on hand labour.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Multi-Head Weighing and Packing:</h4>
            <p className="siddhi-p">
              Multi-head versions weigh the product accurately before it drops into the pouch, so each pack stays close to its target weight.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Touchscreen PLC Control:</h4>
            <p className="siddhi-p">
              A smart touchscreen and PLC make it easier to set pack length and other settings without complicated adjustments.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Sealing Options:</h4>
            <p className="siddhi-p">
              Center sealing, side sealing and four-side sealing options are available on pouch packing models, depending on the pack style you need.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Changeable Bag Formers:</h4>
            <p className="siddhi-p">
              Different sizes of bag formers can be used on the same machine, which helps when you pack more than one pouch size.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Electric or Pneumatic Drive:</h4>
            <p className="siddhi-p">
              Both drive types are offered on selected models, so you can choose what suits your workshop and power setup.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Flow Wrap Option:</h4>
            <p className="siddhi-p">
              For biscuits and similar solid items, flow wrap models such as the BG350 series offer fast, servo-controlled wrapping.
            </p>
          </div>

          {/* Benefits of Choosing the Right Snacks Packing Machine */}
          <h3 className="siddhi-h3">
            Benefits of Choosing the Right Snacks Packing Machine
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Steadier Pack Weights:</h4>
            <p className="siddhi-p">
              Accurate weighing and filling help keep every pouch close to the weight printed on it, which protects both margins and customer trust.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Faster Production:</h4>
            <p className="siddhi-p">
              Machines packing at a steady pace let you fill larger orders without adding more workers or stretching your shifts.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">A Neater Pack:</h4>
            <p className="siddhi-p">
              Clean, even seals make pouches look professional on the shelf, and that matters a lot when snacks compete for attention.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Less Product Waste:</h4>
            <p className="siddhi-p">
              Controlled filling and sealing mean fewer spilled snacks, fewer torn pouches and less product thrown away at the end of a shift.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Easier Hygiene:</h4>
            <p className="siddhi-p">
              Less hand contact during packing helps keep the product cleaner, which is important for any food business and its customers.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Room to Grow:</h4>
            <p className="siddhi-p">
              A machine that handles several pouch sizes lets you launch new packs and sizes without buying a whole new line each time.
            </p>
          </div>

          {/* Snacks Packing Machine Supplier in Maharashtra */}
          <h3 className="siddhi-h3">
            Snacks Packing Machine Supplier in Maharashtra
          </h3>
          <p className="siddhi-p">
            Bhawani Machines supplies snacks packing machines to food businesses across Maharashtra, from small snack makers in smaller towns to larger factories near the big cities.
          </p>
          <p className="siddhi-p">
            Planning a new unit, or replacing a machine that has seen better days? Tell us your product, pack size and target output, and we&#39;ll help you shortlist the right model. Please confirm delivery and installation timelines with our team when you enquire.
          </p>

          {/* Snacks Packing Machine Trader in Maharashtra */}
          <h3 className="siddhi-h3">
            Snacks Packing Machine Trader in Maharashtra
          </h3>
          <p className="siddhi-p">
            As a trader as well as a manufacturer, Bhawani Machines can help buyers who need packing equipment sourced and supplied in good time. That covers pouch packing machines and related sealing equipment.
          </p>
          <p className="siddhi-p">
            Snack makers, distributors and start-ups in Maharashtra are welcome to get in touch. Talking to one supplier about the whole line avoids mismatched equipment.
          </p>
          <p className="siddhi-p">
            To ask about a machine, contact Bhawani Machines with your product, pouch size and expected output, and our team will guide you through the options.
          </p>

          {/* Frequently Asked Questions */}
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. What is a snack packing machine?
              </h4>
              <p className="siddhi-faq-a">
                It is a machine that measures out a quantity of snacks, puts it into a pouch or wrapper and seals it, usually automatically, so packs are faster and more consistent than hand packing.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. Which snacks can be packed on these machines?
              </h4>
              <p className="siddhi-faq-a">
                Pouch packing machines handle items like snacks, nuts, seeds, pulses and dry fruits, while flow wrap machines suit biscuits, bakery items and chocolates. Share your product with our team to confirm the best fit.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. What pouch sealing styles are available?
              </h4>
              <p className="siddhi-faq-a">
                Center sealing, side sealing and four-side sealing options are available on pouch packing models. The right style depends on how you want the finished pack to look.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. How fast is a snack packing machine?
              </h4>
              <p className="siddhi-faq-a">
                Speed depends on the model and your product. Multi-head pouch packing machines are listed at 20 to 60 pouches per minute, and flow wrap models can run faster for suitable products.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. Can Bhawani Machines build a customised machine?
              </h4>
              <p className="siddhi-faq-a">
                Yes. If your pack size, product or output target is specific, contact the team, and they will discuss a machine tailored to your requirements.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
