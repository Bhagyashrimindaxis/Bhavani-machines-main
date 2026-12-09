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

const faqs = [
  {
    q: '1. Do you make automatic counting and packing machines in Pune?',
    a: 'Yes. We build them in Pune and supply them to businesses in the city and nearby areas, with installation guidance and after-sales support.',
  },
  {
    q: '2. What can I pack on these machines?',
    a: 'Flour, rice, grains, coffee beans, seeds, nuts, dry fruits and small components suit these machines. Non-sticky solid particles and powders work best.',
  },
  {
    q: '3. Single head or four head, which one should I pick?',
    a: 'A single head machine fills one pouch at a time and suits smaller volumes. A four head machine has four independent filling heads and gives much higher output.',
  },
  {
    q: '4. How fast does it run?',
    a: 'It depends on the model. The 100 series single and double head machines run at roughly 10 to 25 bags per minute, and the four head models reach up to 40 bags per minute.',
  },
  {
    q: '5. Can I see the machine working before I order?',
    a: 'Yes. Please call us before you visit, so we can set up a demo with your product.',
  },
];

export default function PuneCountingPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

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
            Automatic Counting and Packing Machine Manufacturer in Pune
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
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Automatic%20Counting%20and%20Packing%20Machine%20in%20Pune."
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
                Bhawani Machines is a trusted automatic counting machines,automatic packing machine manufacturer and supplier in Pune. We build pouch packaging machines at our own workshop on Katraj-Narhe Road. We are also a supplier, exporter, dealer, so one team handles your enquiry from the first call to delivery. Our machines measure each portion, fill the pouch and seal it in one cycle. They suit dry fruits, rice, grains, coffee beans, seeds, flour and small hardware parts.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Why do packers move from hand work to a machine? Every pouch holds the same quantity, one operator can run the whole line, and output stays steady from the first hour to the last. Our Pune customers choose us because the people who build the machine also advise and service it. Share your product and pouch size, and we will suggest the right model. Call us today for a quote.
              </p>
            </div>
          </div>

          <h2 className="siddhi-h3">
            Automatic Counting and Packaging Machine Dealer, Distributor in Pune
          </h2>
          <p className="siddhi-p">
            If you want to buy from an automatic counting and packing machine dealer or distributor in Pune, you can speak to us directly and skip the middleman. Food packers in the Bhosari and Chakan MIDC belts, dry fruit and grain traders around Market Yard, hardware wholesalers and first-time startups are all welcome to talk to us. We can also add sealing, coding and carton packing equipment, so your whole line comes from one source. Send us your product, daily quantity and budget, and we will work out a sensible set-up together.
          </p>

          {/* What Is an Automatic Counting and Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is an Automatic Counting and Packing Machine?
          </h3>
          <p className="siddhi-p">
            It is a machine that measures the right quantity of your product, drops it into a pouch and seals it, with nobody portioning items by hand. Some products are sold by weight and some by number. In both cases the machine doses, fills and seals in one automatic cycle, so every pack matches what the label says.
          </p>

          {/* Types of Counting and Packing Machines */}
          <h3 className="siddhi-h3">
            Types of Counting and Packing Machines
          </h3>
          <p className="siddhi-p">
            We make these machines in single, double and four head formats. Your choice depends on pouch weight and on how many bags you need every hour. Here is the range, starting with the smallest.
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Single Head Pouch Packing Machine (AGS-100)</h4>
            <p className="siddhi-p">
              The AGS-100 fills one pouch at a time in the 1 to 100 g range. It runs at 10 to 15 bags per minute on the electric straight-frame version and 12 to 18 bags per minute on the pulling-frame versions. You can choose electric drive (1 kW) or pneumatic drive (500 W), with center or side sealing. The straight-frame model needs only about 45 x 52 cm of floor space. That makes it a good fit for a small shop or a startup that wants even portions without a big investment.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Double Head Pouch Packing Machine (AGD-100)</h4>
            <p className="siddhi-p">
              The AGD-100 has two filling heads, each handling 1 to 100 g, so it fills two portions in every cycle. Straight-frame versions run at 12 to 18 bags per minute, and the pulling-frame versions reach 25 bags per minute. Electric and pneumatic drives are both available. Choose this double head pouch packing machine when one head cannot keep up with your orders, but a four head machine is more than you need right now. A growing rice, pulses or flour packer is a good example.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Four Head Packing Machine (AGF-100)</h4>
            <p className="siddhi-p">
              The AGF-100 is our compact four head packing machine. It has four independent heads, each filling 1 to 100 g, and it runs on pneumatic drive at 25 to 40 bags per minute. It uses center sealing, takes film up to 240 mm wide and makes pouches up to 190 mm long. Power is 1 kW, and air pressure should be 0.4 to 0.6 MPa. It suits high-volume small packs of seeds, nuts, coffee beans or small components, and it needs about 80 x 97 cm of floor space.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Large Four Head Packing Machine (AGF-1000)</h4>
            <p className="siddhi-p">
              The AGF-1000 fills 100 to 1000 g per head across four heads, at 25 to 35 bags per minute. It takes film up to 420 mm wide and seals pouches up to 390 mm long, so it can handle bigger bags of rice, pulses or grains. The machine weighs 185 kg and occupies about 121 x 117 cm, so plan your floor space and loading route before you order. Wholesalers and larger packing units should look at this model first.
            </p>
          </div>

          <p className="siddhi-p">
            <strong>How to choose:</strong> Start with your pack weight. For packs up to 100 g, compare the AGS-100, AGD-100 and AGF-100. For larger packs of 100 g to 1 kg, look at the AGF-1000. Then match the speed to your daily target and leave some room to grow. Our 500, 1000 and 5000 series machines are listed on separate pages.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> Large food factories often use multihead weighers with vertical form-fill-seal machines for very high-speed snack packing. Pharma and electronics units use tablet or cup counters for tiny items. These systems cost more, need more space and usually need trained technicians. For most small and mid-size units, a compact pouch machine like ours is easier to start with.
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

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>
          <h4 className="siddhi-h4">Installation steps</h4>
          <ul className="siddhi-list">
            <li>Choose a level, dry spot near a 220 V, 50 Hz power point, with room to load product and collect packed pouches. For pneumatic models, arrange a clean air supply of 0.4 to 0.6 MPa.</li>
            <li>Fix the machine in place, load the film roll and fit the bag former that matches your pouch width. Maximum film width is 240 mm on the 100 series and 420 mm on the AGF-1000.</li>
            <li>Set the pouch length, sealing temperature and fill quantity from the control panel. Our team will show you how.</li>
            <li>Run trial pouches with your own product, weigh a few and adjust until they match the label. Start full production only after this check.</li>
          </ul>

          <h4 className="siddhi-h4">Maintenance tips</h4>
          <ul className="siddhi-list">
            <li>Clean the hopper, sealing jaws and sensors after every shift, so dust and leftover product do not affect dosing or seal quality.</li>
            <li>During Pune&#39;s monsoon months, keep flour and powders in a dry place, and drain moisture from the air line on pneumatic models.</li>
            <li>Check the sealing jaws, cutter and moving parts at regular intervals. Call our service team if you notice weak seals or uneven fills.</li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off the power and release air pressure before cleaning or changing the bag. Keep hands away from the sealing jaws while the machine is running.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Ready to stop counting pouches by hand? Tell us your product, pouch size and daily quantity, and we will recommend a model and send you a quote. We deliver from our Pune workshop, and export enquiries are welcome too.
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
