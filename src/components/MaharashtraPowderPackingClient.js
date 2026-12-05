'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const machineImages = [
  {
    id: 'apf-powder',
    src: '/images/automatic-pouch-powder-apf.webp',
    alt: 'Automatic Vertical Form-Fill-Seal Powder Packing Machine APF Series',
    name: 'APF Series'
  },
  {
    id: 'vpf-1000',
    src: '/images/powder-filling-vpf-1000.webp',
    alt: 'Floor Standing Servo Auger Powder Filling Machine VPF-1000',
    name: 'VPF-1000 Auger'
  },
  {
    id: 'tpf-300',
    src: '/images/powder-filling-tpf-300.webp',
    alt: 'Tabletop Precision Powder Filling Machine TPF-300',
    name: 'TPF-300 Tabletop'
  },
  {
    id: 'apf-1000',
    src: '/images/automatic-pouch-ags-1000.webp',
    alt: 'High Capacity Powder Pouch Packing Machine APF-1000',
    name: 'APF-1000'
  }
];

const faqs = [
  {
    q: '1. What does a powder packing machine do?',
    a: 'It fills a set amount of powder into a pouch and seals it automatically, so you don\u2019t have to weigh and seal each pack by hand.',
  },
  {
    q: '2. Which powder packing machines does Bhavani Machines offer?',
    a: 'We offer the APF Series in three models: APF-100, APF-250 and APF-1000.',
  },
  {
    q: '3. What kinds of powder can it pack?',
    a: 'Spices, flour, milk powder, cocoa powder, chemical powder and paint powder are all suitable.',
  },
  {
    q: '4. What pack sizes can I get?',
    a: 'Depending on the model, anywhere from 3 g up to 1000 g. You can also adjust the pack weight and bag length.',
  },
  {
    q: '5. Where can I buy a powder packing machine in Maharashtra?',
    a: 'You can get one from Bhavani Machines in Pune. Reach out to the team for pricing, availability and delivery details.',
  },
];

