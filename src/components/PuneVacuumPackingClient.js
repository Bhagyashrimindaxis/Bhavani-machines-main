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

const faqs = [
  {
    q: '1. Do you make vacuum packing machines in Pune?',
    a: 'Yes. We manufacture them in Pune and supply to businesses in the city and nearby areas, with installation guidance and after-sales support.',
  },
  {
    q: '2. How does a vacuum packing machine work?',
    a: 'You place the pouch in the chamber, the air is pumped out, and a heated seal bar closes the pouch before air returns. The result is a tight, airtight pack.',
  },
  {
    q: '3. Should I take a single chamber or a double chamber machine?',
    a: 'A single chamber machine seals one load at a time and suits smaller runs. A double chamber machine lets you load one chamber while the other seals, which is better when your volumes are high.',
  },
  {
    q: '4. Can the vacuum level and sealing temperature be changed?',
    a: 'Yes. The vacuum is controlled with a time potentiometer, and the sealing temperature can be adjusted to suit different pouch thicknesses.',
  },
  {
    q: '5. Can I see a machine working before I buy it?',
    a: 'Yes. Please call us before you visit, so we can arrange a demo with your type of product.',
  },
];

export default function PuneVacuumPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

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
            <p className="location-hero-title">
              Vacuum Packing Machine
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <main className="siddhi-layout-main">
        <div className="siddhi-card">
          <h1
            className="siddhi-h2"
            style={{
              textAlign: 'center',
              background: '#f8fafc',
              borderBottom: '3px solid var(--primary-color, #d31224)',
              borderRadius: '8px',
              padding: '0.9rem 1.25rem',
              marginBottom: '1.75rem',
            }}
          >
            Vacuum Packing Machine Manufacturer in Pune
          </h1>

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
              <div className="siddhi-thumbs-row" style={{ gridTemplateColumns: `repeat(${machineImages.length}, minmax(0, 1fr))` }}>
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

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px',
                  marginTop: '12px',
                }}
              >
                <a
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Vacuum%20Packing%20Machine%20in%20Pune."
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: '#25d366',
                    color: '#ffffff',
                    padding: '0.68rem 0.75rem',
                    borderRadius: '6px',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '7px',
                    textDecoration: 'none',
                  }}
                >
                  <i className="fab fa-whatsapp"></i>
                  WhatsApp Now
                </a>
                <Link
                  href="/contact"
                  style={{
                    backgroundColor: 'var(--primary-color, #d31224)',
                    color: '#ffffff',
                    padding: '0.68rem 0.75rem',
                    borderRadius: '6px',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '7px',
                    textDecoration: 'none',
                  }}
                >
                  <i className="fas fa-envelope"></i>
                  Send Enquiry
                </Link>
              </div>
            </div>


            <div>
              <p className="siddhi-p">
                Bhawani Machines is a trusted vacuum packing machine manufacturer and supplier in Pune. We build and supply vacuum packaging machines, vacuum sealers and chamber vacuum packing machines as a manufacturer, supplier, exporter. Our machines work in dairy and paneer units, meat and seafood processing, dry fruit and spice packing, bakeries, pharma stores and engineering parts packing.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                A vacuum packer removes air before the bag is sealed. That slows spoilage, keeps moisture and dust out, and gives you a flat, tidy pack that stores and ships easily. Compared with simple heat sealing, you get a longer shelf life, fewer returns and less wasted stock. Our team also stays with you after delivery for spares and service questions. Tell us your product, pouch size and daily volume, and we will suggest the right model. Call us or send an inquiry for a quote.
              </p>
            </div>
          </div>

          <h2 className="siddhi-h3">
            Vacuum Packaging Machine Dealer, Distributor in Pune
          </h2>
          <p className="siddhi-p">
            Many buyers in Pune want one source for the Vacuum sealing packaging machines and its spares, such as sealing wire, Teflon tape, gaskets and pump oil. We supply directly from our factory and dispatch to Pune, Pimpri-Chinchwad, Chakan, Bhosari, Talegaon and Ranjangaon, where food, auto and engineering units pack everything from snacks to small components. Resellers, dealers and distributors can ask us for bulk pricing and trade terms. We also quote for exporters who need machines delivered outside India.
          </p>

          {/* What Is a Vacuum Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Vacuum Packing Machine?
          </h3>
          <p className="siddhi-p">
            It is a machine that removes the air from a pouch and then seals it. You place the filled bag inside the chamber, the pump pulls out the air, and a heated seal bar closes the pouch before any air can come back in. With very little air left inside, there is less oxidation and less moisture, so the product lasts longer.
          </p>

          {/* Types of Vacuum Packing / Sealing Machine */}
          <h3 className="siddhi-h3">
            Types of Vacuum Packing / Sealing Machine
          </h3>
          <p className="siddhi-p">
            The right machine depends on your pack size, daily volume and product. Find the type below that matches your production, then ask us for the exact model, chamber size and sealing length.
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Single Chamber Tabletop Food Vacuum Packing Machine (DZ-260 L, DZ-260)</h4>
            <p className="siddhi-p">
              These compact machines have one seal bar, a 260 mm sealing length and a 220 V supply. Power is 300 W and 370 W, with pump rates of 6.5 and 7.5 m&#179;/h. At 21.7 kg and 27 kg, they sit easily on a workbench. Pick them for small batches of nuts, cheese portions, cut meat or electronic parts.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Double Chamber Vacuum Sealer Machine (DZ-500/2SB, DZ-600/2SB)</h4>
            <p className="siddhi-p">
              Built for steady daily output. While one chamber seals, you load the other, so packing never stops. Each model has four seal bars and dual 20 x 2 m&#179;/h pumps on a 380 V supply. Chambers measure 500 x 410 mm and 655 x 525 mm. Choose them for bulk meat, seafood, sausages, dairy, nuts and industrial parts.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Outside Chamber Vacuum Bag Packing Machine (VS-500TT, VS-600)</h4>
            <p className="siddhi-p">
              For items too big for a standard chamber. The VS-500TT is a table type, and the VS-600 stands on its own full table. Both combine vacuuming, sealing and inflation in one unit. They suit oversized hardware, electronic parts, medical supplies, dry foods and fresh produce.
            </p>
          </div>

          <p className="siddhi-p">
            <strong>How to choose:</strong> Start with your longest pouch, because the seal length must cover it. Next, count the packs you need per hour. If loading time slows you down, a double chamber machine recovers it. For moist products like fresh fish or marinated meat, send us a sample pack so we can confirm the vacuum setting.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> Thermoforming machines form the tray and seal it in one line, and rotary machines fill premade pouches automatically. Both suit very high volumes and cost more. Most small and medium Pune units get better value from chamber machines.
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

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>
          <h4 className="siddhi-h4">Installation steps</h4>
          <ul className="siddhi-list">
            <li>Place the machine on a flat, firm bench or floor, away from water splash and direct sunlight. Leave some space around it for airflow and easy access to the pump.</li>
            <li>Check the supply voltage against the machine plate and connect it to a properly earthed socket. Use a stabiliser if your area has frequent voltage swings.</li>
            <li>Fill the vacuum pump with the recommended oil up to the marked level.</li>
            <li>Run a test cycle with an empty bag, then adjust vacuum time and sealing time for your product and pouch thickness.</li>
          </ul>

          <h4 className="siddhi-h4">Maintenance tips</h4>
          <ul className="siddhi-list">
            <li>Wipe the chamber, lid gasket and sealing bar after every shift. Food residue weakens the seal.</li>
            <li>Check pump oil every week and change it on schedule. Monsoon humidity in Pune can cloud the oil sooner, so check it more often in those months.</li>
            <li>Replace worn sealing tape and the gasket as soon as seals look uneven or weak.</li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off and unplug the machine before cleaning or changing parts, and keep hands clear of the sealing bar during a cycle.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Ready to pack better? Share your product, pouch size and daily volume with us, and we will quote you the right vacuum packing machine for your Pune unit. You can also ask about spares, service and delivery time when you call.
          </p>
          <ul className="siddhi-list">
            <li><strong>Phone:</strong> <a href="tel:+917038300451" style={{ color: '#d31224', fontWeight: 600 }}>+91 7038300451</a></li>
            <li><strong>WhatsApp:</strong> <a href="https://wa.me/917517950451" target="_blank" rel="noopener noreferrer" style={{ color: '#d31224', fontWeight: 600 }}>+91 7517950451</a></li>
            <li><strong>Email:</strong> <a href="mailto:info@bhawanimachines.com" style={{ color: '#d31224', fontWeight: 600 }}>info@bhawanimachines.com</a></li>
            <li><strong>Address:</strong> Ambegaon Bk., Dalvinagar, Katraj-Narhe Road, Pune &#8211; 411046</li>
          </ul>
          <div style={{ marginTop: '0.5rem', marginBottom: '1.5rem' }}>
            <Link
              href="/contact"
              style={{
                backgroundColor: 'var(--primary-color, #d31224)',
                color: '#ffffff',
                padding: '0.65rem 1.4rem',
                borderRadius: '6px',
                fontWeight: 700,
                fontSize: '0.95rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                textDecoration: 'none',
              }}
            >
              Contact Us
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          {/* Frequently Asked Questions */}
          <h3
            className="siddhi-h3"
            style={{
              backgroundColor: '#f8fafc',
              borderLeft: '4px solid var(--primary-color, #d31224)',
              padding: '0.65rem 1rem',
              borderRadius: '4px',
              marginBottom: '1rem',
            }}
          >
            Frequently Asked Questions &#8211; FAQ
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.q}
                  style={{
                    border: `1px solid ${isOpen ? 'var(--primary-color, #d31224)' : '#e2e8f0'}`,
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    overflow: 'hidden',
                    transition: 'border-color 0.2s ease',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      padding: '1rem 1.25rem',
                      background: 'transparent',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontSize: '1.02rem',
                      fontWeight: 700,
                      color: '#071b2f',
                    }}
                  >
                    <span>{faq.q}</span>
                    <i
                      className="fas fa-chevron-down"
                      style={{
                        color: 'var(--primary-color, #d31224)',
                        fontSize: '0.9rem',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                    ></i>
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 1.25rem 1.1rem' }}>
                      <p className="siddhi-faq-a" style={{ margin: 0 }}>
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </main>
    </div>
  );
}
