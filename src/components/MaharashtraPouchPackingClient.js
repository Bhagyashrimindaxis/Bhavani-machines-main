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
    q: '1. What products can an automatic pouch packing machine handle?',
    a: 'The 100 Series suits non-sticky solid particles and powders, such as flour, rice and grains, coffee beans, seeds, nuts, dry fruits and small components.',
  },
  {
    q: '2. Which pouch sealing styles are available?',
    a: 'Centre sealing, side sealing and 4-side sealing are available, and bag formers can be changed to suit different pouch sizes.',
  },
  {
    q: '3. Should I choose an electric or pneumatic drive?',
    a: "Electric needs no air supply, while pneumatic uses compressed air. Share your workshop set-up with our team and they'll recommend the better fit.",
  },
  {
    q: '4. How many pouches can the machine make per minute?',
    a: 'The 100 Series runs at roughly 10 to 25 bags a minute, depending on the model. Higher series are available for greater output.',
  },
  {
    q: '5. Can the machine be customized for my product?',
    a: "Yes. We build machines to match production requirements, so share your product, pouch size and filling range and we'll advise what suits you.",
  },
];

export default function MaharashtraPouchPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="product-page maharashtra-pouch-page">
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
            Automatic Pouch Packing Machine Manufacturer in Maharashtra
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
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Automatic%20Pouch%20Packing%20Machine%20in%20Maharashtra."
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
                Bhawani Machines is a trusted automatic pouch packing machine manufacturer in Maharashtra. We are a supplier of pouch packaging machines or a pouch filling and sealing machine in Maharashtra, building form fill seal machines at our Pune factory since 2021. Food packers, traders and small workshops use our automatic particle filling machines to pack flour, rice, grains, coffee beans, seeds, dry fruits and small components with steady weights. As manufacturer, supplier and trader, we handle your order directly, from the first enquiry to after-sales support.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Compared with hand packing, an automatic pouch filling machine and pouch packaging machines gives you even pack weights, a predictable output per minute and cleaner seals that hold up in transit. One operator can run the whole cycle. Whether you pack in Pune, Nashik or Kolhapur, we supply and deliver from our factory. Share your product and pouch size, and we will suggest the right series.
              </p>
            </div>
          </div>

          <h2 className="siddhi-h3">
            Automatic Pouch Packaging Machines Dealer, Distributor in Maharashtra
          </h2>
          <p className="siddhi-p">
            Many buyers look for a dealer or distributor because they want a machine that is easy to buy and easy to get support for. We supply and deliver from our factory in Pune, so there is no middle layer between you and the people who build the machine. That keeps advice honest. If a 100 Series will do the job, we will say so, and if your volume needs a four-head model, we will say that too. Food processing is strong across the Pune&#8211;Chakan belt, Nashik and the sugar-and-jaggery districts of Satara and Kolhapur, and we regularly dispatch to buyers in these areas.
          </p>

          {/* What Is an Automatic Pouch Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is an Automatic Pouch Packing Machine?
          </h3>
          <p className="siddhi-p">
            An automatic pouch packing machine is a form-fill-seal machine. It forms a pouch from a roll of film, fills it with a measured amount of product and seals it, all in one continuous cycle with very little handling in between.
          </p>
          <p className="siddhi-p">
            The 100 Series, for example, handles non-sticky solid particles and powders, and is controlled by a microchip computer with a high-precision sensor for accurate dosing. Larger series are available for higher output, so the machine can grow with the business.
          </p>

          {/* Types of Automatic Pouch Packing Machine */}
          <h3 className="siddhi-h3">
            Types of Automatic Pouch Packing Machine
          </h3>
          <p className="siddhi-p">
            We build five series. They are listed below from the smallest fill weight to the largest, with the four-head model at the end for faster lines.
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Pouch Packing Machine - 100 Series (AGS-100, AGD-100)</h4>
            <p className="siddhi-p">
              This is the starting point for small packers. The single-head model fills 1 to 100 g, and the double-head AGD-100 fills two pouches at once. You can pick electric (1 KW) or pneumatic (500 W) drive and a straight or pulling frame. Speed is about 10 to 25 bags a minute, depending on the version. It suits masala-size portions, seeds, dry fruits and small components.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Pouch Packaging Machine - 500 Series (AGS-500, AGD-500)</h4>
            <p className="siddhi-p">
              Step up to this series when your packs reach 250 g or 500 g. The single head fills 5 to 500 g, with a film width up to 340 mm and a sealing length up to 270 mm. Speed ranges from 5 to 18 bags a minute on single-head models, and up to 25 on the double head. Rice, grains, coffee beans and nuts pack well here.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Pouch Packing Machines - 1000 Series (AGS-1000, AGS-1000D)</h4>
            <p className="siddhi-p">
              Built for 1 kg retail packs. It fills 100 to 1000 g per head, makes centre-sealed pouches and takes film up to 420 mm wide. Output is 6 to 18 bags a minute, depending on drive and head count. A mill or grain trader packing atta, rice or pulses for shops will find this series a steady, practical fit.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Pouch Packaging Machines - 5000 Series (AGS-5000P)</h4>
            <p className="siddhi-p">
              This is our largest model, made for bulk bags. It fills 100 to 5000 g, runs on pneumatic power at 0.5 to 0.7 MPa and handles film up to 550 mm wide. Speed is 5 to 12 bags a minute, depending on the product, and it works with a conveyor. Choose it if you sell 5 kg packs to wholesalers or institutional buyers.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Four Head Pouch Packing Machines (AGF-100, AGF-1000)</h4>
            <p className="siddhi-p">
              Four filling heads work together on one machine. The AGF-100 fills 1 to 100 g per head at 25 to 40 bags a minute. The AGF-1000 fills 100 to 1000 g per head at 25 to 35 bags a minute. Both are pneumatic. This series suits packers with high daily volumes who want more output without adding a second machine.
            </p>
          </div>

          <p className="siddhi-p">
            <strong>How to choose:</strong> Start with your pack weight, then your daily target. Small packs at modest volume suit the 100 Series. Retail packs of 500 g to 1 kg suit the 500 or 1000 Series. Bulk packs suit the 5000 Series, and very high volume suits the four-head models.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> This is a general market comparison, not a company offer. Some packers use multihead weigher systems for light, bulky snacks. Others use rotary machines that fill ready-made pouches, which suits zipper or stand-up pouches. Both cost more than the form fill seal machines we build. Our machines are made for non-sticky solid particles and powders.
          </p>

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>
          <h4 className="siddhi-h4">Installation steps</h4>
          <ul className="siddhi-list">
            <li>Place the machine on a level, firm floor with free space around it for film loading and servicing.</li>
            <li>Connect a 220V, 50Hz supply. For pneumatic models, connect clean, dry compressed air within the stated pressure range.</li>
            <li>Fit the bag former that matches your film width and pouch size, then load the film roll.</li>
            <li>Run a few test cycles, check the weight and seal quality, and adjust the settings before starting production.</li>
          </ul>

          <h4 className="siddhi-h4">Maintenance tips</h4>
          <ul className="siddhi-list">
            <li>Wipe the filling area and sealing jaws after every shift so product residue does not build up.</li>
            <li>Check film tension, sealing temperature and the air supply regularly. Humid monsoon weeks can affect film and seals, so watch your pouches more closely in that period.</li>
            <li>Keep a record of weight checks, so any drift is caught early.</li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off the power and release the air pressure before cleaning or changing the bag former, and keep hands clear of the sealing jaws while the machine is running.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Ready to move from hand packing to an automatic line? Tell us your product, pouch size and daily output, and our team will suggest the right series and share the details.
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

          {/* Why Choose Automatic Pouch Packing Machines From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Automatic Pouch Packing Machines From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            Buying a packing machine is a long-term decision, so it pays to know what you&#39;re getting. Here&#39;s why Maharashtra businesses come to us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Made in Pune:</strong> We manufacture our machines at our base in Pune, so you deal directly with the people who build them and can ask about the machine, the pouch and the product in one conversation.
            </li>
            <li>
              <strong>A Series for Every Output:</strong> The 100, 500, 1000 and 5000 Series and the Four Head Series give you a clear path from a small start-up line to a larger, higher-speed set-up.
            </li>
            <li>
              <strong>Tailored to Your Product:</strong> Machines can be customized to your exact production needs, from the pouch style to the filling range, instead of forcing your product to fit a standard set-up.
            </li>
            <li>
              <strong>Support After Delivery:</strong> A dedicated team handles installation guidance, training and after-sales support, so the machine keeps running long after it has been delivered.
            </li>
            <li>
              <strong>Factory-Direct Pricing:</strong> Buying directly from the manufacturer means fewer layers between you and the machine, which keeps pricing straightforward and conversations simple.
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
            <h4 className="siddhi-h4">Consistent Pack Weights:</h4>
            <p className="siddhi-p">
              Accurate dosing means every pouch holds the same amount, which builds trust with customers and cuts wasted product from over-filling.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Faster, Steadier Output:</h4>
            <p className="siddhi-p">
              An automatic line runs at a steady pace, so you can plan production, meet deadlines and serve larger orders without adding more hands.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Fewer Hands, Lower Costs:</h4>
            <p className="siddhi-p">
              Automating filling and sealing frees your team for other jobs and reduces the labour needed for repetitive packing, which helps over the long term.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">A Neater, Cleaner Pack:</h4>
            <p className="siddhi-p">
              Machine-sealed pouches look uniform and hold up better in transit and on the shelf, giving your product a more professional finish.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Room to Grow:</h4>
            <p className="siddhi-p">
              Because larger series are available, you can start with a smaller machine and move up as demand rises, without changing your supplier or your packing process.
            </p>
          </div>

          {/* Automatic Pouch Packing Machine Supplier in Maharashtra */}
          <h3 className="siddhi-h3">
            Automatic Pouch Packing Machine Supplier in Maharashtra
          </h3>
          <p className="siddhi-p">
            Bhawani Machines supplies automatic pouch packing machines to food businesses, traders and manufacturers across Maharashtra from our base in Pune. We build what we sell, so we can tell you plainly which series suits your product, pouch size and output. Our packaging range also covers filling machines, flow wrap and vacuum packaging, sealers and coding equipment, so a whole line can come from one supplier with one point of contact for support.
          </p>

          {/* Automatic Pouch Packing Machine Trader in Maharashtra */}
          <h3 className="siddhi-h3">
            Automatic Pouch Packing Machine Trader in Maharashtra
          </h3>
          <p className="siddhi-p">
            Looking to buy an automatic pouch packing machine in Maharashtra? We handle orders for new packing lines and for businesses upgrading existing ones. Tell us your product, the pouch size and the output you need, and we&#39;ll go through the right model, pricing and availability with you. You can reach us on +91 7038300451 or at info@bhawanimachines.com, and our team will help you choose the right machine.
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
