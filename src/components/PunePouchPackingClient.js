'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const machineImages = [
  {
    id: 'ags-100',
    src: '/images/automatic-pouch-ags-100.webp',
    alt: 'Automatic Pouch Packing Machine AGS-100',
    name: 'AGS-100'
  },
  {
    id: 'agd-100',
    src: '/images/automatic-pouch-agd-100.webp',
    alt: 'Automatic Pouch Packing Machine AGD-100',
    name: 'AGD-100'
  },
  {
    id: 'ags-500',
    src: '/images/automatic-pouch-ags-500.webp',
    alt: 'Automatic Pouch Packing Machine AGS-500',
    name: 'AGS-500'
  },
  {
    id: 'ags-1000',
    src: '/images/automatic-pouch-ags-1000.webp',
    alt: 'Automatic Pouch Packing Machine AGS-1000',
    name: 'AGS-1000'
  },
  {
    id: 'four-head',
    src: '/images/automatic-pouch-agf-100-four-head.webp',
    alt: 'Four Head Automatic Pouch Packing Machine',
    name: 'Four Head'
  }
];

const faqs = [
  {
    q: '1. Do you provide automatic pouch packing machines in Pune?',
    a: 'Yes. We manufacture them in Pune and supply them to businesses in the city and nearby areas, with installation guidance and after-sales support from our local team.',
  },
  {
    q: '2. Which products can I pack with the 100 Series?',
    a: 'It suits non-sticky solid particles and powders, such as flour, rice and grains, coffee beans, seeds, nuts, dry fruits and small components.',
  },
  {
    q: '3. Can I see the machine working before I buy it?',
    a: 'Yes. Since our base is in Pune, you can visit us and see the machine in action. Call us first so we can plan a demo around your product.',
  },
  {
    q: '4. How many pouches can the machine make per minute?',
    a: 'The 100 Series runs at roughly 10 to 25 bags a minute, depending on the model. Higher series are available for greater output.',
  },
  {
    q: '5. Can the machine be customized for my product?',
    a: 'Yes. Share your product, pouch size and filling range, and we will advise what suits you best.',
  },
];

