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
    q: '1. Is semi-automatic different from automatic pouch packing?',
    a: 'Yes. In a semi-automatic set-up, the operator places the pouch and the machine measures the product. In an automatic machine, forming, filling and sealing all happen in one cycle.',
  },
  {
    q: '2. How accurate is the filling?',
    a: 'The GF Series is rated at plus or minus 1 percent. Results also depend on your product, so tell us what you pack and we will guide you.',
  },
  {
    q: '3. Can the same machine fill powders and granules?',
    a: 'Yes, it works for non-sticky solid particles and powders such as flour, rice, coffee, seeds and dry fruits. Sticky products need a different machine.',
  },
  {
    q: '4. Which one should I take, the GF-100 or the GF-500?',
    a: 'It depends on your pack size. The GF-100 fills 1 to 100 g and the GF-500 fills 5 to 500 g. Share your pouch sizes and we will tell you which is better for you.',
  },
  {
    q: '5. Can I come and see the machine in Pune?',
    a: 'Yes. Please call us before you visit, so we can set up a demo with your type of product.',
  },
];

export default function PuneSemiAutoPouchPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="product-page pune-semi-auto-pouch-page">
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
            Semi Automatic Pouch Packing Machine Manufacturer in Pune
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
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Semi%20Automatic%20Pouch%20Packing%20Machine%20in%20Pune."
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
                Bhawani Machines is a trusted semi automatic pouch packing machine manufacturer in Pune. we build table top and floor standing Semi Automatic Packaging Machines, Manual Pouch Filling Machine and continuous band sealers. Together they work as a complete pouch filling and sealing set-up. As a manufacturer, supplier and trader, we help packers who are tired of weighing every pack by hand.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Packers of flour, rice, pulses, tea, coffee, dry fruits and snacks choose these machines for three reasons. Weights stay within &#177;1 percent, the cost is far lower than a full automatic line, and switching between products takes very little time. Our team guides you from model selection to installation and operator training. Tell us what you pack and how much you need per day, and we will suggest the right machine.
              </p>
            </div>
          </div>

          <h2 className="siddhi-h3">
            Semi Automatic Pouch Packing Machine Dealer, Distributor in Pune
          </h2>
          <p className="siddhi-p">
            Looking for a semi automatic pouch filling machine dealer or distributor near Chakan, Bhosari MIDC, Talegaon, Ranjangaon or Hadapsar? We supply and deliver straight from our Pune factory, so you deal directly with the people who build the machine. You can visit us, see the machines run and ask questions before you order. Traders and resellers who need regular stock of GF Series fillers or band sealers can also discuss bulk supply with us.
          </p>

          {/* What Is a Semi Automatic Pouch Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Semi Automatic Pouch Packing Machine?
          </h3>
          <p className="siddhi-p">
            In simple words, the work is shared. The operator holds the pouch under the filling point, and the machine drops in exactly the quantity you have set. The filled pouch then goes to a sealer, such as a band sealer, which closes it.
          </p>
          <p className="siddhi-p">
            Our GF Series is a digital-control filling machine made for non-sticky solid particles and powders. It is available in single head and double head versions, and its microcomputer control keeps the quantity steady from the first pouch of the day to the last.
          </p>

          {/* Types of Semi Automatic Packing Machines */}
          <h3 className="siddhi-h3">
            Types of Semi Automatic Packing Machines
          </h3>
          <p className="siddhi-p">
            A semi automatic set-up has two parts: a filler that doses the product and a sealer that closes the pouch. Here are the models we make, from small to large.
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Table Top Particle Filling Machine (GF-100 and GF-100D)</h4>
            <p className="siddhi-p">
              The GF-100 fills 1 to 100 g at 10 to 15 bags a minute. The double head GF-100D fills two pouches at once and reaches 20 to 30 bags a minute. It weighs 10 kg (18 kg for double head) and runs on 220V, 50 Hz, so a normal workbench is enough. Choose it for spice sachets, seeds, tea or small hardware parts if you are packing by hand today.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Table Top Particle Filling Machine (GF-500 and GF-500D)</h4>
            <p className="siddhi-p">
              The GF-500 handles 5 to 500 g at 5 to 15 bags a minute, and the GF-500D doubles the output to 10 to 30 bags a minute. The hopper measures 22 x 22 x 32 cm. This model suits 250 g and 500 g packs of rice, pulses, dry fruits and coffee beans, where the GF-100 range is too small.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Floor Standing Particle Filling Machine (GF-1000 and GF-1000D)</h4>
            <p className="siddhi-p">
              The GF-1000 fills 10 to 1000 g at 10 to 20 bags a minute. The GF-1000D double head version runs at 20 to 30 bags a minute. A digital display controller lets the operator set weight, speed and +/- adjustment. Pick it for 1 kg retail packs of tea leaves, grains, nuts and dry fruits when you want steady output through the shift.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Floor Standing Particle Filling Machine (GF-5000)</h4>
            <p className="siddhi-p">
              The GF-5000 covers 50 to 5000 g at 5 to 15 bags a minute. It weighs 45 kg and stands about 145 cm tall. It is meant for bulk packs of whole grains, seeds and hardware parts. Distributors and wholesalers who pack 2 kg to 5 kg pouches will find it the most practical choice.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">High Capacity Particle Filling Machine (GF-C1000)</h4>
            <p className="siddhi-p">
              The GF-C1000 fills 50 to 5000 g at 5 to 15 bags a minute. It has a 300 W drive and a larger 35 x 55 x 39 cm hopper. Our specification lists it for chips and similar bulky products. If you pack light, voluminous snacks, this hopper gives you room that the other models do not.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Continuous Band Sealer - FR-900 (Horizontal and Vertical)</h4>
            <p className="siddhi-p">
              The FR-900 seals at up to 12 metres a minute. It has a 0 to 300 &#176;C temperature range, a 6 to 12 mm seal width and a 5 kg conveyor load. It comes with a mild steel or stainless steel body. The horizontal version suits dry items, and the vertical version suits liquids and powders. Pair it with any GF filler for everyday pouch sealing.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Heavy-Duty Continuous Band Sealer (FR-1100)</h4>
            <p className="siddhi-p">
              The FR-1100 takes bags 80 to 600 mm tall and carries up to 25 kg. It has a mild steel body and a digital temperature controller. Double cooling fans set the seal quickly, and a rotary handle adjusts sealing height. Choose it for bulk powders, agricultural products and chemicals packed in large bags.
            </p>
          </div>

          <p className="siddhi-p">
            <strong>How to choose:</strong> Start with your product. Dry free-flowing items like rice, pulses, tea, dry fruits and snacks suit our GF Series particle fillers. Fine powders are usually packed on auger fillers, and uniform granules on volumetric cup fillers. Sticky or liquid products need a different filler altogether, so tell us your product and we will point you to our powder, liquid or paste filling machines if needed.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> Buyers also come across auger fillers for fine powders and volumetric cup fillers for uniform granules. Sticky and liquid products need different fillers altogether. If your product is in this group, tell us. We will point you to our powder, liquid or paste filling machines instead.
          </p>

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>
          <h4 className="siddhi-h4">Installation steps</h4>
          <ul className="siddhi-list">
            <li>Place the machine on a firm, level bench or floor. Keep it near a 220V, 50 Hz socket, away from damp areas.</li>
            <li>Fit the hopper, load your product, and set the quantity and filling speed on the controller.</li>
            <li>Run 10 to 15 test pouches. Weigh each one and fine-tune the setting until the weights match.</li>
            <li>Set the band sealer temperature for your pouch film, seal a few trial pouches and check the seal.</li>
          </ul>

          <h4 className="siddhi-h4">Maintenance tips</h4>
          <ul className="siddhi-list">
            <li>Empty and wipe the hopper whenever you change the product, so flavours and dust do not mix.</li>
            <li>Keep the infrared sensor area and the sealer belt clean and dry.</li>
            <li>Check the heating band and conveyor belt regularly, and replace worn parts early.</li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off and unplug the machine before cleaning. The sealer reaches up to 300 &#176;C, so keep hands and loose clothing away from the heated band.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Ready to move from hand packing to machine packing? Send us your product, pouch size and daily requirement, and we will recommend the right model and share price and delivery details for Pune and beyond.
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

          {/* Why Choose Semi Automatic Pouch Packing Machines From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Semi Automatic Pouch Packing Machines From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            The best machine is the one that matches your work, not the biggest one in the catalogue. Here is why Pune packers choose to talk to us first:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Made Right Here in Pune:</strong> You can speak to, and even visit, the people who build the machine. Questions about your product or pouch get a straight answer, not a guess.
            </li>
            <li>
              <strong>Pick the Right Size:</strong> The GF-100 handles 1 to 100 g and the GF-500 handles 5 to 500 g. Small sachets and larger packs both have a proper fit.
            </li>
            <li>
              <strong>Get More Done With Double Head:</strong> The double head version fills two pouches at a time, so output goes up without making the work harder for your operator.
            </li>
            <li>
              <strong>Filling and Sealing Planned Together:</strong> Since the filling machine and the band sealer come from the same maker, they work well together from day one.
            </li>
            <li>
              <strong>We Don’t Disappear After Delivery:</strong> Installation guidance, training and after-sales support are handled by our own team, which is easier when we are in the same city as you.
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
              Precision is rated at plus or minus 1 percent, and an infrared sensor helps prevent leakage, so each pouch holds close to the weight you set.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Smooth, Non-Blocking Flow:</h4>
            <p className="siddhi-p">
              A strong vibration design keeps product moving, so filling stays fast and smooth and the hopper doesn’t clog during a long run.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Compact Table-Top Build:</h4>
            <p className="siddhi-p">
              The single head GF-100 weighs about 10 kg and runs on 220V, so it fits easily on a workbench in a small unit without special installation.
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
            <h4 className="siddhi-h4">Start Without a Big Investment:</h4>
            <p className="siddhi-p">
              A semi-automatic machine costs much less than a full automatic line, so you can begin machine packing without stretching your budget.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Every Pouch Weighs the Same:</h4>
            <p className="siddhi-p">
              Your customers get the quantity they pay for, and you stop losing money on extra products in every pack.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Easy to Switch Between Products:</h4>
            <p className="siddhi-p">
              Changing the product or pouch size is simple, which suits a small unit that packs different items through the week.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Less Tiring for Your Team:</h4>
            <p className="siddhi-p">
              Nobody has to weigh each pack by hand any more. Your people just load, seal and move on, which is faster and far less tiring.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Upgrade When You’re Ready:</h4>
            <p className="siddhi-p">
              When orders grow, you can move to our automatic pouch packing series and continue working with the same team.
            </p>
          </div>

          {/* Semi Automatic Pouch Packing Machine Supplier in Pune */}
          <h3 className="siddhi-h3">
            Semi Automatic Pouch Packing Machine Supplier in Pune
          </h3>
          <p className="siddhi-p">
            If you pack masala, flour, grains, dry fruits, snacks or small parts in Pune, we can supply the semi-automatic machine that fits your work. Tell us what you pack and how much you need in a day, and we will suggest the right model, whether that is a single head or a double head, a GF-100 or a GF-500. We also make continuous band sealers and automatic pouch packing machines, and we offer flow wrap and vacuum packaging, so everything can come from one local supplier.
          </p>

          {/* Semi Automatic Pouch Packing Machine Trader in Pune */}
          <h3 className="siddhi-h3">
            Semi Automatic Pouch Packing Machine Trader in Pune
          </h3>
          <p className="siddhi-p">
            Want to buy a semi-automatic pouch packing machine in Pune? We help new packers set up their first machine and help existing units move away from hand packing. Share your product, pouch size and daily requirement, and we will explain the right model, price and delivery time. You are welcome to visit us in Pune to see the machines working. Call <a href="tel:+917038300451" style={{ color: '#d31224', fontWeight: 600 }}>+91 7038300451</a> or write to <a href="mailto:info@bhawanimachines.com" style={{ color: '#d31224', fontWeight: 600 }}>info@bhawanimachines.com</a>.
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
