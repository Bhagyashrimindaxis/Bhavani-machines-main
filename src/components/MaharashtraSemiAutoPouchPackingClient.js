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

const faqs = [
  {
    q: "1. What's the difference between semi-automatic and automatic pouch packing?",
    a: 'In a semi-automatic set-up, an operator positions the pouch and the machine doses it. In an automatic machine, forming, filling and sealing happen in one cycle.',
  },
  {
    q: '2. How accurate is the filling?',
    a: 'The GF Series is rated at plus or minus 1 per cent. Accuracy also depends on the product, so share yours with our team for guidance.',
  },
  {
    q: '3. Can one machine fill both powders and granules?',
    a: 'Yes, it suits non-sticky solid particles and powders such as flour, rice, coffee, seeds and dry fruits. Sticky products need a different machine.',
  },
  {
    q: '4. How do I choose between the 100 g and 500 g models?',
    a: "Pick by pack size. The GF-100 fills 1 to 100 g, and the GF-500 fills 5 to 500 g. Tell us your pouch sizes and we'll recommend one.",
  },
  {
    q: '5. Do I need a separate sealer?',
    a: 'Yes, the filled pouch is closed on a sealer. We offer continuous band sealers that suit foil, plastic and multi-layer pouches.',
  },
];

export default function MaharashtraSemiAutoPouchPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="product-page maharashtra-semi-auto-pouch-page">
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
            <p className="location-hero-title">
              Semi Automatic Pouch Packing Machine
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
            Semi Automatic Pouch Packing Machine Manufacturer in Maharashtra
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

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px',
                  marginTop: '12px',
                }}
              >
                <a
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Semi%20Automatic%20Pouch%20Packing%20Machine%20in%20Maharashtra."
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
                Bhawani Machines is a trusted semi automatic pouch packing machine manufacturer and supplier in Maharashtra, with our factory in Pune. We build GF Series table top particle filling machines and floor-standing models, along with continuous band sealers. A small unit can set up a complete pouch filling and sealing machine station from one maker. As manufacturer, supplier and trader, we work with spice packers, grain traders, dry fruit sellers and small workshops.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                A semi automatic pouch filling machine costs far less than a full form fill seal line. It suits moderate volumes, handles frequent product changes with little set-up time and still doses within &#177;1 per cent. If you are looking for a pouch packing machine in Pune or elsewhere in the state, our team deals with you directly, from model selection to after-sales support. Tell us your product and pouch size, and we will suggest the right filler and sealer.
              </p>
            </div>
          </div>

          <h2 className="siddhi-h3">
            Semi Automatic Pouch Packaging Machine Dealer, Distributor in Maharashtra
          </h2>
          <p className="siddhi-p">
            Packers across Maharashtra often look for a dealer or distributor close to them. We supply and deliver from our factory in Pune, so there is no middleman between you and the people who build the machine. Spice and jaggery units in Kolhapur and Satara, turmeric and raisin traders in Sangli, and pulse packers in Jalgaon and Nagpur are the kind of businesses that often begin with a bench-top filler and a sealer. Send us your product details, and we will quote the matching pair.
          </p>

          {/* What Is a Semi Automatic Pouch Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Semi Automatic Pouch Packing Machine?
          </h3>
          <p className="siddhi-p">
            A semi-automatic pouch packing machine splits the job between operator and machine. The operator positions the pouch at the filling point, and the machine doses the product accurately. The filled pouch then goes to a sealer, such as a band sealer, to be closed.
          </p>
          <p className="siddhi-p">
            Our GF Series is a digital-control particle filling machine for non-sticky solid particles and powders. It comes in single head and double head versions, and uses a microcomputer control system to keep dosing consistent from the first pouch to the last.
          </p>

          {/* Types of Semi Automatic Pouch Packing Machine */}
          <h3 className="siddhi-h3">
            Types of Semi Automatic Pouch Packing Machine
          </h3>
          <p className="siddhi-p">
            A semi automatic set-up has two parts: a filler that doses the product and a sealer that closes the pouch. We make both, so they are listed below with fillers first and sealers last.
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Table Top Particle Filler (GF-100 Series)</h4>
            <p className="siddhi-p">
              The smallest filler in our line. The GF-100 fills 1 to 100 g at 10 to 15 bags a minute, and the double-head GF-100D fills two pouches at once at 20 to 30 bags a minute. It weighs only 10 kg on the single head. Choose it for sachet-size spices, tea portions, seeds and small components on a crowded bench.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Table Top Particle Filler (GF-500 Series)</h4>
            <p className="siddhi-p">
              Pick this when your packs grow to 250 g or 500 g. The GF-500 fills 5 to 500 g at 5 to 15 bags a minute. The GF-500D doubles the heads and reaches 10 to 30 bags a minute. It handles flour, rice, coffee beans and dry fruits, and it still fits on a table.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Floor Standing Particle Filler (GF-1000 Series)</h4>
            <p className="siddhi-p">
              The GF-1000 fills 10 to 1000 g at 10 to 20 bags a minute, with a digital display controller for set weight, filled quantity and speed. The GF-1000D runs two heads at 20 to 30 bags a minute. Choose it for 1 kg packs of grains, tea leaves or nuts.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Floor Standing Particle Filler (GF-5000 Series)</h4>
            <p className="siddhi-p">
              Built for heavier packs, the GF-5000 fills 50 to 5000 g at 5 to 15 bags a minute and weighs about 45 kg. It suits wholesale bags of seeds, whole grains and nuts, and even hardware parts. A mill or trader packing 2 kg and 5 kg bags will find it practical.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Particle Filler for Chips and Bulky Items (GF-C1000 Series)</h4>
            <p className="siddhi-p">
              Light, bulky products need more hopper space. The GF-C1000 has a larger 35 x 55 x 39 cm hopper and a 300 W drive, and it is listed for chips and similar products. It fills 50 to 5000 g at 5 to 15 bags a minute. Choose it for fried snacks and other awkward, airy products.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Continuous Band Sealer (FR-900 Series)</h4>
            <p className="siddhi-p">
              This sealer closes filled pouches on a moving belt at up to 12 m a minute, with temperature control from 0 to 300 &#176;C. It comes in horizontal and vertical versions, with a mild steel or stainless steel body, and carries up to 5 kg on the conveyor. Choose stainless steel for food lines that need frequent wash-downs.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Continuous Band Sealer (FR-1100 Series)</h4>
            <p className="siddhi-p">
              The heavy-duty sealer for big bags. The FR-1100 takes bags 80 to 600 mm tall and a load of 25 kg. It has a digital temperature controller, a rotary handle for height adjustment and double cooling fans. Choose it for bulk powders, agricultural products and chemicals packed in heavy pouches.
            </p>
          </div>

          <p className="siddhi-p">
            <strong>How to choose:</strong> Start with your pack weight. Packs under 100 g suit the GF-100, packs up to 500 g suit the GF-500, and 1 kg and above suit the floor-standing models. Then match the sealer to the bag. Light retail pouches suit the FR-900, and tall, heavy bags suit the FR-1100.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> This is a general comparison, not a company offer. Many small packers start with a manual weigh-and-fill method and a foot-operated impulse sealer, which closes one pouch at a time. It costs less, but output depends heavily on the operator. A semi automatic filler adds steady dosing and a continuous sealer adds steady sealing speed.
          </p>

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>
          <h4 className="siddhi-h4">Installation steps</h4>
          <ul className="siddhi-list">
            <li>Place the filler on a firm, level surface. For floor-standing models, check that the machine does not rock.</li>
            <li>Position the band sealer so filled pouches can move from the filler to the sealer belt without long carrying.</li>
            <li>Connect both machines to a 220V, 50 Hz supply and set the filling speed to slow, medium or fast.</li>
            <li>Run test pouches, check the weight and seal quality, and fine-tune the settings before you start production.</li>
          </ul>

          <h4 className="siddhi-h4">Maintenance tips</h4>
          <ul className="siddhi-list">
            <li>Empty the hopper and wipe it clean when you change products, so flavours and powders do not mix.</li>
            <li>Keep the infrared sensor and the sealing band clean, and check the belt for wear.</li>
            <li>During humid monsoon weeks, watch seal quality and keep your film and product dry.</li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off the power before cleaning, and keep hands and loose clothing away from the heated sealing band.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Ready to replace hand packing with a steady, accurate set-up? Tell us your product, pouch size and daily output, and we will recommend the right filler and sealer.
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
              Get a Quote
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          {/* Why Choose Semi Automatic Pouch Packing Machines From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Semi Automatic Pouch Packing Machines From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            Choosing the right level of automation saves money twice: once when you buy and again when you run. Here&#39;s why Maharashtra packers come to us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Built in Pune:</strong> We manufacture the machines at our base in Pune, so you can talk directly to the people who build them about your product, your pouch and your output.
            </li>
            <li>
              <strong>Two Filling Ranges:</strong> The GF-100 fills 1 to 100 g and the GF-500 fills 5 to 500 g, so small sachets and larger packs can both be handled with the right model.
            </li>
            <li>
              <strong>Single or Double Head:</strong> Double head versions fill two pouches at a time, which roughly doubles the working speed without changing how the operator works.
            </li>
            <li>
              <strong>A Complete Packing Set-Up:</strong> Filling machines and continuous band sealers come from the same maker, so the filling and sealing steps are planned together from the start.
            </li>
            <li>
              <strong>Support After Delivery:</strong> A dedicated team handles installation guidance, training and after-sales support, so the machine keeps working long after it leaves our workshop.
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
              Precision is rated at plus or minus 1 per cent, and an infrared sensor helps prevent leakage, so each pouch holds close to the weight you set.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Smooth, Non-Blocking Flow:</h4>
            <p className="siddhi-p">
              A strong vibration design keeps product moving, so filling stays fast and smooth and the hopper doesn&#39;t clog during a long run.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Compact Table-Top Build:</h4>
            <p className="siddhi-p">
              The single head GF-100 weighs about 10 kg and runs on 220V, so it fits easily on a work bench in a small unit without special installation.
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
            <h4 className="siddhi-h4">Lower Investment:</h4>
            <p className="siddhi-p">
              Semi-automatic machines cost far less than a full form-fill-seal line, which makes them a practical first step for new and growing packing businesses.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Consistent Pack Weights:</h4>
            <p className="siddhi-p">
              Accurate dosing means every pouch holds the same amount, which builds customer trust and reduces product wasted by over-filling.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flexible Production:</h4>
            <p className="siddhi-p">
              Changing product or pouch size is simple, so a small unit can pack several products on the same machine without long set-up times.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Less Strain on the Team:</h4>
            <p className="siddhi-p">
              The machine handles the repetitive dosing, so your people spend their time loading and sealing, not weighing every pack by hand.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Room to Grow:</h4>
            <p className="siddhi-p">
              When your volumes rise, you can move up to our automatic pouch packing series without changing suppliers or your relationship with the team.
            </p>
          </div>

          {/* Semi Automatic Pouch Packing Machine Supplier in Maharashtra */}
          <h3 className="siddhi-h3">
            Semi Automatic Pouch Packing Machine Supplier in Maharashtra
          </h3>
          <p className="siddhi-p">
            Bhawani Machines supplies semi-automatic pouch packing machines and filling machines to food businesses, traders and manufacturers across Maharashtra from our base in Pune. We build what we sell, so we can tell you plainly which model suits your product and output. Our range also covers continuous band sealers, automatic pouch packing series, flow wrap and vacuum packaging, so a complete line can come from one supplier with one point of contact for support.
          </p>

          {/* Semi Automatic Pouch Packing Machine Trader in Maharashtra */}
          <h3 className="siddhi-h3">
            Semi Automatic Pouch Packing Machine Trader in Maharashtra
          </h3>
          <p className="siddhi-p">
            Looking to buy a semi-automatic pouch packing machine in Maharashtra? We handle orders for new packing set-ups and for businesses upgrading from hand packing. Tell us your product, the pouch size and the output you need, and we&#39;ll go through the right model, pricing and availability with you. You can reach us on +91 7038300451 or at info@bhawanimachines.com, and our team will help you choose.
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
