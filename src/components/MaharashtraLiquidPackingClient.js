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

export default function MaharashtraLiquidPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

  return (
    <div className="product-page maharashtra-liquid-packing-page">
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
              Liquid Packing Machine Manufacturer in <span className="location-highlight">Maharashtra</span>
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
            </div>

            <div>
              <h2 className="siddhi-h2">
                Liquid Packing Machine
              </h2>
              <p className="siddhi-p">
                Filling bottles by hand looks simple until you do it for a full shift. One bottle is a little short, the next one overflows, and the table is sticky by lunchtime. When orders grow, that routine drags on both time and money.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhavani Machines builds and sells packaging machines from Pune, and our Digital Liquid Filling Machine is made for exactly this job. It comes in two models, a single head and a double head, and fills anything from 5 ml up to 3500 ml. Whether you run a juice unit in Nashik, a dairy in Kolhapur or a sanitizer plant in Pune, you can set the volume once and fill bottle after bottle without the mess.
              </p>
            </div>
          </div>

          {/* What Is a Liquid Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Liquid Packing Machine?
          </h3>
          <p className="siddhi-p">
            Put simply, it’s a machine that fills a set quantity of liquid into a bottle, can or container. You choose the volume on the panel, place the container under the nozzle, and the machine does the measuring for you.
          </p>
          <p className="siddhi-p">
            Our LT Series is built for thin, free-flowing liquids such as water, milk, juice and sanitizer. A digital panel controls the filling speed and time, and an anti-drip function stops the nozzle from leaking once the fill is done.
          </p>

          {/* Why Choose Liquid Packing Machines From Bhavani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Liquid Packing Machines From Bhavani Machines?
          </h3>
          <p className="siddhi-p">
            A filling machine sits at the heart of your line, so it helps to know who builds it. Here’s what buyers tend to like about us:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Two models:</strong> LT-130 has one filling head and LT-130D has two, so you can start small and add capacity later.
            </li>
            <li>
              <strong>Wide fill range:</strong> Both models handle 5 ml to 3500 ml, from small sample bottles to big family packs.
            </li>
            <li>
              <strong>Accurate fills:</strong> Repeat error stays below 0.5%, so bottles come out close to the same volume each time.
            </li>
            <li>
              <strong>You deal with the maker:</strong> Questions on models, capacity or setup go straight to the people who build the machine.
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
              Fruit juices and ready-to-drink beverages can be filled in set volumes. The anti-drip nozzle keeps bottle necks clean, which saves wiping before capping.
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

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="siddhi-h4">New brands and startups:</h4>
            <p className="siddhi-p">
              If you’re launching your first liquid product, a compact machine lets you fill properly from day one. You get even bottles without a big factory setup.
            </p>
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              It’s a useful machine across many trades, and it pays off most where volumes are growing.
            </p>
          </div>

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
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              All of this adds up to a machine that’s simple to run and doesn’t need constant attention.
            </p>
          </div>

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
            <p className="siddhi-p" style={{ marginTop: '0.8rem', fontStyle: 'italic', color: '#475569' }}>
              For most buyers the biggest change is simple: filling stops being the slowest part of the business.
            </p>
          </div>

          {/* Liquid Packing Machine Supplier in Maharashtra */}
          <h3 className="siddhi-h3">
            Liquid Packing Machine Supplier in Maharashtra
          </h3>
          <p className="siddhi-p">
            Bhavani Machines supplies liquid filling machines to businesses across Maharashtra, from juice and dairy units to water, sanitizer and oil producers. We help you pick the right model, support you through installation and operator training, and stay available for service once the machine is running.
          </p>
          <p className="siddhi-p">
            If you’re planning to move from manual to machine filling, tell us what you fill, the bottle sizes you use and your daily output. We’ll suggest a model that fits and arrange delivery to your plant.
          </p>

          {/* Liquid Packing Machine Trader in Maharashtra */}
          <h3 className="siddhi-h3">
            Liquid Packing Machine Trader in Maharashtra
          </h3>
          <p className="siddhi-p">
            Filling is only one step in a bottling line. After the liquid goes in, you’ll likely need a capper, a sealer, a labeller, a conveyor or a date coder. As a trader, Bhavani Machines helps you source all of that in one place, from cap sealers and induction sealers to bottle labelling machines and coding printers.
          </p>
          <p className="siddhi-p">
            Resellers, packaging consultants and people setting up a new plant are welcome to ask. From our base in Pune, we can put together a complete set of machines to suit your space and budget.
          </p>

          {/* Frequently Asked Questions */}
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. What does a liquid packing machine do?
              </h4>
              <p className="siddhi-faq-a">
                It fills a set amount of liquid into a bottle or container automatically, so you don’t have to measure and pour each one by hand.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. Which liquid machines does Bhavani Machines offer?
              </h4>
              <p className="siddhi-faq-a">
                We offer the Digital Liquid Filling Machine in two models: LT-130 with a single head and LT-130D with a double head.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. What kinds of liquid can it fill?
              </h4>
              <p className="siddhi-faq-a">
                Thin liquids such as water, milk, juice, sanitizer, alcohol, syrups and oils are all suitable.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. What fill volumes can I get?
              </h4>
              <p className="siddhi-faq-a">
                Anywhere from 5 ml up to 3500 ml. You can set the filling speed and time on the digital panel.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. Where can I buy a liquid packing machine in Maharashtra?
              </h4>
              <p className="siddhi-faq-a">
                You can get one from Bhavani Machines in Pune. Reach out to the team for pricing, availability and delivery details.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
