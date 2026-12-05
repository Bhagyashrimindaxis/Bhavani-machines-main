'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const machineImages = [
  {
    id: 'lt-130',
    src: '/images/liquid-filling-lt-130.webp',
    alt: 'Digital Liquid Packing & Filling Machine LT-130 Single Head',
    name: 'LT-130 Single Head'
  },
  {
    id: 'lt-130d',
    src: '/images/liquid-filling-lt-130d.webp',
    alt: 'Digital Liquid Packing & Filling Machine LT-130D Double Head',
    name: 'LT-130D Double Head'
  },
  {
    id: 'pneumatic-liquid',
    src: '/images/pneumatic-liquid-filling-g1wy.webp',
    alt: 'Pneumatic Liquid Packing & Filling Machine G1WY',
    name: 'G1WY Pneumatic'
  },
  {
    id: 'double-head-fill',
    src: '/images/double-head-filling-machine.webp',
    alt: 'Double Head Automatic Liquid Packing Machine',
    name: 'Double Head Line'
  }
];

const faqs = [
  {
    q: '1. What does a liquid packing machine do?',
    a: 'It fills a set amount of liquid into a bottle or container automatically, so you don\u2019t have to measure and pour each one by hand.',
  },
  {
    q: '2. Which liquid machines does Bhavani Machines offer?',
    a: 'We offer the Digital Liquid Filling Machine in two models: LT-130 with a single head and LT-130D with a double head.',
  },
  {
    q: '3. What kinds of liquid can it fill?',
    a: 'Thin liquids such as water, milk, juice, sanitizer, alcohol, syrups and oils are all suitable.',
  },
  {
    q: '4. What fill volumes can I get?',
    a: 'Anywhere from 5 ml up to 3500 ml. You can set the filling speed and time on the digital panel.',
  },
  {
    q: '5. Where can I buy a liquid packing machine in Maharashtra?',
    a: 'You can get one from Bhavani Machines in Pune. Reach out to the team for pricing, availability and delivery details.',
  },
];

