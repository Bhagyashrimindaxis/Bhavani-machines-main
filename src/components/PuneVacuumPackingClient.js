'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const machineImages = [
  {
    id: 'dz-260-l',
    src: '/images/vacuum-packaging-dz-260-l.webp',
    alt: 'Tabletop Single Chamber Vacuum Packing Machine DZ-260 L',
    name: 'DZ-260 L'
  },
  {
    id: 'dz-500-2e',
    src: '/images/vacuum-packaging-dz-500-2e.webp',
    alt: 'Floor Standing Single Chamber Vacuum Packing Machine DZ-500',
    name: 'DZ-500'
  },
  {
    id: 'dz-double',
    src: '/images/vacuum-packaging-double-chamber.webp',
    alt: 'Double Chamber Heavy-Duty Industrial Vacuum Packing Machine',
    name: 'Double Chamber'
  },
  {
    id: 'vs-600',
    src: '/images/vacuum-packaging-vs-600-full-table.webp',
    alt: 'Large Table Type Vacuum Packing Machine DZ-600',
    name: 'DZ-600'
  }
];

export default function PuneVacuumPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

  return (
    <div className="product-page pune-vacuum-packing-page">
      {/* Hero Section */}
      <section className="location-hero-section">
        <div className="container">
          {/* Breadcrumbs - Left Top Corner */}
          <nav className="location-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: '#fff', fontWeight: '600' }}>Vacuum Packing Machine</span>
          </nav>

          <div className="location-hero-inner">
            {/* Centered H1 */}
            <h1 className="location-hero-title">
              Vacuum Packing Machine Manufacturer in <span className="location-highlight">Pune</span>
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
                Vacuum Packing Machine in Pune
              </h2>
              <p className="siddhi-p">
                Most of us have opened a packet of dry fruits or masala that has been lying around for a while and found it soft, stale or smelling a little off. Usually it is not the product’s fault. It is the air sealed inside the pack. Air brings moisture, spoils natural oils and gives mould and insects a chance to settle in. Take the air out, and the same product stays fresh for much longer.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhawani Machines manufacturers, supplies and trades vacuum packing machines from our workshop in Pune. This page is a simple guide to how these machines work, who uses them and what to think about before you choose one.
              </p>
            </div>
          </div>

          {/* What Is a Vacuum Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Vacuum Packing Machine?
          </h3>
          <p className="siddhi-p">
            It is a machine that removes the air from a pouch and then seals it. You place the filled bag inside the chamber, the pump pulls out the air, and a heated seal bar closes the pouch before any air can come back in. With very little air left inside, there is less oxidation and less moisture, so the product lasts longer.
          </p>

          {/* Why Choose Vacuum Packing Machine From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Vacuum Packing Machine From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            Many vacuum sealers look similar from the outside. What really matters is the pump, the chamber and the seal bars. Here is what Pune buyers like about working with us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Right Here in Pune:</strong> You can visit our workshop, see a machine working and talk to the people who build and service it. Questions get answered on the spot, not through a chain of people.
            </li>
            <li>
              <strong>Start Small, Grow Later:</strong> Tabletop single chamber machines and larger double chamber models are both available, so you can begin with what you need today and move up when your volumes grow.
            </li>
            <li>
              <strong>Clear, Simple Specifications:</strong> Chamber size, seal length and pump capacity are explained openly, and we help you work out what your product really needs.
            </li>
            <li>
              <strong>Suited to What You Pack:</strong> Meat, nuts, cheese or small parts? Tell us your product and we will point you to a model that fits it.
            </li>
            <li>
              <strong>Support That Stays With You:</strong> Installation guidance and after-sales help come from our own team, and being in the same city makes follow-up easier.
            </li>
          </ul>

          {/* Applications of Vacuum Packing Machines */}
          <h3 className="siddhi-h3">
            Applications of Vacuum Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Meat and Poultry Units:</h4>
            <p className="siddhi-p">
              Meat goes off quickly once air gets to it. A vacuum pack keeps it protected through storage, transport and display, so it reaches the buyer fresher.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Seafood Processors:</h4>
            <p className="siddhi-p">
              Seafood is delicate and doesn’t forgive delays. Airtight packing protects its quality in the gap between processing and the customer’s kitchen.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Dairy and Cheese Makers:</h4>
            <p className="siddhi-p">
              Cheese hates air and dampness. Sealed vacuum packs keep both out, and the product stays fresher on the shelf and in the fridge.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Dry Fruit and Nut Packers:</h4>
            <p className="siddhi-p">
              Nuts lose their crunch and flavour when left exposed. Vacuum sealing holds the texture, which customers notice the moment they open the pack.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Electronic Parts and Components:</h4>
            <p className="siddhi-p">
              Small electronic parts don’t cope well with damp air. A sealed pack keeps them dry while they sit in storage or travel to the customer.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Medical Devices and Supplies:</h4>
            <p className="siddhi-p">
              Devices need to stay clean until the moment they’re used. Vacuum sealing gives them a tight, protected pack for that wait.
            </p>
          </div>

          <p className="siddhi-p" style={{ marginTop: '0.5rem', marginBottom: '1.5rem', fontStyle: 'italic', color: '#64748b' }}>
            Food, components or devices, the idea is the same: keep air and moisture away from what matters.
          </p>

          {/* Salient Features of Vacuum Packing Machines */}
          <h3 className="siddhi-h3">
            Salient Features of Vacuum Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Single and Double Chamber Models:</h4>
            <p className="siddhi-p">
              The DZ series single chamber machines suit smaller runs, and double chamber models are built for higher output when volumes grow.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Adjustable Vacuum Level:</h4>
            <p className="siddhi-p">
              You set the vacuum inside the chamber with a time potentiometer switch, so you can tune it to the product you’re packing.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Variable Sealing Temperature:</h4>
            <p className="siddhi-p">
              Thin and thick pouches need different heat. The sealing temperature is adjusted by changing the transformer heating voltage.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Airtight Seal Bar:</h4>
            <p className="siddhi-p">
              A strong seal bar shuts the pouch tightly right after the vacuum cycle ends, so air has no chance to creep back in.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Dual Seal Bars:</h4>
            <p className="siddhi-p">
              Larger models use two seal bars, while the double chamber DZ-500 and DZ-600 series carry four, giving wide and secure seals.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Strong Pump Capacity:</h4>
            <p className="siddhi-p">
              Pump ratings run from 6.5 m³/h on compact models to 20 x 2 m³/h on the double chamber machines, so bigger loads empty of air faster.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Tabletop to Floor Standing:</h4>
            <p className="siddhi-p">
              Compact tabletop models like the DZ-260 L fit a small workshop, and the larger machines are made for a full production floor.
            </p>
          </div>

          {/* Benefits of Choosing the Right Vacuum Packing Machine */}
          <h3 className="siddhi-h3">
            Benefits of Choosing the Right Vacuum Packing Machine
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Longer Shelf Life:</h4>
            <p className="siddhi-p">
              Take the air out and spoilage slows right down. Products stay fresh for longer, which makes stock and dispatch easier to plan.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Moisture and Pest Protection:</h4>
            <p className="siddhi-p">
              A tight vacuum pack keeps out the damp, the mould and the worms or insects that ruin goods while they wait in storage.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Less Waste:</h4>
            <p className="siddhi-p">
              Fewer packs spoil, so less product gets thrown away. For meat, seafood and dairy, that difference shows up in your margins.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Neater, Compact Packs:</h4>
            <p className="siddhi-p">
              A vacuum pack sits snug around the product. It takes up less room in storage and is simpler to ship and display.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">More Output With Double Chamber:</h4>
            <p className="siddhi-p">
              One chamber seals while you load the other. Work never stops, and waiting time drops sharply across the day.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Safer for Sensitive Items:</h4>
            <p className="siddhi-p">
              Parts and devices that dislike damp air stay dry and protected inside a vacuum pack until the day they’re opened.
            </p>
          </div>

          {/* Vacuum Packing Machine Supplier in Pune */}
          <h3 className="siddhi-h3">
            Vacuum Packing Machine Supplier in Pune
          </h3>
          <p className="siddhi-p">
            If you run a meat shop, a dry fruit business, a food unit or a small workshop in Pune, we can supply a vacuum packing machine from our own base here. Starting a new packing section, or tired of a machine that no longer seals properly? Tell us what you pack and the size of your pouches, and we will help you shortlist the right model. Please check delivery and installation timelines with our team when you enquire.
          </p>

          {/* Vacuum Packing Machine Trader in Pune */}
          <h3 className="siddhi-h3">
            Vacuum Packing Machine Trader in Pune
          </h3>
          <p className="siddhi-p">
            We are a trader as well as a manufacturer, so along with vacuum packing machines we can supply other packaging equipment too. That way you can source more of your packing line from one place. Meat and seafood sellers, dry fruit packers, small manufacturers and distributors in Pune are all welcome to get in touch. Share your product, pouch size and daily quantity, and our team will walk you through the options. Call <a href="tel:+917038300451" style={{ color: '#d31224', fontWeight: 600 }}>+91 7038300451</a> or write to <a href="mailto:info@bhawanimachines.com" style={{ color: '#d31224', fontWeight: 600 }}>info@bhawanimachines.com</a>. You are also welcome to visit us in Pune.
          </p>

          {/* Frequently Asked Questions */}
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. Do you make vacuum packing machines in Pune?
              </h4>
              <p className="siddhi-faq-a">
                Yes. We manufacture them in Pune and supply to businesses in the city and nearby areas, with installation guidance and after-sales support.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. How does a vacuum packing machine work?
              </h4>
              <p className="siddhi-faq-a">
                You place the pouch in the chamber, the air is pumped out, and a heated seal bar closes the pouch before air returns. The result is a tight, airtight pack.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. Should I take a single chamber or a double chamber machine?
              </h4>
              <p className="siddhi-faq-a">
                A single chamber machine seals one load at a time and suits smaller runs. A double chamber machine lets you load one chamber while the other seals, which is better when your volumes are high.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. Can the vacuum level and sealing temperature be changed?
              </h4>
              <p className="siddhi-faq-a">
                Yes. The vacuum is controlled with a time potentiometer, and the sealing temperature can be adjusted to suit different pouch thicknesses.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. Can I see a machine working before I buy it?
              </h4>
              <p className="siddhi-faq-a">
                Yes. Please call us before you visit, so we can arrange a demo with your type of product.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
