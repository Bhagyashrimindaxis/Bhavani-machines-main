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

const faqs = [
  {
    q: '1. What is an automatic counting and packing machine?',
    a: "It's a machine that dispenses a set quantity of product into a pouch and seals it automatically. That replaces manual portioning, so packs are faster and more consistent.",
  },
  {
    q: '2. What kinds of products can it pack?',
    a: 'Products such as flour, rice, grains, coffee beans, seeds, nuts, dry fruits and small components suit these machines. Non-sticky solid particles and powders work best.',
  },
  {
    q: '3. What is the difference between single and four head machines?',
    a: 'A single head machine fills one pouch at a time, while a four head machine has four independent filling heads and delivers much higher output.',
  },
  {
    q: '4. How fast does it run?',
    a: 'Speed depends on the model. The 100 series single and double head machines run at roughly 10 to 25 bags per minute, and the four head models reach up to 40 bags per minute.',
  },
  {
    q: '5. Can the machine be customized for my product?',
    a: 'Yes. If your product, pack size or counting requirement is specific, contact Bhawani Machines, and the team will discuss a setup that fits.',
  },
];

export default function MaharashtraCountingPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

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
            <p className="location-hero-title">
              Automatic Counting and Packing Machine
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
            Automatic Counting and Packing Machine Manufacturer in Maharashtra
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
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Automatic%20Counting%20and%20Packing%20Machine%20in%20Maharashtra."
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
                Bhawani Machines is a trusted Automatic counting machine and Automatic packing machine manufacturer and supplier in Maharashtra, building automatic pouch packing machines at our Pune factory. We work as manufacturer, supplier and trader, so one team takes your enquiry through to delivery and after-sales support. Our machines fill and seal dry particles, powders and small components for dry fruit sellers, rice and pulse packers, flour units and hardware distributors.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                An automatic pouch filling machine beats hand packing in three ways. Every pouch gets the same quantity, so customers stop finding short or heavy packs. You need fewer people on the line. And you can start with one head and add capacity later. You also speak directly to the people who build the machine. Send us your product and pouch size, and we will suggest a model.
              </p>
            </div>
          </div>

          <h2 className="siddhi-h3">
            Automatic Counting and Packing Machine Dealer, Distributor in Maharashtra
          </h2>
          <p className="siddhi-p">
            Buyers in Maharashtra often want a dealer or distributor who replies quickly. We supply and deliver from our Pune factory, so your questions go to the team that builds the machine. A fastener unit in the Bhosari MIDC area, a pulse packer in Jalgaon and a rice packer in Gondia can all send us the same details: product, pouch size and target output. We reply with a short list of suitable models, not a long catalogue.
          </p>

          {/* What Is an Automatic Counting and Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is an Automatic Counting and Packing Machine?
          </h3>
          <p className="siddhi-p">
            It&#39;s a machine that measures out the right quantity of a product, drops it into a pouch and seals the pouch, all without anyone portioning items by hand. Some products are sold by weight and others by number. For both, the machine doses, fills and seals in one automatic cycle, so every pack matches what the label promises.
          </p>

          {/* Types of Counting and Packing Machine */}
          <h3 className="siddhi-h3">
            Types of Counting and Packing Machine
          </h3>
          <p className="siddhi-p">
            These machines fill by the quantity you set and seal the pouch in one cycle. We list them from the single head AGS-100 up to the four head AGF-1000.
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Single Head Pouch Packing Machine (AGS-100)</h4>
            <p className="siddhi-p">
              The AGS-100 fills 1 to 100 g on film up to 240 mm wide, with center or side sealing. You can pick an electric drive (1 kW) or pneumatic (500 W), and a straight or pulling frame. Speed is about 10 to 18 bags a minute. It suits a new brand launching small packs of seeds, coffee beans or washers.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Double Head Pouch Sealing Machine (AGD-100)</h4>
            <p className="siddhi-p">
              The AGD-100 (also listed as AGS-100D) fills two portions of 1 to 100 g at once, at about 12 to 25 bags a minute. It comes in electric and pneumatic versions and weighs 75 to 81 kg. Choose it when one head is too slow but your pack size has not changed, for example a dry fruit seller with a growing retail order book.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Four Head Pouch Packaging Machines (AGF-100)</h4>
            <p className="siddhi-p">
              Four independent heads fill 1 to 100 g each at 25 to 40 bags a minute. The AGF-100 is pneumatic, runs on 1 kW at 220 V and uses center sealing on film up to 240 mm. It fits a packer of flour, spices or small parts whose daily volume has outgrown the double head.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Four Head Pouch Packing Machines (AGF-1000)</h4>
            <p className="siddhi-p">
              The AGF-1000 fills 100 to 1000 g per head at 25 to 35 bags a minute. Film width goes up to 420 mm and sealing length up to 390 mm. It weighs 185 kg and runs on pneumatic power. Pick it for 500 g and 1 kg bags of rice, pulses or grains.
            </p>
          </div>

          <p className="siddhi-p">
            <strong>Larger packs:</strong> For 5 g up to 5 kg, see our 500, 1000 and 5000 series pouch machines.
          </p>
          <p className="siddhi-p">
            <strong>How to choose:</strong> Start with your pack size in grams, then your daily bag target. If the product is sticky, oily or irregular, send a sample first so we can confirm that its dosing suits it. If you sell by piece count, tell us the item and how exact the count must be.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> This is a general comparison, not a company offer. Some factories use optical or vibratory counters for tablets and small parts, and vertical form-fill-seal lines with multihead weighers for very high speeds. The machines above suit small and mid-size packers.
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

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>
          <h4 className="siddhi-h4">Installation steps</h4>
          <ul className="siddhi-list">
            <li>Place the machine on a level, firm floor with space around it for film loading and cleaning.</li>
            <li>Connect a 220 V, 50 Hz supply. For pneumatic models, connect clean, dry air at 0.4 to 0.6 MPa.</li>
            <li>Fit the bag former that matches your pouch width, then set pack length and quantity on the controls.</li>
            <li>Run test packs and check content, seal strength and cut position before production starts.</li>
          </ul>

          <h4 className="siddhi-h4">Maintenance tips</h4>
          <ul className="siddhi-list">
            <li>Clean the hopper, dosing area and sealing jaws at the end of every shift, especially after flour or powder.</li>
            <li>Wipe the sensors and check the air supply and belts on a fixed schedule.</li>
            <li>Keep film in a dry place, since humid monsoon weeks can weaken seals.</li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off the power and release air pressure before cleaning, and keep hands clear of the sealing jaws.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Starting a new packing line, or tired of counting pouches by hand? Send us your product, pouch size and daily output, and our team will help you shortlist a model.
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
