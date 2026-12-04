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

export default function MaharashtraPowderPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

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
            {/* Centered H1 */}
            <h1 className="location-hero-title">
              Powder Packing Machine Manufacturer in <span className="location-highlight">Maharashtra</span>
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
                Powder Packing Machine
              </h2>
              <p className="siddhi-p">
                Packing powder sounds easy until you try doing it all day. The scoop never lands on the same weight twice, fine dust drifts onto the table and floor, and half the pouches come out with a crooked seal. For a business trying to grow, that slows every order.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhavani Machines builds and sells packaging machines from Pune, and the APF Series is our answer to this problem. It’s an automatic powder packing machine that forms the pouch, fills it and seals it in one go. Three models cover packs from 3 g up to 1000 g, so a spice maker in Pune, a flour mill in Nashik or a chemical supplier in Nagpur can all find a size that suits them.
              </p>
            </div>
          </div>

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
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. What does a powder packing machine do?
              </h4>
              <p className="siddhi-faq-a">
                It fills a set amount of powder into a pouch and seals it automatically, so you don’t have to weigh and seal each pack by hand.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. Which powder packing machines does Bhavani Machines offer?
              </h4>
              <p className="siddhi-faq-a">
                We offer the APF Series in three models: APF-100, APF-250 and APF-1000.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. What kinds of powder can it pack?
              </h4>
              <p className="siddhi-faq-a">
                Spices, flour, milk powder, cocoa powder, chemical powder and paint powder are all suitable.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. What pack sizes can I get?
              </h4>
              <p className="siddhi-faq-a">
                Depending on the model, anywhere from 3 g up to 1000 g. You can also adjust the pack weight and bag length.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. Where can I buy a powder packing machine in Maharashtra?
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
