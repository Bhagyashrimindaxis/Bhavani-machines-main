'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const machineImages = [
  {
    id: 'bg350',
    src: '/images/flow-wrap-machine.webp',
    alt: 'High-Speed Flow Wrap Snacks Packaging Machine BG-350',
    name: 'BG-350 Flow Wrap'
  },
  {
    id: 'ags-500-snack',
    src: '/images/automatic-pouch-ags-500.webp',
    alt: 'Automatic Vertical Snacks Pouch Packing Machine',
    name: 'Vertical Pouch Line'
  },
  {
    id: 'four-head-snack',
    src: '/images/automatic-pouch-agf-100-four-head.webp',
    alt: 'Multi-Head Snacks Weigher & Pouch Packing Machine',
    name: 'Multi-Head Weigher'
  },
  {
    id: 'ags-1000-snack',
    src: '/images/automatic-pouch-ags-1000.webp',
    alt: 'High Capacity Snacks Pouch Packing Machine AGS-1000',
    name: 'AGS-1000'
  }
];

const faqs = [
  {
    q: '1. What is a snack packing machine?',
    a: 'It is a machine that measures out a quantity of snacks, puts it into a pouch or wrapper and seals it, usually automatically, so packs are faster and more consistent than hand packing.',
  },
  {
    q: '2. Which snacks can be packed on these machines?',
    a: 'Pouch packing machines handle items like snacks, nuts, seeds, pulses and dry fruits, while flow wrap machines suit biscuits, bakery items and chocolates. Share your product with our team to confirm the best fit.',
  },
  {
    q: '3. What pouch sealing styles are available?',
    a: 'Center sealing, side sealing and four-side sealing options are available on pouch packing models. The right style depends on how you want the finished pack to look.',
  },
  {
    q: '4. How fast is a snack packing machine?',
    a: 'Speed depends on the model and your product. Multi-head pouch packing machines are listed at 20 to 60 pouches per minute, and flow wrap models can run faster for suitable products.',
  },
  {
    q: '5. Can Bhawani Machines build a customised machine?',
    a: 'Yes. If your pack size, product or output target is specific, contact the team, and they will discuss a machine tailored to your requirements.',
  },
];

