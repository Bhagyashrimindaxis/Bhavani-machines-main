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

export default function MaharashtraVacuumPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

  return (
    <div className="product-page maharashtra-vacuum-packing-page">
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
              Vacuum Packing Machine Manufacturer in <span className="location-highlight">Maharashtra</span>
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
                Vacuum Packing Machine
              </h2>
              <p className="siddhi-p">
                Open a bag of nuts that&#39;s been sitting too long and you&#39;ll know straight away: soft, stale, a bit off. Air did that. It carries moisture, it spoils oils, and it lets mold and insects settle in. A product can leave your factory spotless and still reach the customer tired, only because air was sealed in with it.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhawani Machines manufactures, supplies and trades vacuum packing machines in Maharashtra, from our workshop in Pune. Here&#39;s a plain guide to how these machines work, who uses them and what to check before you pick one.
              </p>
            </div>
          </div>

          {/* What Is a Vacuum Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Vacuum Packing Machine?
          </h3>
          <p className="siddhi-p">
            It&#39;s a machine that pulls the air out of a pouch and then seals the pouch shut. You place the bag in a chamber, the pump empties the chamber, and a heated seal bar closes the bag before air flows back in. With less air inside, there&#39;s less oxidation and less moisture, so the product keeps far longer.
          </p>

          {/* Why Choose Vacuum Packing Machine From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Vacuum Packing Machine From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            On the outside, most vacuum sealers look alike. The pump, the chamber and the seal bars are what really decide how well one works. Here&#39;s what buyers in Maharashtra tell us they like:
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
              Seafood is delicate and doesn&#39;t forgive delays. Airtight packing protects its quality in the gap between processing and the customer&#39;s kitchen.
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
              Small electronic parts don&#39;t cope well with damp air. A sealed pack keeps them dry while they sit in storage or travel to the customer.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Medical Devices and Supplies:</h4>
            <p className="siddhi-p">
              Devices need to stay clean until the moment they&#39;re used. Vacuum sealing gives them a tight, protected pack for that wait.
            </p>
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              Food, components or devices, the idea is the same: keep air and moisture away from what matters.
            </p>
          </div>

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
              You set the vacuum inside the chamber with a time potentiometer switch, so you can tune it to the product you&#39;re packing.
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
              Parts and devices that dislike damp air stay dry and protected inside a vacuum pack until the day they&#39;re opened.
            </p>
          </div>

          {/* Vacuum Packing Machine Supplier in Maharashtra */}
          <h3 className="siddhi-h3">
            Vacuum Packing Machine Supplier in Maharashtra
          </h3>
          <p className="siddhi-p">
            Bhawani Machines supplies vacuum packing machines to food processors, packers and industrial units across Maharashtra, from the Pune region to other cities and towns in the state.
          </p>
          <p className="siddhi-p">
            Setting up a new packing section, or replacing a machine that doesn&#39;t seal properly any more? Tell us your product and pack size, and we&#39;ll help you shortlist a model. Please confirm delivery and installation timelines with our team when you enquire.
          </p>

          {/* Vacuum Packing Machine Trader in Maharashtra */}
          <h3 className="siddhi-h3">
            Vacuum Packing Machine Trader in Maharashtra
          </h3>
          <p className="siddhi-p">
            We&#39;re traders as well as manufacturers, so we can supply vacuum packing machines along with other packaging equipment. That lets you source more of your line from one place.
          </p>
          <p className="siddhi-p">
            Meat and seafood businesses, dry fruit packers, small manufacturers and distributors across Maharashtra are welcome to get in touch. One conversation about the whole line saves time and avoids mismatched equipment.
          </p>
          <p className="siddhi-p">
            To enquire, contact Bhawani Machines with your product, pouch size and daily volume, and our team will walk you through the options.
          </p>

          {/* Frequently Asked Questions */}
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. How does a vacuum packing machine work?
              </h4>
              <p className="siddhi-faq-a">
                You place the pouch in the chamber, the air is pumped out, and a heated seal bar closes the pouch before air returns. The result is a tight, airtight pack.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. What is the difference between single and double chamber machines?
              </h4>
              <p className="siddhi-faq-a">
                A single chamber machine seals one load at a time. A double chamber machine lets you load one chamber while the other seals, so output goes up.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. Which products can be vacuum packed?
              </h4>
              <p className="siddhi-faq-a">
                Meat, seafood, cheese, dry fruits and nuts are common, along with electronic parts and medical devices. Share your product with our team to confirm the best fit.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. Can the sealing temperature and vacuum level be adjusted?
              </h4>
              <p className="siddhi-faq-a">
                Yes. The vacuum is controlled with a time potentiometer, and the sealing temperature can be adjusted to suit different pouch thicknesses.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. How do I choose the right model?
              </h4>
              <p className="siddhi-faq-a">
                Start with your product, pouch size and daily volume. Share these with Bhawani Machines, and the team will suggest a suitable chamber size and model.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
