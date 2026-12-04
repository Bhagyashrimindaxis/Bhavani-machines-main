'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const machineImages = [
  {
    id: 'agf-100-four-head',
    src: '/images/automatic-pouch-agf-100-four-head.webp',
    alt: 'Four Head Automatic Counting and Packing Machine AGF-100',
    name: 'AGF-100 Four Head'
  },
  {
    id: 'agd-100',
    src: '/images/automatic-pouch-agd-100.webp',
    alt: 'Double Head Automatic Counting and Packing Machine AGD-100',
    name: 'AGD-100 Double Head'
  },
  {
    id: 'ags-100',
    src: '/images/automatic-pouch-ags-100.webp',
    alt: 'Single Head Automatic Counting and Packing Machine AGS-100',
    name: 'AGS-100 Single Head'
  },
  {
    id: 'cpm-300',
    src: '/images/paging-machine-cpm-300.webp',
    alt: 'High-Speed Friction Feeder & Paging Machine CPM-300',
    name: 'CPM-300 Feeder'
  }
];

export default function MaharashtraCountingPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

  return (
    <div className="product-page maharashtra-counting-packing-page">
      {/* Hero Section */}
      <section className="location-hero-section">
        <div className="container">
          {/* Breadcrumbs - Left Top Corner */}
          <nav className="location-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: '#fff', fontWeight: '600' }}>Automatic Counting and Packing Machine</span>
          </nav>

          <div className="location-hero-inner">
            {/* Centered H1 */}
            <h1 className="location-hero-title">
              Automatic Counting and Packing Machine Manufacturer in <span className="location-highlight">Maharashtra</span>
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
                Automatic Counting and Packing Machine
              </h2>
              <p className="siddhi-p">
                Try counting out fifty small screws into a pouch, again and again, for a whole shift. Somebody loses count, somebody gets distracted, and half the pouches end up with forty-eight while the others hold fifty-two. Customers notice, and so do your margins.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhawani Machines manufactures, supplies and trades automatic packing machines in Maharashtra from our Pune workshop. This page covers how counting and packing machines work, where they fit and what to confirm with us before you place an order.
              </p>
            </div>
          </div>

          {/* What Is an Automatic Counting and Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is an Automatic Counting and Packing Machine?
          </h3>
          <p className="siddhi-p">
            It&#39;s a machine that measures out the right quantity of a product, drops it into a pouch and seals the pouch, all without anyone portioning items by hand. Some products are sold by weight and others by number. For both, the machine doses, fills and seals in one automatic cycle, so every pack matches what the label promises.
          </p>

          {/* Why Choose Automatic Counting and Packing Machine From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Automatic Counting and Packing Machine From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            Packing machines are a big purchase, and the right choice depends on your product, your pouch and your volume. Here&#39;s what we bring to buyers in Maharashtra:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Pune Workshop, Direct Contact:</strong> You talk to the people who build and service the machines, so questions get answered quickly and nothing gets lost along the way.
            </li>
            <li>
              <strong>Small and Large Models:</strong> Tabletop single chamber machines and bigger double chamber models are both available. Start with what you need today and step up later.
            </li>
            <li>
              <strong>Specifications in Plain Words:</strong> Chamber size, seal length and pump capacity are shared openly, and we&#39;ll work out with you what your product actually needs.
            </li>
            <li>
              <strong>Chosen for Your Product:</strong> Meat, nuts, cheese or small parts? Tell us what you pack, and we&#39;ll point you towards a model that suits it.
            </li>
            <li>
              <strong>Support After Delivery:</strong> Installation guidance and after-sales support come from a dedicated team, so you aren&#39;t on your own once the machine arrives.
            </li>
          </ul>

          {/* Applications of Automatic Counting and Packing Machines */}
          <h3 className="siddhi-h3">
            Applications of Automatic Counting and Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Small Hardware and Components:</h4>
            <p className="siddhi-p">
              Screws, washers and other small parts are usually sold by number. Automatic packing keeps each pouch consistent without anyone counting by hand.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Dry Fruits, Nuts and Seeds:</h4>
            <p className="siddhi-p">
              These products pour and fill well, so pouch machines pack them quickly in measured portions, from small retail packs to larger bags.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Rice, Grains and Pulses:</h4>
            <p className="siddhi-p">
              Staples sold in standard weights fit well on a pouch packing machine, which fills each bag accurately and seals it tight.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Coffee Beans and Tea Products:</h4>
            <p className="siddhi-p">
              Whole beans and similar dry products can be portioned into sealed pouches, so flavour and freshness are protected until the pack is opened.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flour and Powders:</h4>
            <p className="siddhi-p">
              Non-sticky powders such as flour can be dosed into pouches too, replacing slow and messy hand packing with a cleaner process.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Retail Packing Units and Startups:</h4>
            <p className="siddhi-p">
              A small business launching its first packaged product can start with a compact single head machine and add capacity later.
            </p>
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              From hardware shops to grain packers, automatic packing turns a slow manual job into a steady, repeatable one.
            </p>
          </div>

          {/* Salient Features of Automatic Counting and Packing Machines */}
          <h3 className="siddhi-h3">
            Salient Features of Automatic Counting and Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Sensor-Assisted Dosing:</h4>
            <p className="siddhi-p">
              A microchip computer works with a high-precision sensor to control dosing, so each pouch gets the amount it should.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Single, Double and Four Head Models:</h4>
            <p className="siddhi-p">
              Single head models handle 1 to 100 g, double head versions fill two portions at a time, and four head machines are built for higher volume.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Pouch Sizes You Can Switch:</h4>
            <p className="siddhi-p">
              Different sizes of bag formers can be fitted, so one machine can produce several pouch sizes as your range grows.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Choice of Seal Styles:</h4>
            <p className="siddhi-p">
              Center sealing is standard on four head models, and the 100 series also offers side sealing and four-side sealing options.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Pneumatic and Electric Drives:</h4>
            <p className="siddhi-p">
              Pneumatic machines run on air pressure of 0.4 to 0.6 MPa, and some models offer electric drive instead.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Output Up to 40 Bags a Minute:</h4>
            <p className="siddhi-p">
              The four head AGF-100 runs at 25 to 40 bags per minute, while the larger AGF-1000 runs at 25 to 35 bags per minute.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Count-Based Packing Discussed:</h4>
            <p className="siddhi-p">
              For items sold by number, our team can talk through how counting and dosing should be set up for your specific product.
            </p>
          </div>

          {/* Benefits of Choosing the Right Automatic Counting and Packing Machine */}
          <h3 className="siddhi-h3">
            Benefits of Choosing the Right Automatic Counting and Packing Machine
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Consistent Pack Contents:</h4>
            <p className="siddhi-p">
              Every pouch gets the same quantity, which protects you from customer complaints and from giving away extra product by accident.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Less Labour on the Line:</h4>
            <p className="siddhi-p">
              Machine filling frees staff from repetitive counting and packing, so they can move to inspection, boxing or dispatch instead.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Faster, Steadier Output:</h4>
            <p className="siddhi-p">
              Output holds a steady pace across the shift instead of dropping when people get tired, which makes production easier to plan.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Cleaner, Tidier Packing:</h4>
            <p className="siddhi-p">
              Automatic filling spills less and handles the product less, so pouches come out cleaner and look better on the shelf.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flexible for New Products:</h4>
            <p className="siddhi-p">
              With changeable bag formers, the same machine can pack new sizes, so launching another pack doesn&#39;t mean buying new equipment.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Room to Scale Up:</h4>
            <p className="siddhi-p">
              Start with a smaller model and move to double or four head machines as orders grow, without relearning a whole new process.
            </p>
          </div>

          {/* Automatic Counting and Packing Machine Supplier in Maharashtra */}
          <h3 className="siddhi-h3">
            Automatic Counting and Packing Machine Supplier in Maharashtra
          </h3>
          <p className="siddhi-p">
            Bhawani Machines supplies automatic packing machines to food packers, small factories and trading businesses across Maharashtra, from the Pune region to other cities and towns in the state.
          </p>
          <p className="siddhi-p">
            Starting a new packing line, or tired of hand-counting every pouch? Tell us your product, pouch size and target output, and we&#39;ll help you shortlist a model. Please confirm delivery and installation timelines with our team when you enquire.
          </p>

          {/* Automatic Counting and Packing Machine Trader in Maharashtra */}
          <h3 className="siddhi-h3">
            Automatic Counting and Packing Machine Trader in Maharashtra
          </h3>
          <p className="siddhi-p">
            We&#39;re traders as well as manufacturers, so we can also supply sealing, coding and carton packing equipment alongside your packing machine. That lets you complete the line with one supplier.
          </p>
          <p className="siddhi-p">
            Dry fruit sellers, grain packers, hardware distributors and new packaging startups in Maharashtra are welcome to get in touch. One conversation about the whole line avoids mismatched equipment later.
          </p>
          <p className="siddhi-p">
            To enquire, contact Bhawani Machines with your product, pouch size and daily volume, and our team will take you through the options.
          </p>

          {/* Frequently Asked Questions */}
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. What is an automatic counting and packing machine?
              </h4>
              <p className="siddhi-faq-a">
                It&#39;s a machine that dispenses a set quantity of product into a pouch and seals it automatically. That replaces manual portioning, so packs are faster and more consistent.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. What kinds of products can it pack?
              </h4>
              <p className="siddhi-faq-a">
                Products such as flour, rice, grains, coffee beans, seeds, nuts, dry fruits and small components suit these machines. Non-sticky solid particles and powders work best.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. What is the difference between single and four head machines?
              </h4>
              <p className="siddhi-faq-a">
                A single head machine fills one pouch at a time, while a four head machine has four independent filling heads and delivers much higher output.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. How fast does it run?
              </h4>
              <p className="siddhi-faq-a">
                Speed depends on the model. The 100 series single and double head machines run at roughly 10 to 25 bags per minute, and the four head models reach up to 40 bags per minute.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. Can the machine be customized for my product?
              </h4>
              <p className="siddhi-faq-a">
                Yes. If your product, pack size or counting requirement is specific, contact Bhawani Machines, and the team will discuss a setup that fits.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