export default function MaharashtraSnacksPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="product-page maharashtra-snacks-packing-page">
      {/* Hero Section */}
      <section className="location-hero-section">
        <div className="container">
          {/* Breadcrumbs - Left Top Corner */}
          <nav className="location-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: '#fff', fontWeight: '600' }}>Snacks Packing Machine</span>
          </nav>

          <div className="location-hero-inner">
            <p className="location-hero-title">
              Snacks Packing Machine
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
            Snacks Packing Machine Manufacturer in Maharashtra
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
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Snacks%20Packing%20Machine%20in%20Maharashtra."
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
                Bhawani Machines is a trusted snacks packing machine manufacturer and supplier in Maharashtra, building Namkeen packaging machines and flow wrap machines at our Pune factory since 2021. Namkeen makers, chip and wafer units, nut roasters and bakeries use our machines to fill, seal and wrap snacks without hand packing. As manufacturer, supplier and trader, we handle your order from the first call to after-sales support.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                A chips packing machine or namkeen packing machine does three things better than hand packing. It keeps pack weight steady, it seals the pouch cleanly so the snack stays crisp, and it keeps output predictable on busy days. You also get a neater pack on the shelf. Tell us your product, pouch size and target output, and we will suggest the right snacks pouch packing machine.
              </p>
            </div>
          </div>

          <h2 className="siddhi-h3">
            Snacks Packaging Machine Dealer, Distributor in Maharashtra
          </h2>
          <p className="siddhi-p">
            Snack businesses across Maharashtra look for a dealer or distributor who can answer questions quickly. We supply and deliver from our factory in Pune, so you speak directly to the people who build the machine. Potato-growing districts such as Pune, Nashik, Ahmednagar, Satara and Sangli supply the chip makers, cashew from Ratnagiri and Sindhudurg reaches the roasters, and Miraj has a bakery cluster. Whatever you pack, send us a sample and your pouch size, and we will quote the matching machine.
          </p>

          {/* What Is a Snacks Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Snacks Packing Machine?
          </h3>
          <p className="siddhi-p">
            A snacks packing machine fills a measured quantity of snacks into a pouch and seals it, usually in one continuous cycle. Pouch packing machines form the bag from a roll of film, drop in the product, seal it and cut it. For solid items like biscuits and bakery snacks, flow wrap machines wrap each piece individually. Both save the time and mess of packing by hand.
          </p>

          {/* Types of Snacks / Namkeen Packing Machines */}
          <h3 className="siddhi-h3">
            Types of Snacks / Namkeen Packing Machines
          </h3>
          <p className="siddhi-p">
            Snacks need different machines depending on whether they are loose and light, small and dry, or solid pieces like biscuits. Below we list our pouch machines from smallest to largest, then the faster four-head and flow wrap models.
          </p>
          <p className="siddhi-p">
            We offer Namkeen, Kurkure, wafers,Potato Chips, Snacks and Farsan Pouch Packing Machine Packaging Machines in Pune for different packing needs. The right choice depends on your daily output, pack sizes and how much of the work you want to automate.
          </p>

          <p className="siddhi-p">
            <strong>Fully Automatic Snacks Packaging Machine:</strong> Built for large-volume production, it handles the packing process from weighing to sealing with little manual work. It suits businesses that pack in large batches every day.
          </p>
          <p className="siddhi-p">
            <strong>Semi-Automatic Snacks Packaging Machine:</strong> This option works well for medium-scale production. An operator handles some steps while the machine does the rest, giving you a practical mix of automation and manual control.
          </p>
          <p className="siddhi-p">
            <strong>Multi-Head Weighing Packaging Machine:</strong> Several weighing heads each hold a small portion of the product. The machine combines portions to get close to the target pack weight. It suits businesses that need fast, accurate weighing
          </p>
          <p className="siddhi-p">
            <strong>How to choose:</strong> Match the machine to the snack. Loose nuts and dry mixes suit the pouch series. Packs of chips or puffed snacks may suit the GF-C1000, since they need a large hopper. Solid pieces like biscuits suit flow wrap. For fragile or oily snacks, send us a sample, and we will confirm the right filling method.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> This is a general comparison, not a company offer. Large snack factories often use vertical form fill seal machines with multihead weighers, sometimes with nitrogen flushing to keep chips fresh. They suit very high volumes and cost far more. Some brands also use rotary machines for ready-made stand-up pouches. The machines above are a practical fit for small and mid-size units.
          </p>

          {/* Why Choose Snacks Packing Machine From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Snacks Packing Machine From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            Buying a packing machine is a big decision for a food business, and a wrong choice is expensive. Here&#39;s why buyers in Maharashtra talk to us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Made in Pune:</strong> We manufacture packaging machinery from our base in Pune, so you can speak directly with the people who build the machines.
            </li>
            <li>
              <strong>Machines for Different Snacks:</strong> Pouch packing and flow wrap options are available, so you can pick the style that suits your product and your pack.
            </li>
            <li>
              <strong>Customised Solutions:</strong> If your pack size, product or production target is unusual, tell us about it, and we&#39;ll discuss a machine built around it.
            </li>
            <li>
              <strong>After-Sales Support:</strong> A dedicated team looks after installation help and service after delivery, so a breakdown does not leave you stuck for long.
            </li>
            <li>
              <strong>Direct Dealing:</strong> Buying from the manufacturer means clear pricing and straight answers, without layers of sellers in between to slow things down.
            </li>
          </ul>

          {/* Applications of Snacks Packing Machines */}
          <h3 className="siddhi-h3">
            Applications of Snacks Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Chips and Wafers:</h4>
            <p className="siddhi-p">
              Light, crisp products need gentle, consistent filling. Pouch machines help keep each pack at a steady weight, ready for retail shelves.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Namkeen and Savoury Mixes:</h4>
            <p className="siddhi-p">
              Maharashtra&#39;s namkeen makers pack many varieties in different pouch sizes. A machine with adjustable bag formers makes that switching simpler.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Puffed and Extruded Snacks:</h4>
            <p className="siddhi-p">
              Bulky, lightweight snacks need large pouches filled quickly. Automatic packing keeps output steady during busy production runs.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Nuts, Dry Fruits and Roasted Seeds:</h4>
            <p className="siddhi-p">
              Pouch packing suits nuts, seeds and similar items, which are sold in small and large packs through shops and gift counters.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Biscuits and Bakery Snacks:</h4>
            <p className="siddhi-p">
              Flow wrap machines suit biscuits, cookies and similar solid items, wrapping each piece or stack in a neat, sealed pack.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Pulses and Dry Snack Mixes:</h4>
            <p className="siddhi-p">
              Roasted pulses and trail-style mixes are often packed in pouches too, and the same machine can handle several product types.
            </p>
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              From a small home-scale unit to a growing factory, a good packing machine makes every snack pack look consistent and professional.
            </p>
          </div>

          {/* Salient Features of Snacks Packing Machines */}
          <h3 className="siddhi-h3">
            Salient Features of Snacks Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Form-Fill-Seal Operation:</h4>
            <p className="siddhi-p">
              The machine forms the pouch, fills the snack and seals it in one continuous cycle, which cuts down on hand labour.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Multi-Head Weighing and Packing:</h4>
            <p className="siddhi-p">
              Multi-head versions weigh the product accurately before it drops into the pouch, so each pack stays close to its target weight.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Touchscreen PLC Control:</h4>
            <p className="siddhi-p">
              A smart touchscreen and PLC make it easier to set pack length and other settings without complicated adjustments.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Sealing Options:</h4>
            <p className="siddhi-p">
              Center sealing, side sealing and four-side sealing options are available on pouch packing models, depending on the pack style you need.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Changeable Bag Formers:</h4>
            <p className="siddhi-p">
              Different sizes of bag formers can be used on the same machine, which helps when you pack more than one pouch size.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Electric or Pneumatic Drive:</h4>
            <p className="siddhi-p">
              Both drive types are offered on selected models, so you can choose what suits your workshop and power setup.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Flow Wrap Option:</h4>
            <p className="siddhi-p">
              For biscuits and similar solid items, flow wrap models such as the BG350 series offer fast, servo-controlled wrapping.
            </p>
          </div>

          {/* Benefits of Choosing the Right Snacks Packing Machine */}
          <h3 className="siddhi-h3">
            Benefits of Choosing the Right Snacks Packing Machine
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Steadier Pack Weights:</h4>
            <p className="siddhi-p">
              Accurate weighing and filling help keep every pouch close to the weight printed on it, which protects both margins and customer trust.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Faster Production:</h4>
            <p className="siddhi-p">
              Machines packing at a steady pace let you fill larger orders without adding more workers or stretching your shifts.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">A Neater Pack:</h4>
            <p className="siddhi-p">
              Clean, even seals make pouches look professional on the shelf, and that matters a lot when snacks compete for attention.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Less Product Waste:</h4>
            <p className="siddhi-p">
              Controlled filling and sealing mean fewer spilled snacks, fewer torn pouches and less product thrown away at the end of a shift.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Easier Hygiene:</h4>
            <p className="siddhi-p">
              Less hand contact during packing helps keep the product cleaner, which is important for any food business and its customers.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Room to Grow:</h4>
            <p className="siddhi-p">
              A machine that handles several pouch sizes lets you launch new packs and sizes without buying a whole new line each time.
            </p>
          </div>

          {/* Snacks Packing Machine Supplier in Maharashtra */}
          <h3 className="siddhi-h3">
            Snacks Packing Machine Supplier in Maharashtra
          </h3>
          <p className="siddhi-p">
            Bhawani Machines supplies snacks packing machines to food businesses across Maharashtra, from small snack makers in smaller towns to larger factories near the big cities.
          </p>
          <p className="siddhi-p">
            Planning a new unit, or replacing a machine that has seen better days? Tell us your product, pack size and target output, and we&#39;ll help you shortlist the right model. Please confirm delivery and installation timelines with our team when you enquire.
          </p>

          {/* Snacks Packing Machine Trader in Maharashtra */}
          <h3 className="siddhi-h3">
            Snacks Packing Machine Trader in Maharashtra
          </h3>
          <p className="siddhi-p">
            As a trader as well as a manufacturer, Bhawani Machines can help buyers who need packing equipment sourced and supplied in good time. That covers pouch packing machines and related sealing equipment.
          </p>
          <p className="siddhi-p">
            Snack makers, distributors and start-ups in Maharashtra are welcome to get in touch. Talking to one supplier about the whole line avoids mismatched equipment.
          </p>
          <p className="siddhi-p">
            To ask about a machine, contact Bhawani Machines with your product, pouch size and expected output, and our team will guide you through the options.
          </p>

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>
          <h4 className="siddhi-h4">Installation steps</h4>
          <ul className="siddhi-list">
            <li>Place the machine on a level, firm floor with free space around it for film loading and cleaning.</li>
            <li>Connect a 220 V, 50 Hz supply. For pneumatic models, connect clean, dry compressed air at the pressure stated for your model.</li>
            <li>Fit the bag former or film roll to suit your pouch size, then set pack length and weight on the controls.</li>
            <li>Run test packs and check weight, seal strength and cut position before you start production.</li>
          </ul>

          <h4 className="siddhi-h4">Maintenance tips</h4>
          <ul className="siddhi-list">
            <li>Brush off crumbs, oil and dust from the hopper, sensors and sealing jaws at the end of every shift.</li>
            <li>Store film in a dry place. Humid monsoon weeks can affect seal quality and make snacks lose crispness.</li>
            <li>Check belts, jaws and the air supply on a fixed schedule and keep a simple log.</li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off the power and release the air pressure before cleaning, and keep hands away from the sealing jaws and knife while the machine runs.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Planning a new snack unit or replacing a machine that is slowing you down? Tell us your product, pouch size and daily output, and our team will help you shortlist the right model.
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