export default function PunePouchPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="product-page pune-pouch-page">
      {/* Hero Section */}
      <section className="location-hero-section">
        <div className="container">
          {/* Breadcrumbs - Left Top Corner */}
          <nav className="location-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: '#fff', fontWeight: '600' }}>Automatic Pouch Packing Machine</span>
          </nav>

          <div className="location-hero-inner">
            <p className="location-hero-title">
              Automatic Pouch Packing Machine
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
            Automatic Pouch Packing Machine Manufacturer in Pune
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
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Automatic%20Pouch%20Packing%20Machine%20in%20Pune."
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
                Bhawani Machines is a leading automatic pouch packing machine manufacturer, supplier and exporter in Pune, building form fill seal machines for food packers and small units. From our factory at Ambegaon Bk., we make auto pouch filling machines, granule and powder pouch packers, and pouch sealing machines for flour, masala, rice, dry fruit and snack businesses. Buyers in Pune, Bhosari, Chakan and Talegaon reach us as their manufacturer, dealer and distributor.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Hand packing is slow, and the weight changes from pouch to pouch. Our machines form the pouch, dose the product and seal it in one cycle. That means a steady weight in every pack, a cleaner seal and fewer workers tied to the line. You can visit our Pune factory, see a demo with your own product and speak to the team that builds the machine. Call us or send your requirement for a quote.
              </p>
            </div>
          </div>

          <h2 className="siddhi-h3">
            Automatic Pouch Packaging Machine Dealer, Distributor in Pune
          </h2>
          <p className="siddhi-p">
            Many buyers start by searching for a dealer or distributor, not a factory. We cover both. We help you compare models, explain the running cost and plan delivery. Every machine is supplied straight from our factory at Ambegaon Bk., so the price stays direct and you have one team to call after delivery. If your unit is in Chakan, Talegaon or Ranjangaon, we deliver there from our factory.
          </p>

          {/* What Is an Automatic Pouch Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is an Automatic Pouch Packing Machine?
          </h3>
          <p className="siddhi-p">
            Think of it as a small packing line inside one machine. It takes plain film from a roll, shapes it into a pouch, drops in the exact quantity of your product and seals it shut. Then it starts the next pouch, without anyone touching the pack in between.
          </p>
          <p className="siddhi-p">
            Our 100 Series is made for non-sticky solid particles and powders. A microchip computer and a high-precision sensor control the dosing, so the quantity you set is the quantity that goes into the pouch. If your sales grow, the higher series are there when you need more output.
          </p>

          {/* Types of Pouch Packing Machines */}
          <h3 className="siddhi-h3">
            Types of Pouch Packing Machines
          </h3>
          <p className="siddhi-p">
            We built eight series. Choose by what you pack and how many grams or millilitres go into each pouch.
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Pouch Packaging Machine - 100 Series (AGS-100 / AGD-100)</h4>
            <p className="siddhi-p">
              This is our entry series for pouches from 1 to 100 g. The AGS-100 fills one pouch at a time and the AGD-100 fills two. Speed is 10 to 25 bags a minute depending on the model, with film up to 240 mm wide. Choose it for coffee beans, seeds, nuts, dry fruit trial packs or small components. Drive can be electric or pneumatic, with straight or pulling frames.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Pouch Sealing Machines - 500 Series (AGS-500 / AGD-500)</h4>
            <p className="siddhi-p">
              The 500 Series fills 5 to 500 g and takes film up to 340 mm wide. Speed ranges from 5 to 25 bags a minute depending on the variant. A double head version is also available. It suits retail packs of rice, grains, flour and dry fruits. Buy it when 100 g pouches are too small, but you are not yet ready for a kilo-pack line.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Pouch Filling Machines - 1000 Series (AGS-1000 / AGD-1000)</h4>
            <p className="siddhi-p">
              This series handles 100 g to 1 kg per head and makes centre-sealed pouches on film up to 420 mm wide. Speed is 6 to 18 bags a minute, depending on drive and head count. It works well for 1 kg packs of grains, flour and dry fruits. Distributors and wholesalers who sell by the kilo usually pick this one.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Pouch Packaging Machine - 5000 Series (AGS-5000P)</h4>
            <p className="siddhi-p">
              The AGS-5000P is our biggest particle machine, filling 100 g to 5 kg. It is pneumatic, runs at 0.5 to 0.7 MPa and takes film up to 550 mm wide. Speed is 5 to 12 bags a minute, depending on the product. It is built for bulk packs of flour, rice and grains, and it can work with a conveyor. Pick it for 5 kg family and canteen bags.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Four Head Pouch Packing Machine (AGF-100 / AGF-1000)</h4>
            <p className="siddhi-p">
              This four head pouch packing machine fills four pouches at once. The AGF-100 handles 1 to 100 g at up to 40 bags a minute. The AGF-1000 handles 100 g to 1 kg at up to 35 bags a minute. Both are pneumatic. It makes sense for high-volume units where one or two heads cannot keep up with orders.
            </p>
          </div>

          <p className="siddhi-p">
            <strong>How to choose:</strong> Start with the weight of each pouch: the 100 Series covers up to 100 g, the 500 Series up to 500 g, the 1000 Series up to 1 kg, and the AGS-5000P goes up to 5 kg. If one or two heads cannot keep up with your daily orders, the Four Head series gives you up to 40 bags a minute. Check your drive type too, since pneumatic models need clean, dry compressed air. Send us a sample of your product, and we will run a trial before you decide.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> Buyers also see pre-made pouch machines (for zipper or stand-up pouches), stick pack machines for single-serve sachets, and multihead weigher lines for fast snack packing. This is a general market comparison, not our offer. If you need one of these, ask us and we will tell you plainly whether one of our series fits instead.
          </p>

          {/* Why Choose Automatic Pouch Packing Machines From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Automatic Pouch Packing Machines From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            Packing machines are not something you replace every year, so it helps to know who you&#39;re buying from. Here&#39;s why Pune businesses prefer us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Built in Your Own City:</strong> Our machines are made in Pune, so you can visit, see the machine working and talk to the people who built it. No waiting on out-of-state dispatch for a simple question.
            </li>
            <li>
              <strong>Quick Help When You Need It:</strong> Being local means faster installation, easier training for your operators and quicker response if something needs attention after delivery.
            </li>
            <li>
              <strong>A Series for Every Output:</strong> The 100, 500, 1000 and 5000 Series and the Four Head Series give you a clear path from a small start-up unit to a high-speed line.
            </li>
            <li>
              <strong>Tailored to Your Product:</strong> We can customize the machine to your production needs, from the pouch style to the filling range, instead of making your product fit a standard set-up.
            </li>
            <li>
              <strong>Factory-Direct Pricing:</strong> You buy straight from the manufacturer, so pricing stays simple and there are no middle layers.
            </li>
          </ul>

          {/* Applications of Automatic Pouch Packing Machines */}
          <h3 className="siddhi-h3">
            Applications of Automatic Pouch Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flour, Atta and Powders:</h4>
            <p className="siddhi-p">
              Dry powders can be filled and sealed in measured pouches, which gives consistent packs for retail and bulk customers alike without hand weighing.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Rice, Pulses and Grains:</h4>
            <p className="siddhi-p">
              Free-flowing grains suit automatic filling well, so packs of a standard weight can be produced quickly for shops, distributors and household buyers.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Coffee Beans, Seeds and Nuts:</h4>
            <p className="siddhi-p">
              Whole beans, seeds and nuts can be dosed and sealed accurately, which keeps pack weights even and presentation neat across a whole batch.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Dry Fruits and Snacks:</h4>
            <p className="siddhi-p">
              Small, dry products fill cleanly into pouches. A neat, sealed pack looks better on the shelf and holds up better than packing by hand.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Small Components:</h4>
            <p className="siddhi-p">
              Beyond food, small parts can be filled into pouches too, which suits workshops and trading businesses that pack in measured amounts.
            </p>
          </div>

          {/* Salient Features of Automatic Pouch Packing Machines */}
          <h3 className="siddhi-h3">
            Salient Features of Automatic Pouch Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Form-Fill-Seal in One Cycle:</h4>
            <p className="siddhi-p">
              The machine forms the pouch, fills it and seals it in a single continuous run, which reduces handling and keeps the line moving without breaks.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Intelligent Control:</h4>
            <p className="siddhi-p">
              A microchip computer and a high-precision sensor work together to dose accurately, so each pouch holds the amount you set rather than a rough estimate.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Single and Double Head Options:</h4>
            <p className="siddhi-p">
              The 100 Series comes in single head (1 to 100 g) and double head (1 to 100 g x 2) versions, so you can fill one or two pouches at a time.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flexible Sealing Styles:</h4>
            <p className="siddhi-p">
              Bag formers can be changed to suit your size, and centre-sealing, side-sealing and 4-side sealing options are available for different pouch styles.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Electric or Pneumatic Drive:</h4>
            <p className="siddhi-p">
              You can choose electric or pneumatic actuation, and straight or pulling frame configurations, to match your workshop and the way your team works.
            </p>
          </div>

          {/* Benefits of Automatic Pouch Packing Machines */}
          <h3 className="siddhi-h3">
            Benefits of Automatic Pouch Packing Machines
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Every Pack Weighs the Same:</h4>
            <p className="siddhi-p">
              Your customers get the quantity they paid for, and you stop giving away extra product in every pouch.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Packing That Doesn’t Slow Down:</h4>
            <p className="siddhi-p">
              The machine works at a steady speed through the day, so a big order is no longer a big worry.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Your Team Can Do More:</h4>
            <p className="siddhi-p">
              When filling and sealing happen automatically, your workers can move to checking, labelling, dispatch or other tasks that need a person.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Packs You Are Proud to Sell:</h4>
            <p className="siddhi-p">
              Clean, even seals make your product look more professional on the shelf and help it travel better.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">A Machine That Grows With You:</h4>
            <p className="siddhi-p">
              Start small and move to a higher series later, without changing your supplier or your way of working.
            </p>
          </div>

          {/* Automatic Pouch Packing Machine Supplier in Pune */}
          <h3 className="siddhi-h3">
            Automatic Pouch Packing Machine Supplier in Pune
          </h3>
          <p className="siddhi-p">
            If you run a food unit, a grain or masala packing business, a dry fruit shop or a small manufacturing workshop in Pune, we can supply the right pouch packing machine from our own base here. We will ask a few simple questions about your product, pouch size and daily quantity, and then suggest the series that makes sense, without pushing a bigger machine than you need. Along with pouch packing, we also offer filling machines, flow wrap and vacuum packaging, sealers and coding equipment, so you can build your whole packing line with one supplier.
          </p>

          {/* Automatic Pouch Packing Machine Trader in Pune */}
          <h3 className="siddhi-h3">
            Automatic Pouch Packing Machine Trader in Pune
          </h3>
          <p className="siddhi-p">
            Looking to buy an automatic pouch packing machine in Pune? Whether it is your first machine or a replacement for an old one, we will help you choose. Share what you pack, the pouch size and the output you need, and we will explain the right model, price and delivery time. You are also welcome to visit us in Pune and see the machines in person. Call <a href="tel:+917038300451" style={{ color: '#d31224', fontWeight: 600 }}>+91 7038300451</a> or write to <a href="mailto:info@bhawanimachines.com" style={{ color: '#d31224', fontWeight: 600 }}>info@bhawanimachines.com</a>.
          </p>

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>
          <h4 className="siddhi-h4">Installation Steps</h4>
          <ul className="siddhi-list">
            <li>Place the machine on a flat, level floor, with room to change film rolls and reach the sealing jaws.</li>
            <li>Connect a 220V, 50Hz supply. For pneumatic models, connect clean, dry compressed air within the pressure range listed for your model, usually 0.4 to 0.6 MPa.</li>
            <li>Load the film roll, fit the bag former that matches your pouch size, and set the pouch length and sealing temperature.</li>
            <li>Run test packs with your own product. Weigh them and adjust the dosing before starting full production.</li>
          </ul>

          <h4 className="siddhi-h4">Maintenance Tips</h4>
          <ul className="siddhi-list">
            <li>Clean the hopper and product-contact parts at the end of every shift, and wipe the sealing jaws and cutter.</li>
            <li>Drain moisture from the air line often. Pune&#39;s monsoon humidity is hard on compressors and can clump powders.</li>
            <li>Check the seals and fastenings on a fixed day each week, and replace worn parts early.</li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off and unplug the machine before cleaning or changing the bag. Keep hands clear of the sealing jaws and make sure the machine is properly earthed.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Ready to stop packing by hand? Send us your product, pouch size and daily quantity, and we will suggest the right series and a price.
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
