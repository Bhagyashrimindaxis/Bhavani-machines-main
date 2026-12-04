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

export default function PuneLiquidPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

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
            {/* Centered H1 */}
            <h1 className="location-hero-title">
              Liquid Packing Machine Manufacturer in <span className="location-highlight">Pune</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <main className="siddhi-layout-main">
        <div className="siddhi-card">
          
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
            </div>

            <div>
              <h2 className="siddhi-h2">
                Liquid Packing Machine in Pune
              </h2>
              <p className="siddhi-p">
                Anyone who has filled bottles by hand knows how the day goes. One bottle comes out a little short, the next one overflows, and by lunchtime the table is sticky and the floor needs a wipe. When orders grow, this routine eats up both time and money.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhawani Machines builds packaging machines right here in Pune, and our Digital Liquid Filling Machine is made for this exact job. It comes in two models, a single head and a double head, and fills anything from 5 ml up to 3500 ml. Set the volume once, and fill bottle after bottle without the mess.
              </p>
            </div>
          </div>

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
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. Do you make liquid filling machines in Pune?
              </h4>
              <p className="siddhi-faq-a">
                Yes. We build the LT Series in Pune and supply to businesses in the city and nearby areas.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. Which model should I pick, LT-130 or LT-130D?
              </h4>
              <p className="siddhi-faq-a">
                The LT-130 has a single head and fills one container at a time. The LT-130D has a double head and fills two together, giving roughly twice the output. If you are just starting, the single head is often enough.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. What liquids can it fill?
              </h4>
              <p className="siddhi-faq-a">
                Thin liquids such as water, milk, juice, sanitizer, alcohol, syrups and oils are all suitable.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. What fill volumes can I set?
              </h4>
              <p className="siddhi-faq-a">
                Anywhere from 5 ml up to 3500 ml. You set the filling speed and time on the digital panel.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. Do you help with installation and training?
              </h4>
              <p className="siddhi-faq-a">
                Yes. Our team gives installation guidance and operator training, and stays available for service after delivery.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
