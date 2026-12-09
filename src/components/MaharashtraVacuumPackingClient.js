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
    q: '1. How does a vacuum packing machine work?',
    a: 'You place the pouch in the chamber, the air is pumped out, and a heated seal bar closes the pouch before air returns. The result is a tight, airtight pack.',
  },
  {
    q: '2. What is the difference between single and double chamber machines?',
    a: 'A single chamber machine seals one load at a time. A double chamber machine lets you load one chamber while the other seals, so output goes up.',
  },
  {
    q: '3. Which products can be vacuum packed?',
    a: 'Meat, seafood, cheese, dry fruits and nuts are common, along with electronic parts and medical devices. Share your product with our team to confirm the best fit.',
  },
  {
    q: '4. Can the sealing temperature and vacuum level be adjusted?',
    a: 'Yes. The vacuum is controlled with a time potentiometer, and the sealing temperature can be adjusted to suit different pouch thicknesses.',
  },
  {
    q: '5. How do I choose the right model?',
    a: 'Start with your product, pouch size and daily volume. Share these with Bhawani Machines, and the team will suggest a suitable chamber size and model.',
  },
];

export default function MaharashtraVacuumPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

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
            Vacuum Packing Machine Manufacturer in Maharashtra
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

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px',
                  marginTop: '12px',
                }}
              >
                <a
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Vacuum%20Packing%20Machine%20in%20Maharashtra."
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
                Bhawani Machines is a trusted vacuum packing machine manufacturer and supplier in Maharashtra, building vacuum sealer machines at our factory in Pune. We work as manufacturer, supplier and Dealer of Industrial Vacuum Sealing Machine, so one team handles your enquiry, delivery and after-sales support. Meat and seafood packers, dairy and cheese units, dry fruit sellers, and electronics and medical-supply makers use our tabletop and chamber machines.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                A vacuum pack beats an ordinary sealed pouch in three ways. The air is removed, not trapped, so oxidation and moisture slow down. The seal bar closes the bag before air returns. And the pack sits tight around the product, so it stacks and ships easily. Tell us your product and pouch size, and we will suggest a model.
              </p>
            </div>
          </div>

          <h2 className="siddhi-h3">
            Vacuum Packaging Machine Dealer, Distributor in Maharashtra
          </h2>
          <p className="siddhi-p">
            Many buyers look for a dealer or distributor because they want quick answers from someone who knows the machine. We supply and deliver from our Pune factory, so you speak to the people who build it. A seafood packer on the Konkan coast, a dairy unit near Kolhapur and an electronics unit in the Chakan MIDC belt can all send us the same three details: product, pouch size and daily volume. We reply with a short list of suitable models, not a full catalogue.
          </p>

          {/* What Is a Vacuum Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Vacuum Packing Machine?
          </h3>
          <p className="siddhi-p">
            It&#39;s a machine that pulls the air out of a pouch and then seals the pouch shut. You place the bag in a chamber, the pump empties the chamber, and a heated seal bar closes the bag before air flows back in. With less air inside, there&#39;s less oxidation and less moisture, so the product keeps far longer.
          </p>

          {/* Types of Vacuum Sealing Machine */}
          <h3 className="siddhi-h3">
            Types of Vacuum Sealing Machine
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Single Chamber Tabletop Vacuum Packing Machine (DZ-260 L, DZ-260)</h4>
            <p className="siddhi-p">
              These compact units have one seal bar, a 260 mm sealing length and a 220 V supply. Power is 300 W and 370 W, with pump rates of 6.5 and 7.5 m&#179;/h. At 21.7 kg and 27 kg, they fit on a workbench. Choose them for small batches of nuts, cheese portions, cut meat or electronic parts.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Double Chamber Vacuum Sealing Machine (DZ-500/2SB, DZ-600/2SB)</h4>
            <p className="siddhi-p">
              This type suits steady daily output: while one chamber seals, you load the other. Each has four seal bars and dual 20 x 2 m&#179;/h pumps on a 380 V supply. Chambers measure 500 x 410 mm and 655 x 525 mm. Choose it for bulk meat, seafood, sausages, dairy, nuts and industrial parts.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Outside Chamber Vacuum Sealer (VS-500TT, VS-600)</h4>
            <p className="siddhi-p">
              This one is for items too big for a standard chamber. The VS-500TT is a table type and the VS-600 stands on a full table. Both combine vacuuming, sealing and inflation in one unit.They suit oversized hardware, electronic parts, medical supplies, dry foods and fresh produce.
            </p>
          </div>

          <p className="siddhi-p">
            <strong>How to choose:</strong> Start with your longest pouch, because the seal length must cover it. Next, count packs per hour. If loading time slows you down, a double chamber machine recovers it. For moist products like fresh fish or marinated meat, send a sample pack so we can confirm the vacuum setting.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> This is a general comparison, not a company offer. Large plants sometimes use belt-type chamber machines, thermoforming lines or gas-flush systems for very high volumes, and light home use often relies on nozzle sealers. The machines above fit small and mid-size packers.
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

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>
          <h4 className="siddhi-h4">Installation steps</h4>
          <ul className="siddhi-list">
            <li>Place the machine on a level, firm surface with free space to open the lid and load pouches.</li>
            <li>Check the supply: 220 V for the DZ single chamber models and 380 V for the double chamber models.</li>
            <li>If your pump is oil-lubricated, check the oil level as the manual states before the first run.</li>
            <li>Set the vacuum time and sealing temperature, then run test packs on your own film. Check the seal and vacuum before starting production.</li>
          </ul>

          <h4 className="siddhi-h4">Maintenance tips</h4>
          <ul className="siddhi-list">
            <li>Wipe the chamber and seal bar at the end of every shift, since leftover moisture and oil weaken the seal.</li>
            <li>Inspect the sealing strip and gaskets for wear, and keep a simple log for pump service.</li>
            <li>Store pouches dry. Monsoon and Konkan humidity can affect film and seal quality.</li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off and unplug the machine before cleaning, and keep hands away from the seal bars, which stay hot.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Planning a new packing section or replacing a machine that no longer seals well? Send us your product, pouch size and daily volume, and our team will help you shortlist a model.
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
