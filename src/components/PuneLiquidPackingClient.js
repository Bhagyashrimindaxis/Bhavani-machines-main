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
    q: 'Do you make liquid filling machines in Pune?',
    a: 'Yes. We build the LT Series in Pune and supply to businesses in the city and nearby areas.'
  },
  {
    q: 'Which model should I pick, LT-130 or LT-130D?',
    a: 'The LT-130 has a single head and fills one container at a time. The LT-130D has a double head and fills two together, giving roughly twice the output. If you are just starting, the single head is often enough.'
  },
  {
    q: 'What liquids can it fill?',
    a: 'Thin liquids such as water, milk, juice, sanitizer, alcohol, syrups and oils are all suitable.'
  },
  {
    q: 'What fill volumes can I set?',
    a: 'Anywhere from 5 ml up to 3500 ml. You set the filling speed and time on the digital panel.'
  },
  {
    q: 'Do you help with installation and training?',
    a: 'Yes. Our team gives installation guidance and operator training, and stays available for service after delivery.'
  }
];

export default function PuneLiquidPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="product-page pune-liquid-packing-page">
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
              fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)',
              textAlign: 'center',
              marginBottom: '1.5rem',
              paddingBottom: '0.75rem',
              borderBottom: '2px solid #f1f5f9',
              color: '#0f172a'
            }}
          >
            Liquid Packing Machine Manufacturer in <span style={{ color: '#d31224' }}>Pune</span>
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
              <div
                className="siddhi-thumbs-row"
                style={{ gridTemplateColumns: `repeat(${machineImages.length}, minmax(0, 1fr))` }}
              >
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

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.9rem' }}>
                <a
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Liquid%20Packing%20Machine%20in%20Pune."
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem',
                    background: '#25d366',
                    color: '#ffffff',
                    padding: '0.68rem 0.9rem',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    textDecoration: 'none',
                    boxShadow: '0 4px 12px rgba(37, 211, 102, 0.25)'
                  }}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.453 3.484 1.328 5.016L2 22l5.156-1.359c1.484.813 3.156 1.25 4.875 1.25 5.516 0 9.969-4.453 9.969-9.969C22 6.453 17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2.016 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.625-.391.828-.391.203 0 .422.016.609.016.203 0 .453-.078.703.531.266.641.891 2.188.969 2.344.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.531-.156.156-.328.328-.141.656.188.328.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.625 1.609.328.156.516.125.703-.094.188-.219.813-.953 1.031-1.281.219-.328.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
                  </svg>
                  WhatsApp Now
                </a>
                <Link
                  href="/contact"
                  style={{
                    flex: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem',
                    background: 'var(--primary-color, #d31224)',
                    color: '#ffffff',
                    padding: '0.68rem 0.9rem',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    textDecoration: 'none',
                    boxShadow: '0 4px 12px rgba(211, 18, 36, 0.25)'
                  }}
                >
                  Send Enquiry
                </Link>
              </div>
            </div>

            <div>
              <p className="siddhi-p">
                Bhawani Machines is a trusted liquid packaging machine manufacturer and supplier in Pune. We build digital and pneumatic liquid filling machines at our own workshop on Katraj-Narhe Road. We are also a supplier, exporter, dealer, distributor and trader, so one team looks after your enquiry from the first call to delivery. Our machines fill bottles, cans and jars with water, milk, juice, edible oil, sanitizer, syrup, honey and cosmetic lotion.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Why switch from hand filling? Every bottle gets the same volume, spills drop, and one operator can keep the line moving all shift. Food, dairy, cosmetic and chemical units use our machines, and Pune buyers choose us because the people who build them also advise on nozzle, volume and set-up. Tell us your liquid and bottle size, and we will suggest a model. Call us today for a quote.
              </p>
            </div>
          </div>

          {/* Liquid Packaging Machine Dealer, Distributor in Pune */}
          <h2 className="siddhi-h3">
            Liquid Packaging Machine Dealer, Distributor in Pune
          </h2>
          <p className="siddhi-p">
            Looking for a liquid Filling machine dealer or distributor in Pune? Talk to us directly and skip the middleman. Juice and water units, oil packers, sanitizer and soap makers, and cosmetic startups are welcome to get in touch, and so are food and beverage units near Chakan, Talegaon and Bhosari. We can also add cap sealing, labelling and coding equipment, so your bottling line comes from one source. Share your liquid, bottle sizes and daily target, and we will plan the set-up together.
          </p>

          {/* What Is a Liquid Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Liquid Packing Machine?
          </h3>
          <p className="siddhi-p">
            It is a machine that fills a fixed quantity of liquid into a bottle, can or container. You choose the volume on the panel, place the container under the nozzle, and the machine measures it for you.
          </p>
          <p className="siddhi-p">
            Our LT Series is built for thin, free-flowing liquids such as water, milk, juice and sanitizer. A digital panel controls the filling speed and time, and an anti-drip function stops the nozzle from leaking after each fill.
          </p>

          {/* Types of Liquid Pouch Packing Machines */}
          <h3 className="siddhi-h3">
            Types of Liquid Pouch Packing Machines
          </h3>
          <p className="siddhi-p">
            Our liquid machines fall into three groups. Digital fillers suit thin liquids, pneumatic piston fillers suit oils and creamier products, and double nozzle machines raise output. Here is the range, starting with the smallest.
          </p>

          <h4 className="siddhi-h4">
            Single Head Digital Liquid Packaging Machine (LT-130)
          </h4>
          <p className="siddhi-p">
            The LT-130 fills 5 to 3500 ml from one nozzle, with a digital panel for filling speed and time. It runs on 30 W, has an anti-drip function, a repeat error under 0.5% and a maximum flow of 3.2 L/min. It weighs 5 kg. Choose it for juice, milk, water or sanitizer in a new unit.
          </p>

          <h4 className="siddhi-h4">
            Double Head Digital Liquid Filling Machines (LT-130D)
          </h4>
          <p className="siddhi-p">
            The LT-130D fills two containers at once, each from 5 to 3500 ml, at 3.2 L/min per head. It draws 60 W and weighs 7 kg. It suits a packaged-water or dairy unit that fills 500 ml and 1 L bottles and has outgrown a single nozzle.
          </p>

          <h4 className="siddhi-h4">
            Pepsi Pouch Packaging Machines
          </h4>
          <p className="siddhi-p">
            These machines are designed to manage carbonation, package tamper-proof, secure goods for efficient delivery, and package carbonated drinks like Pepsi into pouches using Pepsi Pouch Packing Machines.
          </p>

          <h4 className="siddhi-h4">
            Edible Oil Pouch Packaging Machine
          </h4>
          <p className="siddhi-p">
            The purpose of the edible oil pouch packaging machine is to fill and seal pouches with edible oils to preserve the freshness and quality of the product and avoid contamination.
          </p>

          <h4 className="siddhi-h4">
            Buttermilk Packing Machine
          </h4>
          <p className="siddhi-p">
            This machine packs buttermilk into bottles or pouches with efficiency, managing the liquid&apos;s consistency and making sure the closure is correct to preserve freshness.
          </p>

          <p className="siddhi-p">
            <strong>How to choose:</strong> Start with your liquid. For thin liquids like water, milk, juice and sanitizer, the digital LT series is the simplest. For oil, cream and honey, pick a pneumatic G1WY. For two bottles at a time, move to a double nozzle machine, and choose the G2WG if you also fill pastes.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> Large bottling plants often use gravity or overflow fillers on rotary monoblock lines that fill, cap and convey at high speed. They suit very large volumes but need much more space, investment and trained staff. For most small and mid-size Pune units, a compact filler is the practical starting point.
          </p>

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>

          <h4 className="siddhi-h4">
            Installation steps
          </h4>
          <ul className="siddhi-list">
            <li>
              Place the machine on a stable, level table or floor near a 220 V, 50 Hz supply. For pneumatic models, arrange clean compressed air at 0.4 to 0.6 MPa.
            </li>
            <li>
              Connect the suction hose to your product tank and fit the nozzle that matches the bottle neck. On the LT series, keep the tank within the 2 m suction limit.
            </li>
            <li>
              Set the fill volume. On digital models, also set the speed and filling time. On pneumatic models, adjust the piston feed speed.
            </li>
            <li>
              Run a test filled with water first to clear the air, then with your own liquid. Check the volume in a measuring jar and adjust before you start production.
            </li>
          </ul>

          <h4 className="siddhi-h4">
            Maintenance tips
          </h4>
          <ul className="siddhi-list">
            <li>
              Flush the hose and nozzle with clean water after every shift and every product change, so milk or juice residue does not sour inside.
            </li>
            <li>
              In Pune&apos;s cooler winter mornings, oils and honey turn thicker and flow slowly. Lower the speed or warm the liquid slightly to keep fills steady.
            </li>
            <li>
              Check hoses, seals and nozzles for wear or leaks, and keep moisture out of the compressed air line on pneumatic models.
            </li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Switch off the power and release air pressure before cleaning or changing the nozzle. Wipe spills quickly to avoid slips, and keep alcohol-based sanitizer away from heat and flames.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Ready to stop filling bottles by hand? Tell us your liquid, bottle size and daily quantity, and we will suggest a model and send you a quote. We deliver from our Pune workshop, and export enquiries are welcome too.
          </p>
          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '1.15rem 1.35rem', marginBottom: '1.5rem' }}>
            <ul className="siddhi-list" style={{ marginBottom: '0.85rem' }}>
              <li><strong>Phone:</strong> <a href="tel:+917038300451" style={{ color: '#d31224', fontWeight: 600 }}>+91 7038300451</a></li>
              <li><strong>WhatsApp:</strong> <a href="https://wa.me/917517950451" target="_blank" rel="noopener noreferrer" style={{ color: '#d31224', fontWeight: 600 }}>+91 7517950451</a></li>
              <li><strong>Email:</strong> <a href="mailto:info@bhawanimachines.com" style={{ color: '#d31224', fontWeight: 600 }}>info@bhawanimachines.com</a></li>
              <li><strong>Address:</strong> Ambegaon Bk., Dalvinagar, Katraj-Narhe Road, Pune – 411046</li>
            </ul>
            <Link
              href="/contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--primary-color, #d31224)',
                color: '#ffffff',
                padding: '0.6rem 1.25rem',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.9rem',
                textDecoration: 'none'
              }}
            >
              Contact Us
            </Link>
          </div>

          {/* Why Choose Liquid Packing Machines From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Liquid Packing Machines From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            A filling machine sits at the heart of your line, so it helps to know who is behind it. Here is what Pune buyers like about us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Made in Pune:</strong> You can visit us, see the machine fill a bottle and talk to the team that builds it. Questions about your liquid and bottle get a proper answer.
            </li>
            <li>
              <strong>Start Small, Add Later:</strong> The LT-130 has one filling head and the LT-130D has two, so you can begin with one head and add capacity when you need it.
            </li>
            <li>
              <strong>From Sample Bottles to Family Packs:</strong> Both models fill 5 ml to 3500 ml, so a small trial bottle and a large pack can be filled on the same machine.
            </li>
            <li>
              <strong>Accurate Fills:</strong> Repeat error stays below 0.5%, so your bottles come out close to the same volume each time.
            </li>
            <li>
              <strong>Help Close By:</strong> Installation guidance, operator training and service come from our own team, and being in the same city makes it easier for us to reach you.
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
              Fruit juices and ready-to-drink beverages can be filled in set volumes. The anti-drip nozzle keeps bottlenecks clean, which saves wiping before capping.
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

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">New brands and startups:</h4>
            <p className="siddhi-p">
              If you’re launching your first liquid product, a compact machine lets you fill properly from day one. You get even bottles without a big factory setup.
            </p>
          </div>

          <p className="siddhi-p" style={{ marginTop: '0.5rem', marginBottom: '1.5rem', fontStyle: 'italic', color: '#64748b' }}>
            It’s a useful machine across many trades, and it pays off most where volumes are growing.
          </p>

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
          </div>

          <p className="siddhi-p" style={{ marginBottom: '1.5rem', fontWeight: 500, color: '#071b2f' }}>
            All of this adds up to a machine that’s simple to run and doesn’t need constant attention.
          </p>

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
          </div>

          <p className="siddhi-p" style={{ marginBottom: '1.5rem', fontWeight: 600, color: '#d31224' }}>
            For most buyers the biggest change is simple: filling stops being the slowest part of the business.
          </p>

          {/* Liquid Packing Machine Supplier in Pune */}
          <h3 className="siddhi-h3">
            Liquid Packing Machine Supplier in Pune
          </h3>
          <p className="siddhi-p">
            If you run a juice unit, a dairy, a water plant, a sanitizer or oil business, or you are starting a new liquid brand in Pune, we can supply the right filling machine from our own base here. Tell us what you fill, the bottle sizes you use and how many bottles you need in a day, and we will suggest the model that fits. We also help with delivery, installation and operator training, and we stay in touch for service once the machine is running.
          </p>

          {/* Liquid Packing Machine Trader in Pune */}
          <h3 className="siddhi-h3">
            Liquid Packing Machine Trader in Pune
          </h3>
          <p className="siddhi-p">
            Filling is just one step in a bottling line. After the liquid goes in, you will probably need a capper, a sealer, a labelling machine, a conveyor or a date coder. As a trader, we can help you get all of this from one place, from cap sealers and induction sealers to bottle labelling machines and coding printers. New plant owners, resellers and packaging consultants in Pune are welcome to ask. Call <a href="tel:+917038300451" style={{ color: '#d31224', fontWeight: 600 }}>+91 7038300451</a> or write to <a href="mailto:info@bhawanimachines.com" style={{ color: '#d31224', fontWeight: 600 }}>info@bhawanimachines.com</a>. You are also welcome to visit us in Pune.
          </p>

          {/* Frequently Asked Questions */}
          <h3 className="siddhi-h3" style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <span style={{ display: 'inline-block', width: '4px', height: '1.25rem', background: '#d31224', borderRadius: '2px' }} />
            Frequently Asked Questions – FAQ
          </h3>

          <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="siddhi-faq-item"
                  style={{
                    marginBottom: 0,
                    padding: 0,
                    borderColor: isOpen ? '#d31224' : '#e2e8f0',
                    background: isOpen ? '#ffffff' : '#f8fafc',
                    transition: 'border-color 0.2s ease, background 0.2s ease'
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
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
                      fontSize: '0.97rem',
                      fontWeight: 700,
                      color: '#0f172a'
                    }}
                  >
                    <span>{idx + 1}. {faq.q}</span>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#d31224"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease'
                      }}
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 1.25rem 1rem 1.25rem' }}>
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