export default function MaharashtraPowderPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="product-page maharashtra-powder-packing-page">
      {/* Hero Section */}
      <section className="location-hero-section">
        <div className="container">
          {/* Breadcrumbs - Left Top Corner */}
          <nav className="location-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: '#fff', fontWeight: '600' }}>Powder Packing Machine</span>
          </nav>

          <div className="location-hero-inner">
            <p className="location-hero-title">
              Powder Packing Machine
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
            Powder Packing Machine Manufacturer in Maharashtra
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
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Powder%20Packing%20Machine%20in%20Maharashtra."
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
                Bhawani Machines is a trusted powder packing machines manufacturer and supplier in Maharashtra, building auger powder filling machines and automatic powder pouch packing machines at our Pune factory. We work as manufacturer, supplier and trader, so one team handles your enquiry, delivery and support. Masala makers, flour mills, milk powder and cocoa packers, and chemical suppliers use our machines to fill and seal powder without hand scooping.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                An auger-based masala packing machine beats hand packing in three ways. The screw releases a set dose with every turn, so pack weight stays steady. Dust stays low, which keeps the floor and your staff cleaner. And the pouch is formed, filled and sealed in one cycle. You also deal with the people who build the machine. Send us your powder and pack size, and we will suggest a model.
              </p>
            </div>
          </div>

          <h2 className="siddhi-h3">
            Powder Packaging Machine Dealer, Distributor in Maharashtra
          </h2>
          <p className="siddhi-p">
            Spices Board lists Maharashtra as India&#39;s largest turmeric producer, with chilli clusters in Nandurbar, Buldhana and Nagpur. Chemical units work around Taloja and Tarapur. Buyers in these areas often ask for a dealer or distributor who answers quickly. We supply and deliver from our Pune factory, so your questions go straight to the team that builds the machine. Send your powder, pack size and daily target, and we reply with a short list of models.
          </p>

          {/* What Is a Powder Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Powder Packing Machine?
          </h3>
          <p className="siddhi-p">
            Put simply, it’s a machine that turns loose powder into neat, sealed packs of a fixed weight. You load powder into the hopper, set the pack size, and the machine handles the filling and sealing.
          </p>
          <p className="siddhi-p">
            The APF Series uses an auger screw to push out the powder. Each turn releases a set amount, so the fill stays steady from the first pouch to the thousandth.
          </p>

          {/* Types of Powder Filling Machines */}
          <h3 className="siddhi-h3">
            Types of Powder Filling Machines
          </h3>
          <p className="siddhi-p">
            We offer two kinds: auger fillers that dose the powder, and automatic form-fill-seal machines that also make and seal the pouch. They are listed from smallest to largest.
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Tabletop Auger Powder Filling Machine (TPF-300)</h4>
            <p className="siddhi-p">
              The TPF-300 is a tabletop auger filler with a stepper motor, a 10 L hopper and a 500 W drive. It doses 0.5 to 1000 g at 15 to 25 bags a minute and weighs 60 kg. It suits a spice startup, a herbal blend maker or a small chemical supplier with limited floor space.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Floor Standing Auger Powder Packing Machines (VPF-1000)</h4>
            <p className="siddhi-p">
              The VPF-1000 uses a servo motor, a 25 L hopper and a 1.25 kW drive. It fills 10 to 2000 g at 15 to 30 bags a minute, and the screw size can be customized. It weighs 170 kg. Choose it for bulk masala, baking flour, cosmetic or pharmaceutical powders in larger packs.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Masala Packing Machine</h4>
            <p className="siddhi-p">
              A Masala Packing Machine is designed for accurately filling and packing different types of spice powders into pouches or packets. It helps maintain product quality, ensures consistent filling and improves packaging efficiency.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Milk Powder Packing Machine</h4>
            <p className="siddhi-p">
              A Milk Powder Packing Machine is used for filling and packaging milk powder into pouches, sachets or bags. It provides accurate filling, hygienic packaging and efficient operation for dairy and food processing industries.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flour Packing Machine</h4>
            <p className="siddhi-p">
              A Flour Packing Machine is designed to fill and pack different types of flour, including wheat flour, gram flour and other powdered products. It ensures consistent weight, secure sealing and faster packaging operations.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Detergent Powder Packing Machine</h4>
            <p className="siddhi-p">
              A Detergent Powder Packing Machine is used for accurately filling and packaging detergent powder into different pouch and bag sizes. It offers efficient filling, reliable sealing and consistent packaging for detergent manufacturers.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Turmeric Powder Packing Machine</h4>
            <p className="siddhi-p">
              A Turmeric Powder Packing Machine is specially designed for filling and packaging turmeric powder into pouches, sachets or bags. It helps maintain filling accuracy, minimize product wastage and ensure neat, secure packaging.
            </p>
          </div>

          <p className="siddhi-p">
            <strong>How to choose:</strong> Start with your pack size in grams, then your daily pouch target. Fine powders that float or clump need care, so send a sample and we will confirm the screw and speed. If you want the pouch formed and sealed on the same machine, choose the APF series. If your pack is filled separately, a TPF or VPF filler may be enough.
          </p>

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>
          <h4 className="siddhi-h4">Installation steps</h4>
          <ul className="siddhi-list">
            <li>Place the machine on a level, firm floor with free space for film loading, hopper filling and cleaning.</li>
            <li>Connect a 220 V, 50 Hz supply. For the APF models, connect clean, dry air at the pressure stated for your model.</li>
            <li>Fit the bag former for your pouch width, then set the pack weight, bag length and speed.</li>
            <li>Run test packs and weigh them. Check seal strength and cut position before starting production.</li>
          </ul>

          <h4 className="siddhi-h4">Maintenance tips</h4>
          <ul className="siddhi-list">
            <li>Empty the hopper and wipe the screw at the end of every shift. Clean fully when you change from one spice to another.</li>
            <li>Check the sealing jaws, belts and air supply on a fixed schedule.</li>
            <li>Store film and powder in a dry place, since humid monsoon weeks cause caking and weak seals.</li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off the power and release air pressure before cleaning, and keep hands away from the screw and sealing jaws.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Planning a new packing line, or tired of scooping and weighing by hand? Send us your powder, pack size and daily output, and our team will help you shortlist a model.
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

          {/* Why Choose Powder Packing Machines From Bhavani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Powder Packing Machines From Bhavani Machines?
          </h3>
          <p className="siddhi-p">
            A packing machine stays on your floor for years, so it’s worth knowing who stands behind it. Here’s what buyers usually like about working with us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Three models, one family:</strong> APF-100, APF-250 and APF-1000 cover small sachets up to kilo packs.
            </li>
            <li>
              <strong>Clean filling:</strong> The straight screw design keeps dust down and wastes very little powder.
            </li>
            <li>
              <strong>Adjustable settings:</strong> Pack weight, bag length and speed can all be changed to suit your product.
            </li>
            <li>
              <strong>Swappable bag formers:</strong> Switch the former and you can run a different pouch width.
            </li>
            <li>
              <strong>You deal with the maker:</strong> Questions on models and setup go straight to the team that builds the machine.
            </li>
          </ul>

          {/* Applications of Powder Packing Machines */}
          <h3 className="siddhi-h3">
            Applications of Powder Packing Machines
          </h3>
          <p className="siddhi-p">
            Any business that sells a fine powder in small, fixed packs can use one of these machines. Here are the common cases:
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Spices and masala:</h4>
            <p className="siddhi-p">
              Chilli, turmeric, coriander and mixed masalas pack well, and the weights stay even from batch to batch. Less dust in the air also makes the packing room easier to work in.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Flour and atta:</h4>
            <p className="siddhi-p">
              Small retail packs of flour can be filled quickly and sealed neatly. It’s a practical step up for mills that still pack by hand and want faster, steadier output.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Milk powder and cocoa:</h4>
            <p className="siddhi-p">
              Both are light and easy to spill during filling. Auger dosing keeps them under control and cuts the clean-up needed after each shift.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Chemical powders:</h4>
            <p className="siddhi-p">
              Industrial powders can be packed in set quantities every time. That makes stock counting, labelling and dispatch much simpler for suppliers.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Paint powder:</h4>
            <p className="siddhi-p">
              Dry paint powder is messy and hard to measure by hand. The machine takes over the dosing, so the work area stays cleaner and weights stay accurate.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">New brands and startups:</h4>
            <p className="siddhi-p">
              If you’re launching your first product, a compact machine lets you sell in properly sealed pouches from day one. You get a professional look without setting up a big factory.
            </p>
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              It’s a useful machine in many trades, and it pays off most where volume is growing.
            </p>
          </div>

          {/* Salient Features of Powder Packing Machines */}
          <h3 className="siddhi-h3">
            Salient Features of Powder Packing Machines
          </h3>
          <p className="siddhi-p">
            Here’s what the APF Series offers on the shop floor:
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Auger screw filler:</h4>
            <p className="siddhi-p">
              Powder comes out in measured doses every cycle. This keeps dust and spillage low and saves material that would otherwise be wasted.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Form, fill and seal in one cycle:</h4>
            <p className="siddhi-p">
              The machine makes the pouch from film, fills it and seals it. There’s less handling in between, which keeps the pack cleaner and the process quicker.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Three fill ranges:</h4>
            <p className="siddhi-p">
              APF-100 handles 3 to 100 g, APF-250 handles 5 to 250 g and APF-1000 handles 100 to 1000 g. You can pick the model closest to your usual pack size.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Practical working speed:</h4>
            <p className="siddhi-p">
              Depending on the model, you get roughly 15 to 35 pouches a minute. That suits small and mid-size units that want steady output without a large line.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Easy power needs:</h4>
            <p className="siddhi-p">
              It runs on a 220V, 50Hz supply and uses compressed air. Most workshops can set it up without rewiring or major changes to the floor.
            </p>
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              All of this adds up to a machine that’s simple to run and doesn’t need constant attention.
            </p>
          </div>

          {/* Benefits of Powder Packing Machines */}
          <h3 className="siddhi-h3">
            Benefits of Powder Packing Machines
          </h3>
          <p className="siddhi-p">
            Here’s what changes once you move from hand packing to a machine:
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">Same weight every time:</h4>
            <p className="siddhi-p">
              Customers get what’s printed on the pack. You also stop giving away extra powder in every pouch, which adds up over a month.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">A cleaner floor:</h4>
            <p className="siddhi-p">
              Controlled filling means less dust on the machine, the table and your staff. The packing area stays easier to clean and safer to work in.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">More packs per shift:</h4>
            <p className="siddhi-p">
              The machine keeps a steady pace without breaks. Your team can take on bigger orders without hiring more people.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">A better-looking pack:</h4>
            <p className="siddhi-p">
              Even pouches with tidy seals look more professional on a shop shelf. Buyers and distributors notice the difference straight away.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">Lower cost over time:</h4>
            <p className="siddhi-p">
              You waste less powder and spend less on labour. Those savings build up month after month and help the machine pay for itself.
            </p>
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              For most buyers the biggest change is simple: packing stops being the slowest part of the business.
            </p>
          </div>

          {/* Powder Packing Machine Supplier in Maharashtra */}
          <h3 className="siddhi-h3">
            Powder Packing Machine Supplier in Maharashtra
          </h3>
          <p className="siddhi-p">
            Bhavani Machines supplies powder packing machines to businesses across Maharashtra, from spice and flour units to food and chemical manufacturers. We help you pick the right model, support you through installation and operator training, and stay available for service once the machine is running.
          </p>
          <p className="siddhi-p">
            If you’re thinking about moving from manual to automatic packing, tell us what you pack, the pouch size you need and your daily output. We’ll suggest a model that fits and arrange delivery to your plant.
          </p>

          {/* Powder Packing Machine Trader in Maharashtra */}
          <h3 className="siddhi-h3">
            Powder Packing Machine Trader in Maharashtra
          </h3>
          <p className="siddhi-p">
            Packing rarely stops at one machine. After the pouch is filled, you may need a sealer, a labeller, a conveyor or a date coder. As a trader, Bhavani Machines helps you source all of that in one place, from pouch packers and band sealers to labelling machines and coding printers.
          </p>
          <p className="siddhi-p">
            Resellers, packaging consultants and people setting up a new plant are all welcome to ask. From our base in Pune, we can put together a full set of machines to suit your space and budget.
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
