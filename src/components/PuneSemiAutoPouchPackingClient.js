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

export default function PuneSemiAutoPouchPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

  return (
    <div className="product-page pune-semi-auto-pouch-page">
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
              Semi Automatic Pouch Packing Machine Manufacturer in <span className="location-highlight">Pune</span>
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
                Semi Automatic Pouch Packing Machine in Pune
              </h2>
              <p className="siddhi-p">
                A full automatic line is a great thing, but it is not the right answer for everyone. If you are just starting out, pack a few different products, or simply don’t need high speed yet, a semi-automatic machine is often the more sensible choice. The machine handles the tricky part, which is measuring the product accurately. Your operator handles the simple part, which is placing the pouch and sealing it.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhawani Machines is a Pune-based manufacturer of packaging machinery. We make the GF Series table-top particle filling machines, which sit at the heart of a semi-automatic packing set-up, along with continuous band sealers to close the pouch. If you are packing by hand in Pune today, this is usually the easiest first step towards machine packing.
              </p>
            </div>
          </div>

          {/* What Is a Semi Automatic Pouch Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Semi Automatic Pouch Packing Machine?
          </h3>
          <p className="siddhi-p">
            In simple words, the work is shared. The operator holds the pouch under the filling point, and the machine drops in exactly the quantity you have set. The filled pouch then goes to a sealer, such as a band sealer, which closes it.
          </p>
          <p className="siddhi-p">
            Our GF Series is a digital-control filling machine made for non-sticky solid particles and powders. It is available in single head and double head versions, and its microcomputer control keeps the quantity steady from the first pouch of the day to the last.
          </p>

          {/* Why Choose Semi Automatic Pouch Packing Machines From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Semi Automatic Pouch Packing Machines From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            The best machine is the one that matches your work, not the biggest one in the catalogue. Here is why Pune packers choose to talk to us first:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Made Right Here in Pune:</strong> You can speak to, and even visit, the people who build the machine. Questions about your product or pouch get a straight answer, not a guess.
            </li>
            <li>
              <strong>Pick the Right Size:</strong> The GF-100 handles 1 to 100 g and the GF-500 handles 5 to 500 g. Small sachets and larger packs both have a proper fit.
            </li>
            <li>
              <strong>Get More Done With Double Head:</strong> The double head version fills two pouches at a time, so output goes up without making the work harder for your operator.
            </li>
            <li>
              <strong>Filling and Sealing Planned Together:</strong> Since the filling machine and the band sealer come from the same maker, they work well together from day one.
            </li>
            <li>
              <strong>We Don’t Disappear After Delivery:</strong> Installation guidance, training and after-sales support are handled by our own team, which is easier when we are in the same city as you.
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
              Precision is rated at plus or minus 1 percent, and an infrared sensor helps prevent leakage, so each pouch holds close to the weight you set.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Smooth, Non-Blocking Flow:</h4>
            <p className="siddhi-p">
              A strong vibration design keeps product moving, so filling stays fast and smooth and the hopper doesn’t clog during a long run.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Compact Table-Top Build:</h4>
            <p className="siddhi-p">
              The single head GF-100 weighs about 10 kg and runs on 220V, so it fits easily on a workbench in a small unit without special installation.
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
            <h4 className="siddhi-h4">Start Without a Big Investment:</h4>
            <p className="siddhi-p">
              A semi-automatic machine costs much less than a full automatic line, so you can begin machine packing without stretching your budget.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Every Pouch Weighs the Same:</h4>
            <p className="siddhi-p">
              Your customers get the quantity they pay for, and you stop losing money on extra products in every pack.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Easy to Switch Between Products:</h4>
            <p className="siddhi-p">
              Changing the product or pouch size is simple, which suits a small unit that packs different items through the week.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Less Tiring for Your Team:</h4>
            <p className="siddhi-p">
              Nobody has to weigh each pack by hand any more. Your people just load, seal and move on, which is faster and far less tiring.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Upgrade When You’re Ready:</h4>
            <p className="siddhi-p">
              When orders grow, you can move to our automatic pouch packing series and continue working with the same team.
            </p>
          </div>

          {/* Semi Automatic Pouch Packing Machine Supplier in Pune */}
          <h3 className="siddhi-h3">
            Semi Automatic Pouch Packing Machine Supplier in Pune
          </h3>
          <p className="siddhi-p">
            If you pack masala, flour, grains, dry fruits, snacks or small parts in Pune, we can supply the semi-automatic machine that fits your work. Tell us what you pack and how much you need in a day, and we will suggest the right model, whether that is a single head or a double head, a GF-100 or a GF-500. We also make continuous band sealers and automatic pouch packing machines, and we offer flow wrap and vacuum packaging, so everything can come from one local supplier.
          </p>

          {/* Semi Automatic Pouch Packing Machine Trader in Pune */}
          <h3 className="siddhi-h3">
            Semi Automatic Pouch Packing Machine Trader in Pune
          </h3>
          <p className="siddhi-p">
            Want to buy a semi-automatic pouch packing machine in Pune? We help new packers set up their first machine and help existing units move away from hand packing. Share your product, pouch size and daily requirement, and we will explain the right model, price and delivery time. You are welcome to visit us in Pune to see the machines working. Call <a href="tel:+917038300451" style={{ color: '#d31224', fontWeight: 600 }}>+91 7038300451</a> or write to <a href="mailto:info@bhawanimachines.com" style={{ color: '#d31224', fontWeight: 600 }}>info@bhawanimachines.com</a>.
          </p>

          {/* Frequently Asked Questions */}
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. Is semi-automatic different from automatic pouch packing?
              </h4>
              <p className="siddhi-faq-a">
                Yes. In a semi-automatic set-up, the operator places the pouch and the machine measures the product. In an automatic machine, forming, filling and sealing all happen in one cycle.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. How accurate is the filling?
              </h4>
              <p className="siddhi-faq-a">
                The GF Series is rated at plus or minus 1 percent. Results also depend on your product, so tell us what you pack and we will guide you.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. Can the same machine fill powders and granules?
              </h4>
              <p className="siddhi-faq-a">
                Yes, it works for non-sticky solid particles and powders such as flour, rice, coffee, seeds and dry fruits. Sticky products need a different machine.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. Which one should I take, the GF-100 or the GF-500?
              </h4>
              <p className="siddhi-faq-a">
                It depends on your pack size. The GF-100 fills 1 to 100 g and the GF-500 fills 5 to 500 g. Share your pouch sizes and we will tell you which is better for you.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. Can I come and see the machine in Pune?
              </h4>
              <p className="siddhi-faq-a">
                Yes. Please call us before you visit, so we can set up a demo with your type of product.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
