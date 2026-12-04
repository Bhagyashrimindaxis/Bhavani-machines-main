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

export default function PunePowderPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

  return (
    <div className="product-page pune-powder-packing-page">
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
              Powder Packing Machine Manufacturer in <span className="location-highlight">Pune</span>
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
                Powder Packing Machine in Pune
              </h2>
              <p className="siddhi-p">
                Anyone who has packed powder by hand knows how it goes. The scoop never gives the same weight twice, fine dust settles on the table and the floor, and a few pouches always come out with a crooked seal. When orders start growing, packing becomes the slowest part of the business.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhawani Machines builds packaging machines right here in Pune, and the APF Series is our answer to this problem. It is an automatic powder packing machine that forms the pouch, fills it and seals it in one cycle. Three models cover pack sizes from 3 g up to 1000 g, so a masala maker, a flour mill or a small food brand in Pune can find a size that fits.
              </p>
            </div>
          </div>

          {/* What Is a Powder Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Powder Packing Machine?
          </h3>
          <p className="siddhi-p">
            It is a machine that turns loose powder into neat, sealed packs of the same weight. You fill the hopper, set the pack size, and the machine takes care of the filling and sealing.
          </p>
          <p className="siddhi-p">
            The APF Series uses an auger screw to push the powder out. Each turn of the screw releases a fixed amount, so the first pouch of the day and the thousandth one come out the same.
          </p>

          {/* Why Choose Powder Packing Machines From Bhawani Machines? */}
          <h3 className="siddhi-h3">
            Why Choose Powder Packing Machines From Bhawani Machines?
          </h3>
          <p className="siddhi-p">
            A packing machine will be on your floor for years, so it is worth knowing who is behind it. Here is what Pune buyers tell us they value:
          </p>
          <ul className="siddhi-list">
            <li>
              <strong>Made in Pune:</strong> You can visit us, see the machine run and talk to the team that builds it. Questions get answered face to face.
            </li>
            <li>
              <strong>Three Models, Easy Choice:</strong> APF-100, APF-250 and APF-1000 cover everything from small sachets to kilo packs, so you can pick the one closest to your usual pack.
            </li>
            <li>
              <strong>Help With Setup:</strong> Installation guidance and operator training come from our own team, so your staff feel comfortable with the machine from the first day.
            </li>
            <li>
              <strong>Quick Support:</strong> If something needs attention later, being in the same city means we can respond faster.
            </li>
            <li>
              <strong>Direct From the Maker:</strong> No middlemen, so pricing and delivery are simple to discuss.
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

          <div style={{ marginBottom: '1rem' }}>
            <h4 className="siddhi-h4">New brands and startups:</h4>
            <p className="siddhi-p">
              If you’re launching your first product, a compact machine lets you sell in properly sealed pouches from day one. You get a professional look without setting up a big factory.
            </p>
          </div>

          <p className="siddhi-p" style={{ marginTop: '0.5rem', marginBottom: '1.5rem', fontStyle: 'italic', color: '#64748b' }}>
            It’s a useful machine in many trades, and it pays off most where volume is growing.
          </p>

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
          </div>

          <p className="siddhi-p" style={{ marginBottom: '1.5rem', fontWeight: 500, color: '#071b2f' }}>
            All of this adds up to a machine that’s simple to run and doesn’t need constant attention.
          </p>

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
          </div>

          <p className="siddhi-p" style={{ marginBottom: '1.5rem', fontWeight: 600, color: '#d31224' }}>
            For most buyers the biggest change is simple: packing stops being the slowest part of the business.
          </p>

          {/* Powder Packing Machine Supplier in Pune */}
          <h3 className="siddhi-h3">
            Powder Packing Machine Supplier in Pune
          </h3>
          <p className="siddhi-p">
            If you run a masala unit, a flour mill, a food business or a small factory in Pune, we can supply the right powder packing machine from our own base here. Tell us what you pack, the pouch size you need and how much you want to produce in a day, and we will suggest the model that fits. We also help with delivery, installation and operator training, and we stay available for service once the machine is running.
          </p>

          {/* Powder Packing Machine Trader in Pune */}
          <h3 className="siddhi-h3">
            Powder Packing Machine Trader in Pune
          </h3>
          <p className="siddhi-p">
            Packing usually needs more than one machine. After the pouch is filled, you may need a sealer, a labelling machine, a conveyor or a date coder. As a trader, we can help you get all of this from one place, from pouch packers and band sealers to labelling machines and coding printers. New plant owners, resellers and packaging consultants in Pune are welcome to ask. Call <a href="tel:+917038300451" style={{ color: '#d31224', fontWeight: 600 }}>+91 7038300451</a> or write to <a href="mailto:info@bhawanimachines.com" style={{ color: '#d31224', fontWeight: 600 }}>info@bhawanimachines.com</a>. You are also welcome to visit us in Pune.
          </p>

          {/* Frequently Asked Questions */}
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. Do you make powder packing machines in Pune?
              </h4>
              <p className="siddhi-faq-a">
                Yes. We build the APF Series in Pune and supply to businesses in the city and nearby areas.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. Which model should I choose?
              </h4>
              <p className="siddhi-faq-a">
                It depends on your pack size. APF-100 fills 3 to 100 g, APF-250 fills 5 to 250 g and APF-1000 fills 100 to 1000 g. Tell us your usual pack and we will suggest the right one.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. What powders can it pack?
              </h4>
              <p className="siddhi-faq-a">
                Spices, flour, milk powder, cocoa powder, chemical powder and paint powder are all suitable.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. Can I change the pack weight and pouch size?
              </h4>
              <p className="siddhi-faq-a">
                Yes. Pack weight, bag length and speed can be adjusted, and you can fit a different bag former to run another pouch width.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. Do you help with installation and training?
              </h4>
              <p className="siddhi-faq-a">
                Yes. Our team gives installation guidance and operator training, and stays in touch for service after delivery.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
