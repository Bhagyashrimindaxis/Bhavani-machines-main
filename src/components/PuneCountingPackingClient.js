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
    name: 'AGD-100'
  },
  {
    id: 'ags-100',
    src: '/images/automatic-pouch-ags-100.webp',
    alt: 'Single Head Automatic Counting and Packing Machine AGS-100',
    name: 'AGS-100'
  },
  {
    id: 'ags-1000',
    src: '/images/automatic-pouch-ags-1000.webp',
    alt: 'High Capacity Packing Machine AGF-1000 / AGS-1000',
    name: 'AGF-1000'
  },
  {
    id: 'cpm-300',
    src: '/images/paging-machine-cpm-300.webp',
    alt: 'High-Speed Friction Feeder & Paging Machine CPM-300',
    name: 'CPM-300 Feeder'
  }
];

export default function PuneCountingPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

  return (
    <div className="product-page pune-counting-packing-page">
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
              Automatic Counting and Packing Machine Manufacturer in <span className="location-highlight">Pune</span>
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
                Automatic Counting and Packing Machine in Pune
              </h2>
              <p className="siddhi-p">
                Counting and packing by hand sounds simple until you do it all day. Someone loses count, someone gets distracted, and soon one pouch has 48 pieces while the next has 52. Customers notice the difference, and your margins feel it too.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhawani Machines manufacturers, supplies and trades automatic counting and packing machines from our workshop in Pune. This page explains how these machines work, where they fit and what to discuss with us before you order.
              </p>
            </div>
          </div>

          {/* What Is an Automatic Counting and Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is an Automatic Counting and Packing Machine?
          </h3>
          <p className="siddhi-p">
            It is a machine that measures the right quantity of your product, drops it into a pouch and seals it, with nobody portioning items by hand. Some products are sold by weight and some by number. In both cases the machine doses, fills and seals in one automatic cycle, so every pack matches what the label says.
          </p>

          {/* Why Choose Automatic Counting and Packing Machine From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Automatic Counting and Packing Machine From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            The right machine depends on your product, your pouch and how much you pack in a day. Here is what Pune buyers get when they work with us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Made in Pune:</strong> You can talk to the team that builds and services the machines, and visit us to see them working. Questions get straight answers.
            </li>
            <li>
              <strong>From One Head to Four:</strong> Single head, double head and four head models are available, so you can begin with a compact machine and move up when orders grow.
            </li>
            <li>
              <strong>Matched to Your Product:</strong> Screws, nuts, grains, powders or tea? Tell us what you pack and the pouch size you use, and we will suggest the model and set-up that suits it.
            </li>
            <li>
              <strong>Clear Advice on Counting:</strong> For items sold by number, we sit down with you and work out how counting and dosing should be set up for your product, instead of giving a one-size-fits-all answer.
            </li>
            <li>
              <strong>Support After Delivery:</strong> Installation guidance and after-sales help come from our own team, and being in the same city makes it quicker for us to reach you.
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

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Retail Packing Units and Startups:</h4>
            <p className="siddhi-p">
              A small business launching its first packaged product can start with a compact single head machine and add capacity later.
            </p>
          </div>

          <p className="siddhi-p" style={{ marginTop: '0.5rem', marginBottom: '1.5rem', fontStyle: 'italic', color: '#64748b' }}>
            From hardware shops to grain packers, automatic packing turns a slow manual job into a steady, repeatable one.
          </p>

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
            <h4 className="siddhi-h4">Every Pouch Has the Same Contents:</h4>
            <p className="siddhi-p">
              Your customers get exactly what the label says, and you stop giving away extra products by mistake.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Your Team Does Better Work:</h4>
            <p className="siddhi-p">
              Once counting and filling are automatic, your staff can move to inspection, boxing or dispatch, where they are more useful.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">A Steady Pace All Day:</h4>
            <p className="siddhi-p">
              The machine doesn’t slow down when people get tired, so production is easier to plan.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Cleaner-Looking Packs:</h4>
            <p className="siddhi-p">
              Less spilling and less handling means neat pouches that look better on the shelf.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">New Pack Sizes Without New Machines:</h4>
            <p className="siddhi-p">
              With changeable bag formers, launching another pouch size doesn’t mean buying new equipment.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Grow at Your Own Speed:</h4>
            <p className="siddhi-p">
              Start with a smaller model and step up to double or four heads when orders increase, with the same supplier and the same way of working.
            </p>
          </div>

          {/* Automatic Counting and Packing Machine Supplier in Pune */}
          <h3 className="siddhi-h3">
            Automatic Counting and Packing Machine Supplier in Pune
          </h3>
          <p className="siddhi-p">
            If you run a food packing unit, a hardware business, a dry fruit shop or a small factory in Pune, we can supply an automatic counting and packing machine from our own base here. Starting a new packing line, or tired of counting every pouch by hand? Tell us your product, pouch size and how much you want to pack, and we will help you pick a model. Please check delivery and installation timelines with our team when you enquire.
          </p>

          {/* Automatic Counting and Packing Machine Trader in Pune */}
          <h3 className="siddhi-h3">
            Automatic Counting and Packing Machine Trader in Pune
          </h3>
          <p className="siddhi-p">
            We are also a trader, so besides the packing machine we can supply sealing, coding and carton packing equipment, which lets you complete your line with one supplier. Dry fruit sellers, grain packers, hardware distributors and new packaging startups in Pune are welcome to get in touch. Share your product, pouch size and daily quantity, and our team will take you through the options. Call <a href="tel:+917038300451" style={{ color: '#d31224', fontWeight: 600 }}>+91 7038300451</a> or write to <a href="mailto:info@bhawanimachines.com" style={{ color: '#d31224', fontWeight: 600 }}>info@bhawanimachines.com</a>. You are also welcome to visit us in Pune.
          </p>

          {/* Frequently Asked Questions */}
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. Do you make automatic counting and packing machines in Pune?
              </h4>
              <p className="siddhi-faq-a">
                Yes. We build them in Pune and supply them to businesses in the city and nearby areas, with installation guidance and after-sales support.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. What can I pack on these machines?
              </h4>
              <p className="siddhi-faq-a">
                Flour, rice, grains, coffee beans, seeds, nuts, dry fruits and small components suit these machines. Non-sticky solid particles and powders work best.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. Single head or four head, which one should I pick?
              </h4>
              <p className="siddhi-faq-a">
                A single head machine fills one pouch at a time and suits smaller volumes. A four head machine has four independent filling heads and gives much higher output.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. How fast does it run?
              </h4>
              <p className="siddhi-faq-a">
                It depends on the model. The 100 series single and double head machines run at roughly 10 to 25 bags per minute, and the four head models reach up to 40 bags per minute.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. Can I see the machine working before I order?
              </h4>
              <p className="siddhi-faq-a">
                Yes. Please call us before you visit, so we can set up a demo with your product.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
