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

export default function PuneSnacksPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);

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
            {/* Centered H1 */}
            <h1 className="location-hero-title">
              Snacks Packing Machine Manufacturer in <span className="location-highlight">Pune</span>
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
                Snacks Packing Machine in Pune
              </h2>
              <p className="siddhi-p">
                Pune loves its snacks. From the chakli and bhakarwadi in a neighbourhood sweet shop to chips, namkeen and roasted nuts in a supermarket, there is always a pouch somewhere that has to stay crisp, look neat and reach the customer in good shape. When packing is done by hand, that is hard to keep up as orders grow.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Bhawani Machines is a Pune-based manufacturer, supplier and trader of snacks packing machines. This page explains what these machines do, where they are used and what to think about before buying one for your unit.
              </p>
            </div>
          </div>

          {/* What Is a Snacks Packing Machine? */}
          <h3 className="siddhi-h3">
            What Is a Snacks Packing Machine?
          </h3>
          <p className="siddhi-p">
            It is a machine that takes a measured amount of snacks, puts it into a pouch or wrapper and seals it, so you don’t have to weigh, fill and seal each pack by hand. Pouch packing machines make the bag from a roll of film, fill it, seal it and cut it in one cycle. Flow wrap machines are better for solid items like biscuits and bakery snacks, wrapping each piece or stack on its own.
          </p>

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
          <h3 className="siddhi-h3">
            Frequently Asked Questions
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q1. Do you supply snacks packing machines in Pune?
              </h4>
              <p className="siddhi-faq-a">
                Yes. We make them in Pune and supply them to snack makers in the city and nearby areas, with installation help and after-sales service from our own team.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q2. What snacks can I pack?
              </h4>
              <p className="siddhi-faq-a">
                Pouch packing machines handle snacks, nuts, seeds, pulses and dry fruits, while flow wrap machines suit biscuits, bakery items and chocolates. Tell us your product and we will confirm the best fit.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q3. Which pouch sealing styles do you have?
              </h4>
              <p className="siddhi-faq-a">
                Center sealing, side sealing and four-side sealing are available on pouch packing models. The right one depends on how you want your finished pack to look.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q4. How fast does the machine run?
              </h4>
              <p className="siddhi-faq-a">
                It depends on the model and the product. Multi-head pouch packing machines are listed at 20 to 60 pouches per minute, and flow wrap models can run faster for suitable products.
              </p>
            </div>

            <div className="siddhi-faq-item">
              <h4 className="siddhi-faq-q">
                Q5. Can I see a machine before I buy it?
              </h4>
              <p className="siddhi-faq-a">
                Yes. Please call us before you visit, so we can arrange a demo that suits your product.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