export default function MaharashtraLiquidPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="product-page maharashtra-liquid-packing-page">
      {/* Hero Section */}
      <section className="location-hero-section">
        <div className="container">
          {/* Breadcrumbs - Left Top Corner */}
          <nav className="location-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: '#fff', fontWeight: '600' }}>Liquid Packing Machine</span>
          </nav>

          <div className="location-hero-inner">
            <p className="location-hero-title">
              Liquid Packing Machine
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
            Liquid Packing Machine Manufacturer in Maharashtra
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
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Liquid%20Packing%20Machine%20in%20Maharashtra."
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
                Bhawani Machines is a trusted liquid packing machine manufacturer and supplier in Maharashtra, building digital and pneumatic liquid filling machines at our Pune factory. We work as manufacturer, supplier and trader, so one team handles your enquiry, delivery and support. Juice and beverage units, dairies, packaged-water plants, oil packers and sanitizer makers use our bottle filling machines to fill measured volumes without hand pouring.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                A liquid filler beats hand filling in three ways. Every bottle gets the same volume, so short fills and overflow stop. The anti-drip nozzle keeps bottle necks and tables clean. And you change the volume on the machine instead of changing your whole setup. You also speak directly to the people who build the machine. Send us your liquid and bottle size, and we will suggest a model.
              </p>
            </div>
          </div>

          <h2 className="siddhi-h3">
            Liquid Packaging Machine Dealer, Distributor in Maharashtra
          </h2>
          <p className="siddhi-p">
            Dairy units in the Kolhapur and Satara belt, beverage makers near Nashik and oil packers in soybean districts such as Latur all ask us the same thing: who can answer quickly? We supply and deliver from our Pune factory, so your questions go to the team that builds the machine. Send your liquid, bottle size and daily target, and we reply with a short list of suitable models.
          </p>

          {/* What Is a Liquid Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Liquid Packing Machine?
          </h3>
          <p className="siddhi-p">
            Put simply, it’s a machine that fills a set quantity of liquid into a bottle, can or container. You choose the volume on the panel, place the container under the nozzle, and the machine does the measuring for you.
          </p>
          <p className="siddhi-p">
            Our LT Series is built for thin, free-flowing liquids such as water, milk, juice and sanitizer. A digital panel controls the filling speed and time, and an anti-drip function stops the nozzle from leaking once the fill is done.
          </p>

          {/* Types of Liquid Packing Machine */}
          <h3 className="siddhi-h3">
            Types of Liquid Packing Machine
          </h3>
          <p className="siddhi-p">
            We offer digital fillers for thin liquids and pneumatic piston fillers for thicker products like oil and honey. They are listed from the smallest tabletop unit to the largest.
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Single Head Digital Liquid Filling Machine (LT-130)</h4>
            <p className="siddhi-p">
              The LT-130 fills 5 to 3500 ml from one nozzle, with a digital panel for filling speed and time. It runs on 30 W, has an anti-drip function, a repeat error under 0.5% and a maximum flow of 3.2 L/min. It weighs 5 kg. Choose it for juice, milk, water or sanitizer in a new unit.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Double Head Digital Liquid Filling Machine (LT-130D)</h4>
            <p className="siddhi-p">
              The LT-130D fills two containers at once, each from 5 to 3500 ml, at 3.2 L/min per head. It draws 60 W and weighs 7 kg. It suits a packaged-water or dairy unit that fills 500 ml and 1 L bottles and has outgrown a single nozzle.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Tabletop Pneumatic Liquid Filling Machine (A02)</h4>
            <p className="siddhi-p">
              The A02 is a pneumatic tabletop filler with a hopper and a pedal. The site lists it for liquid and paste products. Please ask us for its fill range and speed. It suits a cosmetic lotion maker or a honey packer who wants pedal-controlled filling on a small table.
            </p>
          </div>

          <p className="siddhi-p">
            <strong>Tomato Ketchup Packaging Machine:</strong> Our team of Liquid Packing Machine Manufacturers in Pune has specifically engineered to manage the viscosity of tomato ketchup; this device guarantees precise filling and tight sealing to maintain freshness and quality.
          </p>
          <p className="siddhi-p">
            <strong>Pepsi Pouch Packaging Machines:</strong> These machines are designed to manage carbonation, package tamper-proof, secure goods for efficient delivery, and package carbonated drinks like Pepsi into pouches using Pepsi Pouch Packing Machines.
          </p>
          <p className="siddhi-p">
            <strong>Edible Oil Pouch Packaging Machine:</strong> The purpose of the edible oil pouch packaging machine is to fill and seal pouches with edible oils to preserve the freshness and quality of the product and avoid contamination.
          </p>
          <p className="siddhi-p">
            <strong>Buttermilk Packing Machine:</strong> This machine packs buttermilk into bottles or pouches with efficiency, managing the liquid&#39;s consistency and making sure the closure is correct to preserve freshness.
          </p>
          <p className="siddhi-p">
            <strong>How to choose:</strong> Start with your bottle size and daily count. Thin liquids like water, milk and juice suit the LT series. Thicker products like oil, honey and lotion suit the piston fillers. If you also need capping or labelling, tell us so we can plan the full line.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> This is a general comparison, not a company offer. Many buyers also use pouch packing machines for milk and oil, gravity fillers for thin liquids, or rotary fill-and-cap lines for high volumes. The machines above fill bottles and containers, and they suit small and mid-size units.
          </p>

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>
          <h4 className="siddhi-h4">Installation steps</h4>
          <ul className="siddhi-list">
            <li>Place the machine on a stable table or firm floor, with the product tank within reach of the suction hose.</li>
            <li>Connect a 220 V, 50 Hz supply. For pneumatic models, connect clean, dry air at 0.4 to 0.6 MPa.</li>
            <li>Set the volume and speed, then fill a few test bottles into a measuring jar.</li>
            <li>Check the volume and look for drips before you start production.</li>
          </ul>

          <h4 className="siddhi-h4">Maintenance tips</h4>
          <ul className="siddhi-list">
            <li>Flush the nozzle, hose and valve with clean water at the end of every shift. After oil or honey, clean fully.</li>
            <li>Check seals and valves for wear, and drain moisture from the air line on pneumatic models.</li>
            <li>Keep a simple log of cleaning and service dates.</li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off the power and release air pressure before cleaning, and keep fingers away from the nozzle and piston area.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Planning a new filling line, or tired of pouring bottle by bottle? Send us your liquid, bottle size and daily output, and our team will help you shortlist a model.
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

          {/* Why Choose Liquid Packing Machines From Bhavani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Liquid Packing Machines From Bhavani Machines?
          </h3>
          <p className="siddhi-p">
            A filling machine sits at the heart of your line, so it helps to know who builds it. Here’s what buyers tend to like about us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Two models:</strong> LT-130 has one filling head and LT-130D has two, so you can start small and add capacity later.
            </li>
            <li>
              <strong>Wide fill range:</strong> Both models handle 5 ml to 3500 ml, from small sample bottles to big family packs.
            </li>
            <li>
              <strong>Accurate fills:</strong> Repeat error stays below 0.5%, so bottles come out close to the same volume each time.
            </li>
            <li>
              <strong>You deal with the maker:</strong> Questions on models, capacity or setup go straight to the people who build the machine.
            </li>
          </ul>

          {/* Applications of Liquid Packing Machines */}
          <h3 className="siddhi-h3">
            Applications of Liquid Packing Machines
          </h3>
          <p className="siddhi-p">
            Any business that sells a thin liquid in bottles or cans can put one of these machines to work. Here are the usual cases:
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Juices and drinks:</h4>
            <p className="siddhi-p">
              Fruit juices and ready-to-drink beverages can be filled in set volumes. The anti-drip nozzle keeps bottle necks clean, which saves wiping before capping.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Milk and dairy:</h4>
            <p className="siddhi-p">
              Dairies and small milk units can fill bottles and cans quickly. Steady volumes mean fewer short-fill complaints and less milk lost to spills.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Purified water:</h4>
            <p className="siddhi-p">
              Packaged water units can fill different bottle sizes on one machine. You change the volume on the panel instead of changing the whole setup.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Sanitizer and alcohol:</h4>
            <p className="siddhi-p">
              Sanitizer makers can fill small and large bottles without splashing. That keeps the work area cleaner and wastes less of an expensive product.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Syrups and oils:</h4>
            <p className="siddhi-p">
              Light syrups and oils can be filled in measured quantities. Controlled filling cuts drips and keeps the bottle clean for labelling.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">New brands and startups:</h4>
            <p className="siddhi-p">
              If you’re launching your first liquid product, a compact machine lets you fill properly from day one. You get even bottles without a big factory setup.
            </p>
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              It’s a useful machine across many trades, and it pays off most where volumes are growing.
            </p>
          </div>

          {/* Salient Features of Liquid Packing Machines */}
          <h3 className="siddhi-h3">
            Salient Features of Liquid Packing Machines
          </h3>
          <p className="siddhi-p">
            Here’s what the LT Series offers on the shop floor:
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Digital control panel:</h4>
            <p className="siddhi-p">
              You set filling speed and filling time on the panel. That makes it easy to adjust for a new product or bottle size in a minute or two.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Two control modes:</h4>
            <p className="siddhi-p">
              Run it with the pedal switch when you want hands-on control, or switch to automatic mode for steady filling. You pick whichever suits the job.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Anti-drip design:</h4>
            <p className="siddhi-p">
              The machine stops the liquid cleanly at the end of each fill. Bottles stay neat and less product goes to waste.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Single or double head:</h4>
            <p className="siddhi-p">
              The LT-130 fills one container at a time, while the LT-130D fills two together. The double head gives you roughly twice the output.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Compact and light:</h4>
            <p className="siddhi-p">
              The single head weighs about 5 kg and the double head about 7 kg. They fit on a small table, run on a 220V, 50Hz supply and draw only 30 W or 60 W.
            </p>
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              All of this adds up to a machine that’s simple to run and doesn’t need constant attention.
            </p>
          </div>

          {/* Benefits of Liquid Packing Machines */}
          <h3 className="siddhi-h3">
            Benefits of Liquid Packing Machines
          </h3>
          <p className="siddhi-p">
            Here’s what changes once you move from hand filling to a machine:
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Same volume every time:</h4>
            <p className="siddhi-p">
              Customers get what’s printed on the label. You also stop overfilling bottles, which adds up quickly over a month.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">A cleaner work area:</h4>
            <p className="siddhi-p">
              Controlled filling and the anti-drip nozzle mean fewer spills on the table and floor. Your team spends less time cleaning.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">More bottles per shift:</h4>
            <p className="siddhi-p">
              The machine keeps a steady pace without getting tired. Your team can take on bigger orders without hiring more people.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">A better-looking product:</h4>
            <p className="siddhi-p">
              Even fill levels and clean bottle necks look more professional on a shop shelf. Buyers and distributors notice the difference straight away.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Lower cost over time:</h4>
            <p className="siddhi-p">
              You waste less liquid and spend less on labour. Those savings build up month after month and help the machine pay for itself.
            </p>
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              For most buyers the biggest change is simple: filling stops being the slowest part of the business.
            </p>
          </div>

          {/* Liquid Packing Machine Supplier in Maharashtra */}
          <h3 className="siddhi-h3">
            Liquid Packing Machine Supplier in Maharashtra
          </h3>
          <p className="siddhi-p">
            Bhavani Machines supplies liquid filling machines to businesses across Maharashtra, from juice and dairy units to water, sanitizer and oil producers. We help you pick the right model, support you through installation and operator training, and stay available for service once the machine is running.
          </p>
          <p className="siddhi-p">
            If you’re planning to move from manual to machine filling, tell us what you fill, the bottle sizes you use and your daily output. We’ll suggest a model that fits and arrange delivery to your plant.
          </p>

          {/* Liquid Packing Machine Trader in Maharashtra */}
          <h3 className="siddhi-h3">
            Liquid Packing Machine Trader in Maharashtra
          </h3>
          <p className="siddhi-p">
            Filling is only one step in a bottling line. After the liquid goes in, you’ll likely need a capper, a sealer, a labeller, a conveyor or a date coder. As a trader, Bhavani Machines helps you source all of that in one place, from cap sealers and induction sealers to bottle labelling machines and coding printers.
          </p>
          <p className="siddhi-p">
            Resellers, packaging consultants and people setting up a new plant are welcome to ask. From our base in Pune, we can put together a complete set of machines to suit your space and budget.
          </p>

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
