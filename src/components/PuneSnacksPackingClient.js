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
    q: '1. Do you supply snacks packing machines in Pune?',
    a: 'Yes. We make them in Pune and supply them to snack makers in the city and nearby areas, with installation help and after-sales service from our own team.',
  },
  {
    q: '2. What snacks can I pack?',
    a: 'Pouch packing machines handle snacks, nuts, seeds, pulses and dry fruits, while flow wrap machines suit biscuits, bakery items and chocolates. Tell us your product and we will confirm the best fit.',
  },
  {
    q: '3. Which pouch sealing styles do you have?',
    a: 'Center sealing, side sealing and four-side sealing are available on pouch packing models. The right one depends on how you want your finished pack to look.',
  },
  {
    q: '4. How fast does the machine run?',
    a: 'It depends on the model and the product. Multi-head pouch packing machines are listed at 20 to 60 pouches per minute, and flow wrap models can run faster for suitable products.',
  },
  {
    q: '5. Can I see a machine before I buy it?',
    a: 'Yes. Please call us before you visit, so we can arrange a demo that suits your product.',
  },
];

export default function PuneSnacksPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="product-page pune-snacks-packing-page">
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
            Snacks Packing Machine Manufacturer in Pune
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
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Snacks%20Packing%20Machine%20in%20Pune."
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
                Bhawani Machines is a trusted snacks packing machine manufacturer and supplier in Pune. We build Namkeen pouch packing machines and flow wrap machines at our factory on Katraj-Narhe Road. We work as a manufacturer, supplier, exporter, so one team can handle your chips packing machine, namkeen packing machine or bakery wrapping line. Our machines serve namkeen makers, chips and wafer units, dry fruit packers and bakeries.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Hand packing is slow and uneven. A machine gives every pouch the same weight and the same seal, and it keeps your line moving when festival orders pile up. Because we build and service the machines ourselves, advice and spares are one call away. Tell us your product, pouch size and daily target, and we will suggest the right model.
              </p>
            </div>
          </div>

          <h2 className="siddhi-h3">
            Snacks Packaging Machine Dealer, Distributor in Pune
          </h2>
          <p className="siddhi-p">
            Many buyers in Pune do not want to chase three or four vendors. As a dealer and distributor, we supply snacks packing machines along with the equipment a line needs, such as sealers, conveyors and coding machines. Units in Hadapsar, Bhosari, Chakan, Ranjangaon and the wider Pune district can be bought from one source, with delivery from our Pune factory. Distributors and new start-ups who want to add packing machines to their catalogue are welcome to discuss terms with us.
          </p>

          {/* What Is a Snacks Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Snacks Packing Machine?
          </h3>
          <p className="siddhi-p">
            It is a machine that takes a measured amount of snacks, puts it into a pouch or wrapper and seals it, so you don’t have to weigh, fill and seal each pack by hand. Pouch packing machines make the bag from a roll of film, fill it, seal it and cut it in one cycle. Flow wrap machines are better for solid items like biscuits and bakery snacks, wrapping each piece or stack on its own.
          </p>

          {/* Types of Snacks Packaging Machine We Offer */}
          <h3 className="siddhi-h3">
            Types of Snacks Packaging Machine We Offer
          </h3>
          <p className="siddhi-p">
            Our range starts with small pouch packers for 100 g packs. It goes up to a bulk machine for 5 kg bags, plus a fast flow wrap machine for biscuits and bakery items. Choose by pack weight first, then by speed.
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Automatic Pouch Packing Machine (100 Series)</h4>
            <p className="siddhi-p">
              The AGS-100 fills 1 to 100 g at about 10 to 25 bags a minute, depending on the version, and the AGD-100 fills two pouches at once. You can choose electric or pneumatic drive. It suits small trial packs of nuts, seeds and dry fruits for a new snack brand.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Automatic Wafers Pouch Filling Machine (500 Series)</h4>
            <p className="siddhi-p">
              The AGS-500 fills 5 to 500 g and takes film up to 340 mm wide. Single-head versions run at 5 to 18 bags a minute. Choose it for 200 g and 500 g retail packs of roasted nuts, seeds and dry snack mixes sold through shops.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Automatic Snacks Pouch Packing Machine (1000 Series)</h4>
            <p className="siddhi-p">
              Built for family packs, the AGS-1000 fills 100 to 1000 g with centre-sealed pouches on film up to 420 mm wide. Output is 6 to 18 bags a minute. A snack maker moving from 250 g to 1 kg pouches will find it a natural next step.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Automatic Namkeen Pouch Packing Machine (5000 Series)</h4>
            <p className="siddhi-p">
              The AGS-5000P is the largest in our range. It fills 100 to 5000 g, runs on pneumatic power and works with a conveyor at 5 to 12 bags a minute. Choose it for bulk bags of dry snack mixes sold to wholesalers and caterers.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Four Head Chips Pouch Packing Machine (AGF Series)</h4>
            <p className="siddhi-p">
              Four filling heads make this our fastest pouch machine. The AGF-100 fills 1 to 100 g per head at 25 to 40 bags a minute, and the AGF-1000 fills 100 to 1000 g per head at 25 to 35 bags a minute. Both are pneumatic. Choose it when daily volumes outgrow a single-head machine.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flow Wrap Machine (BG350DAN)</h4>
            <p className="siddhi-p">
              This servo machine wraps individual solid pieces at 40 to 230 packs a minute. It has three-servo cutting, touchscreen control, memory for 99 product sizes and cutting accuracy within 2 mm. It handles products up to 60 mm high. Choose it for biscuits, cookies, bars and wrapped chocolates.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flow Wrap Machine (BG350XDAN)</h4>
            <p className="siddhi-p">
              The BG350XDAN is the second model in the BG350 series. It uses an auto sensor and is rated at 25 m a minute, with a minimum bag length of 90 mm on the double knife. Its frame is lower than the BG350DAN, at 1100 mm. Choose it when workshop height is tight.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Floor Standing Particle Filler for Chips (GF-C1000 Series)</h4>
            <p className="siddhi-p">
              This is a semi-automatic option for light, bulky products. The GF-C1000 has a 35 x 55 x 39 cm hopper, a 300 W drive and a 50 to 5000 g range at 5 to 15 bags a minute. The site lists it for chips. Choose it for a small chip unit that is not ready for a full automatic line.
            </p>
          </div>

          <p className="siddhi-p">
            <strong>How to choose:</strong> Match the machine to the snack. Loose nuts and dry mixes suit the pouch series. Packs of chips or puffed snacks may suit the GF-C1000, since they need a large hopper. Solid pieces like biscuits suit flow wrap. For fragile or oily snacks, send us a sample, and we will confirm the right filling method.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> This is a general comparison, not a company offer. Large snack factories often use vertical form-fill-seal machines with multihead weighers, sometimes with nitrogen flushing to keep chips fresh. They suit very high volumes and cost far more. Some brands also use rotary machines for ready-made stand-up pouches. The machines above are a practical fit for small and mid-size units.
          </p>

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>
          <h4 className="siddhi-h4">Installation steps</h4>
          <ul className="siddhi-list">
            <li>Place the machine on a flat, level floor close to a 220 V, 50 Hz supply with proper earthing. Leave space to load film and move finished pouches.</li>
            <li>For pneumatic models, connect clean, dry compressed air at the pressure in the machine&#39;s specification.</li>
            <li>Fit the film roll and the bag former that matches your pouch width. Then set pack length, speed and seal temperature on the controller.</li>
            <li>Run a few empty pouches, then test with your snack. Weigh sample packs on a scale and adjust until they match the label.</li>
          </ul>

          <h4 className="siddhi-h4">Maintenance tips</h4>
          <ul className="siddhi-list">
            <li>Clean product-contact parts after every shift. Oil and crumbs from fried snacks build up fast and affect seal quality.</li>
            <li>Check the sealing jaws and moving parts regularly, and lubricate them as per the manual. During Pune&#39;s humid monsoon months, keep film rolls dry so seals stay clean.</li>
            <li>Keep a small set of common spares at the plant so a minor fault does not stop production.</li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off the power and air supply before cleaning or clearing a jam. Keep hands away from the sealing jaws, and allow only trained operators to run the machine.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Looking for a snacks packing machine supplier in Pune? Send us your product, pouch size and expected output. We will reply with a suitable model and a quote.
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

          {/* Why Choose Snacks Packing Machine From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Snacks Packing Machine From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            A packing machine is a serious purchase, and most snack makers in Pune want to be sure before they spend. Here is what we offer:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Built in Pune, Close to You:</strong> Our machines are made here in the city. You can talk to the team, see the machines and ask about your product directly.
            </li>
            <li>
              <strong>The Right Machine for Your Snack:</strong> Pouch packing and flow wrap options are both available, so we can suggest the style that suits your product and the way you want it to look on the shelf.
            </li>
            <li>
              <strong>Made to Match Your Pack:</strong> If your pack size, product or production target is unusual, tell us. We will discuss a machine built around it.
            </li>
            <li>
              <strong>Help That Doesn’t Take Days:</strong> Installation help and service after delivery come from our own team. Being in the same city means a problem gets attention sooner.
            </li>
            <li>
              <strong>Straight From the Manufacturer:</strong> You deal directly with us, which keeps pricing clear and answers quick.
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
              Namkeen makers pack many varieties in different pouch sizes. A machine with adjustable bag formers makes that switching simpler.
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
            <h4 className="siddhi-h4">Every Pack Matches Its Label:</h4>
            <p className="siddhi-p">
              When each pouch holds what is printed on it, your customers trust you more and you don’t lose money on overfilling.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Handle Bigger Orders Calmly:</h4>
            <p className="siddhi-p">
              A machine that works at a steady pace lets you take larger orders without adding workers or extending shifts.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Packs That Stand Out:</h4>
            <p className="siddhi-p">
              Clean, even seals make your snacks look better next to the competition, which matters a lot on a crowded shelf.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Less Wastage:</h4>
            <p className="siddhi-p">
              Fewer spills, fewer torn pouches and less product thrown away at the end of the day.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Cleaner Packing:</h4>
            <p className="siddhi-p">
              With less hand contact, your product stays cleaner, which is good for your brand and your customers.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Launch New Packs Easily:</h4>
            <p className="siddhi-p">
              A machine that handles several pouch sizes lets you introduce new packs without setting up a whole new line.
            </p>
          </div>

          {/* Snacks Packing Machine Supplier in Pune */}
          <h3 className="siddhi-h3">
            Snacks Packing Machine Supplier in Pune
          </h3>
          <p className="siddhi-p">
            Whether you run a small snack unit at home, a namkeen business or a growing factory in or around Pune, we can supply the right packing machine from our own base here. Starting a new unit or replacing an old machine? Tell us your product, pack size and how much you want to produce, and we will help you shortlist the right model. Please check delivery and installation timelines with our team when you enquire.
          </p>

          {/* Snacks Packing Machine Trader in Pune */}
          <h3 className="siddhi-h3">
            Snacks Packing Machine Trader in Pune
          </h3>
          <p className="siddhi-p">
            We are also a trader, so if you need packing equipment such as pouch packing machines or sealing equipment, we can arrange it and supply it on time. Snack makers, distributors and new start-ups in Pune are all welcome to get in touch. Speaking to one supplier for your complete line also helps avoid mismatched machines. To enquire, share your product, pouch size and expected output, and our team will guide you through the options. Call <a href="tel:+917038300451" style={{ color: '#d31224', fontWeight: 600 }}>+91 7038300451</a> or write to <a href="mailto:info@bhawanimachines.com" style={{ color: '#d31224', fontWeight: 600 }}>info@bhawanimachines.com</a>. You are also welcome to visit us in Pune.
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
