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
    q: 'Do you make powder packing machines in Pune?',
    a: 'Yes. We build the APF Series in Pune and supply to businesses in the city and nearby areas.'
  },
  {
    q: 'Which model should I choose?',
    a: 'It depends on your pack size. APF-100 fills 3 to 100 g, APF-250 fills 5 to 250 g and APF-1000 fills 100 to 1000 g. Tell us your usual pack and we will suggest the right one.'
  },
  {
    q: 'What powders can it pack?',
    a: 'Spices, flour, milk powder, cocoa powder, chemical powder and paint powder are all suitable.'
  },
  {
    q: 'Can I change the pack weight and pouch size?',
    a: 'Yes. Pack weight, bag length and speed can be adjusted, and you can fit a different bag former to run another pouch width.'
  },
  {
    q: 'Do you help with installation and training?',
    a: 'Yes. Our team gives installation guidance and operator training, and stays in touch for service after delivery.'
  }
];

export default function PunePowderPackingClient() {
  const [selectedImage, setSelectedImage] = useState(machineImages[0]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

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
              fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)',
              textAlign: 'center',
              marginBottom: '1.5rem',
              paddingBottom: '0.75rem',
              borderBottom: '2px solid #f1f5f9',
              color: '#0f172a'
            }}
          >
            Powder Packing Machine Manufacturer in <span style={{ color: '#d31224' }}>Pune</span>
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
                  href="https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20Powder%20Packing%20Machine%20in%20Pune."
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
                Bhawani Machines is a trusted powder packing machine manufacturer and supplier in Pune. We build auger-based powder packaging and filling machines at our own workshop on Katraj-Narhe Road. We are also a supplier, exporter, dealer, distributor, so you deal with one team from enquiry to delivery. Our machines handle spice and masala powder, flour, milk powder, cocoa, herbs, chemical, paint and cosmetic powders. Some form the pouch, fill it and seal it, and others focus on accurate filling.
              </p>
              <p className="siddhi-p" style={{ marginBottom: 0 }}>
                Packing powder by hand wastes material and fills the room with dust. A machine gives you the same weight in every pack, a cleaner floor and a steady pace through the shift. Our Pune customers choose us because the team that builds the machine also guides the setup and the service. Tell us what you pack and the pack size, and we will suggest a model. Call us today for a quote.
              </p>
            </div>
          </div>

          {/* Powder Packaging Machine Dealer, Distributor in Pune */}
          <h2 className="siddhi-h3">
            Powder Packaging Machine Dealer, Distributor in Pune
          </h2>
          <p className="siddhi-p">
            If you are looking for a powder Filling machine dealer or distributor in Pune, you can speak to us directly and skip the middleman. Masala and spice grinders, flour mills, small chemical Powder Packaging Machine around Pimpri-Chinchwad and Talegaon, and cosmetic startups are all welcome to talk to us. We can also add sealing, coding and carton packing equipment, so your whole line comes from one source. Share your powder, pack size and daily target, and we will plan a sensible set-up together.
          </p>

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

          {/* Types of Powder Filling Machines */}
          <h3 className="siddhi-h3">
            Types of Powder Filling Machines
          </h3>
          <p className="siddhi-p">
            We offer five models in two groups. The TPF and VPF machines are powder filling machines that do so with an auger, while the APF series is a full form-fill-seal packing machine. Here they are, from the smallest to the largest.
          </p>

          <h4 className="siddhi-h4">
            Tabletop Auger Powder Filling Machine (TPF-300)
          </h4>
          <p className="siddhi-p">
            The TPF-300 is a tabletop auger filler with a stepper motor, a 10 L hopper and a 500 W drive. It doses 0.5 to 1000 g at 15 to 25 bags a minute and weighs 60 kg. It suits a spice startup, a herbal blend maker or a small chemical supplier with limited floor space.
          </p>

          <h4 className="siddhi-h4">
            Floor Standing Auger Powder Filling Machine (VPF-1000)
          </h4>
          <p className="siddhi-p">
            The VPF-1000 uses a servo motor, a 25 L hopper and a 1.25 kW drive. It fills 10 to 2000 g at 15 to 30 bags a minute, and the screw size can be customized. It weighs 170 kg. Choose it for bulk masala, baking flour, cosmetic or pharmaceutical powders in larger packs.
          </p>

          <h4 className="siddhi-h4">
            Automatic Turmeric Powder Pouch Packaging Machine (APF-100)
          </h4>
          <p className="siddhi-p">
            The APF-100 forms, fills and seals the pouch with a straight screw. It handles 3 to 100 g at 20 to 35 pouches a minute on film up to 260 mm wide. Power is 1 kW, with 0.4 to 0.6 MPa air. It fits sachets of turmeric, cocoa or milk powder.
          </p>

          <h4 className="siddhi-h4">
            Automatic Chilli Powder Pouch Packing Machine (APF-250)
          </h4>
          <p className="siddhi-p">
            The APF-250 fills 5 to 250 g at 20 to 30 pouches a minute. It takes film up to 340 mm wide with a sealing length of 280 mm, and weighs 105 kg. Choose it for 100 g and 200 g retail packs of chilli powder, coriander powder or flour.
          </p>

          <h4 className="siddhi-h4">
            Automatic Flour Packaging Machine (APF-1000)
          </h4>
          <p className="siddhi-p">
            The APF-1000 fills 100 to 1000 g at 15 to 25 pouches a minute. It runs on 1.5 kW and 0.5 to 0.7 MPa air, with film up to 480 mm wide and a sealing length of 390 mm. It suits kilo packs of atta or chemical powder.
          </p>

          <p className="siddhi-p">
            <strong>How to choose:</strong> Start with your pack weight. For 100 g or less, compare the TPF-300 and APF-100. For 100 to 250 g, the APF-250 fits well. For kilo packs, look at the APF-1000 or VPF-1000. Then decide whether you need pouch forming and sealing, or only accurate filling.
          </p>
          <p className="siddhi-p">
            <strong>Other types in the market:</strong> Some units use volumetric cup fillers for free-flowing powders, which are simple but less precise for fine, fluffy powders. Others use multi-lane stick-pack machines for single-serve sachets, or nitrogen-flush systems for products that spoil when exposed to air. They suit specific needs and cost more. For most Pune packers, an auger machine is the practical starting point.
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

          {/* Installation and Maintenance Guide */}
          <h3 className="siddhi-h3">
            Installation and Maintenance Guide
          </h3>

          <h4 className="siddhi-h4">
            Installation steps
          </h4>
          <ul className="siddhi-list">
            <li>
              Place the machine on a level, dry floor near a 220 V, 50 Hz power point. For the APF series, arrange compressed air at the pressure listed for your model.
            </li>
            <li>
              Load the film roll and fit the bag former that matches your pouch width. Maximum film width is 260 mm on the APF-100, 340 mm on the APF-250 and 480 mm on the APF-1000.
            </li>
            <li>
              Fit the auger screw that suits your powder, then set the fill weight, bag length and speed. Filler models like the TPF-300 and VPF-1000 are set from the touch screen.
            </li>
            <li>
              Run trial packs with your own powder, weigh several of them and adjust until they match the label. Start full production only after this check.
            </li>
          </ul>

          <h4 className="siddhi-h4">
            Maintenance tips
          </h4>
          <ul className="siddhi-list">
            <li>
              Clean the hopper and auger after every shift and every product change, so flavors and colors never mix between batches.
            </li>
            <li>
              In Pune&apos;s monsoon months, store powder in a dry place and drain moisture from the air line. Damp powder clumps and blocks the screw.
            </li>
            <li>
              Check the sealing jaws, cutter and moving parts at regular intervals, and call our team when you notice weak seals or uneven weights.
            </li>
          </ul>

          <p className="siddhi-p">
            <strong>Safety note:</strong> Fine powders such as flour and some chemicals can burn if dust builds up. Keep the area clean and well ventilated. Switch off the power and release air pressure before cleaning or changing the screw.
          </p>

          {/* Order Now */}
          <h3 className="siddhi-h3">
            Order Now
          </h3>
          <p className="siddhi-p">
            Ready to stop packing by the scoop? Tell us your powder, pack size and daily quantity, and we will suggest a model and send you a quote. We deliver from our Pune workshop, and export enquiries are welcome too.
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
