const organizationAndLocalBusinessSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BHAWANI MACHINES",
    alternateName: "BHAWANI MACHINES",
    url: "https://bhawanimachines.com/",
    logo: "https://bhawanimachines.com/logo_01.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91 7038300451",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: "en",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "BHAWANI MACHINES",
    image: "https://bhawanimachines.com/logo_01.png",
    "@id": "https://bhawanimachines.com/",
    url: "https://bhawanimachines.com/",
    telephone: "+91 7038300451",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ambegaon Bk., Dalvinagar, Katraj-Narhe Road, Pune \u2013 411046",
      addressLocality: "Pune",
      postalCode: "411046",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 18.452149,
      longitude: 73.8203727,
    },
  },
];

/**
 * Builds Product, BreadcrumbList, and optional FAQPage JSON-LD schemas for a product route.
 */
function createProductPageSchemas({
  slug,
  name,
  description,
  brandName = "Bhawani Machines",
  offerUrl = "https://bhawanimachines.com/",
  homeUrl = "https://bhawanimachines.com/",
  productsBreadcrumbName = "Our Products",
  faqs = [],
}) {
  const schemas = [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name,
      image: "https://bhawanimachines.com/logo_01.png",
      description,
      brand: {
        "@type": "Brand",
        name: brandName,
      },
      offers: {
        "@type": "Offer",
        url: offerUrl,
        priceCurrency: "INR",
        price: "0",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org/",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: homeUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: productsBreadcrumbName,
          item: "https://bhawanimachines.com/#products",
        },
        {
          "@type": "ListItem",
          position: 3,
          name,
          item: `https://bhawanimachines.com/${slug}/`,
        },
      ],
    },
  ];

  if (faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    });
  }

  return schemas;
}

const desktopCapSealingFaqs = [
  {
    question: "What is a Desktop Cap Sealing Machine used for?",
    answer:
      "A Desktop Cap Sealing Machine is used to tighten plastic screw caps onto bottles. It is suitable for beverage bottles, chemical bottles, and pharmaceutical containers.",
  },
  {
    question: "What is the model number of the Desktop Cap Sealing Machine?",
    answer:
      "Bhawani Machines offers the Desktop Cap Sealing Machine under model DDX-450. It is a semi-automatic machine designed for small to medium production runs.",
  },
  {
    question: "What is the production capacity of the DDX-450 Cap Sealing Machine?",
    answer:
      "The DDX-450 offers a production capacity of 20\u201340 caps per minute. Its working speed can be adjusted according to the cap requirements.",
  },
  {
    question: "What is the supported cap diameter of the DDX-450 model?",
    answer:
      "The machine supports plastic screw caps with diameters ranging from 10 mm to 50 mm.",
  },
  {
    question: "What are the technical specifications of the Desktop Cap Sealing Machine?",
    answer:
      "The DDX-450 operates on a 220 V, 50 Hz power supply with 200 W power consumption. It measures 52 \u00d7 30 \u00d7 53 cm and weighs approximately 32 kg.",
  },
];

/**
 * Per-route JSON-LD schemas keyed by normalized route pathname (no trailing slash except "/").
 */
export const pageSchemas = {
  "/": organizationAndLocalBusinessSchemas,
  "/about": organizationAndLocalBusinessSchemas,
  "/contact": organizationAndLocalBusinessSchemas,
  "/gallery": organizationAndLocalBusinessSchemas,
  "/auto-flap-carton-sealer": createProductPageSchemas({
    slug: "auto-flap-carton-sealer",
    name: "Auto Flap Carton Sealer",
    description:
      "Auto Flap Carton Sealer - Efficient and reliable automatic carton sealing machine designed for fast, secure, and uniform sealing of corrugated boxes, ideal for industrial packaging applications.",
    faqs: [
      {
        question: "What is an Auto Flap Carton Sealer?",
        answer:
          "An Auto Flap Carton Sealer is a packaging machine that automatically folds the top flaps of cartons and seals them with adhesive tape. It helps reduce manual work and improves packaging efficiency.",
      },
      {
        question: "What is the model number of the Auto Flap Carton Sealer offered by Bhawani Machines?",
        answer:
          "Bhawani Machines offers the CF-20TX Auto Flap Carton Sealer, designed for automatic carton folding and sealing in industrial packaging applications.",
      },
      {
        question: "What carton sizes can the CF-20TX Auto Flap Carton Sealer handle?",
        answer:
          "The CF-20TX handles carton sizes ranging from 250 \u00d7 150 \u00d7 190 mm (minimum) to 550 \u00d7 390 \u00d7 400 mm (maximum), making it suitable for different packaging requirements.",
      },
      {
        question: "What are the power and air pressure requirements of the CF-20TX?",
        answer:
          "The CF-20TX operates on a 220V, 50Hz power supply and requires an air pressure of 6 kg/cm\u00b2 for its pneumatic operations.",
      },
      {
        question: "What tape width is supported by the Auto Flap Carton Sealer?",
        answer:
          "The CF-20TX supports tape widths ranging from 4.8 cm to 7.5 cm for effective carton sealing.",
      },
    ],
  }),
  "/automatic-carton-packing-line": createProductPageSchemas({
    slug: "automatic-carton-packing-line",
    name: "Automatic Carton Packing Line",
    description:
      "Automatic Carton Packing Line - Advanced and efficient packaging machinery designed for automatic carton forming, product packing, sealing, and handling.",
    faqs: [
      {
        question: "What is an Automatic Carton Packing Line?",
        answer:
          "An Automatic Carton Packing Line is an integrated packaging system designed to automate carton erecting, flap folding, edge sealing, and strapping. It helps improve packaging efficiency, reduce manual work, and ensure secure packaging of goods.",
      },
      {
        question: "What machines are included in Bhawani Machines' Automatic Carton Packing Line?",
        answer:
          "Bhawani Machines' Automatic Carton Packing Line includes a Case Erector, Auto Flap Carton Sealer, Edge Sealing Machine, and Automatic Strapping Machine. These machines work together to streamline the end-of-line packaging process.",
      },
      {
        question: "What is the production capacity of the Automatic Carton Packing Line?",
        answer:
          "The Case Erector operates at a speed of approximately 12 cases per minute. The overall line output depends on the machine configuration, carton size, and packaging requirements.",
      },
      {
        question: "What are the main applications of an Automatic Carton Packing Line?",
        answer:
          "An Automatic Carton Packing Line is suitable for industrial packaging operations that require carton forming, sealing, and strapping. It helps prepare packed cartons for safe handling, storage, and transportation.",
      },
      {
        question: "Can the Automatic Carton Packing Line handle different carton sizes?",
        answer:
          "Yes, the machines in the packing line support different carton and box sizes. The Case Erector and Auto Flap Carton Sealer handle carton dimensions from 250 \u00d7 150 \u00d7 190 mm to 550 \u00d7 390 \u00d7 400 mm, while the Edge Sealing Machine supports dimensions from 340 \u00d7 200 \u00d7 200 mm to 670 \u00d7 480 \u00d7 500 mm.",
      },
    ],
  }),
  "/automatic-particle-filling-machine-1000": createProductPageSchemas({
    slug: "automatic-particle-filling-machine-1000",
    name: "Automatic Pouch Packing Machine",
    description:
      "Automatic Pouch Packing Machine - Advanced and efficient packaging machine designed for accurate filling and sealing of pouches for fast and reliable packaging operations.",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is an Automatic Particle Filling Machine 1000?",
        answer:
          "An Automatic Particle Filling Machine 1000 is a packaging machine designed to fill and pack solid particles and granular products into pouches. It supports filling quantities from 100 g to 1000 g and helps improve packaging speed and accuracy.",
      },
      {
        question: "What are the models available in the Automatic Particle Filling Machine 1000 series?",
        answer:
          "Bhawani Machines offers two models: AGS-1000 with a single filling head and AGS-1000D with a double filling head. The single-head model supports 100\u20131000 g, while the double-head model supports 100\u20131000 g per head.",
      },
      {
        question: "Which products can be packed using the Automatic Particle Filling Machine 1000?",
        answer:
          "The machine is suitable for packing rice, grains, coffee beans, seeds, nuts, dry fruits, flour, powders, and small components. It is designed to handle different solid and granular products.",
      },
      {
        question: "What is the working speed of the AGS-1000 Automatic Particle Filling Machine?",
        answer:
          "The working speed depends on the selected model and configuration. The AGS-1000 operates at approximately 6\u201314 bags per minute, while the AGS-1000D double-head model operates at approximately 8\u201318 bags per minute.",
      },
      {
        question: "What are the main features of the Automatic Particle Filling Machine 1000?",
        answer:
          "The machine features microchip-based controls, high-precision sensors, adjustable bag formers, and electric or pneumatic drive options. It supports centre sealing and offers different frame configurations to meet packaging requirements.",
      },
    ],
  }),
  "/automatic-particle-filling-machine-500": createProductPageSchemas({
    slug: "automatic-particle-filling-machine-500",
    name: "Automatic Pouch Packing Machine",
    description:
      "Automatic Pouch Packing Machine - High-performance packaging machine designed for accurate pouch filling, sealing, and efficient packaging operations.",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is an Automatic Particle Filling Machine 500?",
        answer:
          "An Automatic Particle Filling Machine 500 is a packaging machine designed to fill and pack non-sticky solid particles and powders into pouches. It supports filling quantities of up to 500 grams and helps improve packaging speed and accuracy.",
      },
      {
        question: "What models are available in the Automatic Particle Filling Machine 500 series?",
        answer:
          "Bhawani Machines offers two models: AGS-500 with a single filling head and AGS-500D with a double filling head. These models are designed to handle different filling requirements, with a capacity of up to 500 grams per filling head.",
      },
      {
        question: "Which products can be packed using the Automatic Particle Filling Machine 500?",
        answer:
          "The machine is suitable for packing flour, powders, rice, grains, coffee beans, seeds, nuts, dry fruits, and small components. It is designed for handling different non-sticky solid and granular products.",
      },
      {
        question: "What is the working speed of the Automatic Particle Filling Machine 500?",
        answer:
          "The working speed depends on the selected model and configuration. The AGS-500 operates at approximately 5\u201315 bags per minute, while the AGS-500D offers speeds of approximately 8\u201325 bags per minute, depending on the configuration.",
      },
      {
        question: "What sealing options are available in the Automatic Particle Filling Machine 500?",
        answer:
          "The machine supports centre sealing, side sealing, and four-side sealing options. These sealing arrangements provide flexibility for different pouch packaging requirements.",
      },
    ],
  }),
  "/automatic-particle-filling-machine-5000": createProductPageSchemas({
    slug: "automatic-particle-filling-machine-5000",
    name: "Automatic Pouch Packing Machine",
    description:
      "Automatic Pouch Packing Machine - Efficient and reliable automatic packaging machine designed for accurate particle filling and pouch packing applications.",
    brandName: "BHAWANI MACHINES",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    productsBreadcrumbName: "Our Product",
    faqs: [
      {
        question: "What is an Automatic Particle Filling Machine 5000?",
        answer:
          "An Automatic Particle Filling Machine 5000 is an industrial packaging machine designed to fill and pack solid particles and powders into pouches. It supports filling quantities from 100 g to 5000 g, making it suitable for bulk packaging requirements.",
      },
      {
        question: "What is the model number of the Automatic Particle Filling Machine 5000 offered by Bhawani Machines?",
        answer:
          "Bhawani Machines offers the AGS-5000P model, designed for high-capacity automatic pouch packaging. It uses a pneumatic pulling frame and is suitable for industrial-scale packaging operations.",
      },
      {
        question: "Which products can be packed using the AGS-5000P Automatic Particle Filling Machine?",
        answer:
          "The machine is suitable for packing flour, powders, rice, grains, coffee beans, seeds, nuts, dry fruits, and small components. It is designed for non-sticky solid particles and powder packaging applications.",
      },
      {
        question: "What is the filling capacity and working speed of the AGS-5000P?",
        answer:
          "The AGS-5000P supports a filling range of 100 g to 5000 g and operates at a working speed of approximately 5\u201312 bags per minute. The actual speed depends on the type of product being packed.",
      },
      {
        question: "What are the main technical features of the Automatic Particle Filling Machine 5000?",
        answer:
          "The machine features microchip-based controls, high-precision sensors, a pneumatic pulling frame, and adjustable bag formers. It operates on a 220V, 50Hz power supply with 1 KW power and supports centre sealing.",
      },
    ],
  }),
  "/automatic-particle-filling-machine-four-head": createProductPageSchemas({
    slug: "automatic-particle-filling-machine-four-head",
    name: "Automatic Pouch Packing Machine",
    description:
      "Automatic Pouch Packing Machine - Efficient packaging machine designed for accurate pouch filling, sealing, and smooth packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is an Automatic Particle Filling Machine (Four Head)?",
        answer:
          "An Automatic Particle Filling Machine (Four Head) is a packaging machine designed to fill granular and solid products into pouches using four filling heads. It helps increase packaging output, reduce manual effort, and maintain consistent filling operations.",
      },
      {
        question: "What are the main applications of an Automatic Particle Filling Machine (Four Head)?",
        answer:
          "The machine is suitable for filling products such as rice, pulses, grains, seeds, spices, nuts, dry fruits, and other granular materials. It can be used in food processing, agricultural, and packaging industries.",
      },
      {
        question: "What are the benefits of using a Four Head Automatic Particle Filling Machine?",
        answer:
          "The four-head filling system helps improve production efficiency by handling multiple filling operations simultaneously. It reduces manual handling, saves time, and supports consistent product filling for regular packaging requirements.",
      },
      {
        question: "How does an Automatic Particle Filling Machine (Four Head) work?",
        answer:
          "The machine receives granular products through its feeding system and distributes them to four filling heads. Each head measures and dispenses the required quantity into the packaging containers or pouches, depending on the machine configuration.",
      },
      {
        question: "Which factors should be considered when selecting a Four Head Particle Filling Machine?",
        answer:
          "Consider the product type, required filling weight, production speed, packaging material, filling accuracy, and machine configuration. These factors help determine whether the machine meets your production and packaging requirements.",
      },
    ],
  }),
  "/automatic-paste-filling-machine": createProductPageSchemas({
    slug: "automatic-paste-filling-machine",
    name: "Automatic Paste Filling Machine",
    description:
      "Automatic Paste Filling Machine - Efficient filling machine designed for accurate paste filling and smooth packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is an Automatic Paste Filling Machine?",
        answer:
          "An Automatic Paste Filling Machine is a packaging machine designed to fill liquid and semi-solid products into pouches. It uses an automated filling and sealing system to handle products with different viscosities while improving packaging speed and accuracy.",
      },
      {
        question: "What models are available in Bhawani Machines' Automatic Paste Filling Machine series?",
        answer:
          "Bhawani Machines offers three models: AF-100, AF-200, and AF-1000. These models are designed for different filling capacities, ranging from 5 ml to 1000 ml, depending on the selected model.",
      },
      {
        question: "Which products can be packed using an Automatic Paste Filling Machine?",
        answer:
          "The machine is suitable for packing milk, ketchup, sauces, honey, syrups, edible oil, vinegar, beverages, soya sauce, and cosmetic creams. It can handle both liquid and viscous paste products.",
      },
      {
        question: "What is the filling capacity and working speed of the AF Series Automatic Paste Filling Machine?",
        answer:
          "The AF-100 offers a filling range of 5\u2013100 ml, the AF-200 supports 10\u2013200 ml, and the AF-1000 handles 50\u20131000 ml. The AF-100 and AF-200 operate at approximately 15\u201320 pieces per minute, while the AF-1000 operates at 10\u201312 pieces per minute.",
      },
      {
        question: "What are the main features of the Automatic Paste Filling Machine?",
        answer:
          "The machine features a hopper-type filling system, 304-grade stainless steel construction, adjustable bag formers, and automated pouch filling and sealing. It is designed for convenient operation and different liquid and paste packaging requirements.",
      },
    ],
  }),
  "/automatic-paste-filling-machine-mixer": createProductPageSchemas({
    slug: "automatic-paste-filling-machine-mixer",
    name: "Automatic Paste Filling Machine (With Mixer)",
    description:
      "Automatic Paste Filling Machine with Mixer - Efficient machine designed for mixing and accurate filling of paste products.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is an Automatic Paste Filling Machine with Mixer?",
        answer:
          "An Automatic Paste Filling Machine with Mixer is a packaging machine designed to mix and fill thick, semi-solid, and viscous products into containers or pouches. The mixing arrangement helps maintain product consistency before the filling process.",
      },
      {
        question: "Which products can be filled using an Automatic Paste Filling Machine with Mixer?",
        answer:
          "The machine can be used for filling products such as sauces, ketchup, honey, creams, pastes, chutneys, jams, and other viscous materials. The suitable configuration depends on the product's thickness and filling requirements.",
      },
      {
        question: "What is the purpose of a mixer in an Automatic Paste Filling Machine?",
        answer:
          "The mixer helps maintain uniform product consistency by preventing ingredients from settling or separating inside the hopper. It supports smooth feeding and consistent filling during packaging operations.",
      },
      {
        question: "What are the benefits of using an Automatic Paste Filling Machine with Mixer?",
        answer:
          "The machine helps reduce manual handling, maintain product uniformity, improve filling efficiency, and minimise production interruptions. It combines mixing and filling operations in one packaging setup.",
      },
      {
        question: "Which industries use an Automatic Paste Filling Machine with Mixer?",
        answer:
          "Food processing, pharmaceutical, cosmetic, and chemical industries use paste filling machines with mixers for packaging products such as sauces, creams, ointments, gels, adhesives, and other thick materials.",
      },
    ],
  }),
  "/automatic-pouch-packing-machine": createProductPageSchemas({
    slug: "automatic-pouch-packing-machine",
    name: "Automatic Pouch Packing Machine",
    description:
      "Automatic Pouch Packing Machine - Efficient machine designed for accurate pouch filling, sealing, and smooth packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is an Automatic Pouch Packing Machine?",
        answer:
          "An Automatic Pouch Packing Machine is a packaging machine designed to automatically measure, fill, and seal products into pouches. It uses a form-fill-seal system to improve packaging speed, filling accuracy, and production efficiency.",
      },
      {
        question: "What models are available in Bhawani Machines' Automatic Pouch Packing Machine series?",
        answer:
          "Bhawani Machines offers AGS-100 (Single Head) and AGS-100D (Double Head) models. The single-head model supports filling quantities from 1\u2013100 g, while the double-head model supports 1\u2013100 g per head.",
      },
      {
        question: "Which products can be packed using an Automatic Pouch Packing Machine?",
        answer:
          "The machine is suitable for packing flour, powders, rice, grains, coffee beans, seeds, nuts, dry fruits, and small components. It is designed for non-sticky solid particles and powder packaging applications.",
      },
      {
        question: "What is the working speed of the AGS-100 Automatic Pouch Packing Machine?",
        answer:
          "The working speed depends on the selected model and configuration. The AGS-100 operates at approximately 10\u201318 bags per minute, while the AGS-100D double-head model offers a speed of approximately 12\u201325 bags per minute.",
      },
      {
        question: "What sealing options are available in the Automatic Pouch Packing Machine?",
        answer:
          "The machine supports centre sealing, side sealing, and four-side sealing options. It also offers interchangeable bag formers to accommodate different pouch sizes and packaging requirements.",
      },
    ],
  }),
  "/automatic-powder-filling-machine": createProductPageSchemas({
    slug: "automatic-powder-filling-machine",
    name: "Automatic Powder Filling Machine",
    description:
      "Automatic Powder Filling Machine - Efficient machine designed for accurate powder filling and smooth packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is an Automatic Powder Filling Machine?",
        answer:
          "An Automatic Powder Filling Machine is a packaging machine designed to measure and fill powdered products into pouches or containers. It automates the filling process, helps maintain consistent quantities, and reduces manual packaging work.",
      },
      {
        question: "Which products can be packed using an Automatic Powder Filling Machine?",
        answer:
          "An Automatic Powder Filling Machine is suitable for packing products such as flour, turmeric powder, chilli powder, spices, coffee powder, milk powder, pharmaceutical powders, and other fine or granular materials.",
      },
      {
        question: "How does an Automatic Powder Filling Machine work?",
        answer:
          "The machine uses a controlled feeding and dosing system to measure the required quantity of powder. The measured powder is then transferred into pouches or containers, followed by the sealing or closing process, depending on the machine configuration.",
      },
      {
        question: "What are the benefits of using an Automatic Powder Filling Machine?",
        answer:
          "An Automatic Powder Filling Machine helps improve filling accuracy, reduce product wastage, save labour time, and maintain consistent packaging quality. It is suitable for businesses handling regular or high-volume powder packaging operations.",
      },
      {
        question: "Which industries use Automatic Powder Filling Machines?",
        answer:
          "Food processing, pharmaceutical, chemical, cosmetic, and agricultural industries use Automatic Powder Filling Machines for packaging different types of powdered products. The machine configuration can be selected according to product characteristics and production requirements.",
      },
    ],
  }),
  "/automatic-strapping-machine": createProductPageSchemas({
    slug: "automatic-strapping-machine",
    name: "Automatic Strapping Machine",
    description:
      "Automatic Strapping Machine - Efficient machine designed for secure strapping and bundling of packages for safe transportation.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is an Automatic Strapping Machine?",
        answer:
          "An Automatic Strapping Machine is a packaging machine designed to secure cartons and boxes using plastic straps. It helps keep packages tightly bundled and improves packaging efficiency during storage, handling, and transportation.",
      },
      {
        question: "What is the model number of the Automatic Strapping Machine offered by Bhawani Machines?",
        answer:
          "Bhawani Machines offers the MH-102A Automatic Strapping Machine, designed for high-speed carton strapping. It supports both automatic and manual operating modes to meet different packaging requirements.",
      },
      {
        question: "What is the strapping speed of the MH-102A Automatic Strapping Machine?",
        answer:
          "The MH-102A offers a strapping speed of approximately 2.5 seconds per strap. This helps improve productivity in packaging and dispatch operations.",
      },
      {
        question: "What strap sizes are compatible with the MH-102A Automatic Strapping Machine?",
        answer:
          "The machine supports strap widths ranging from 9 mm to 15 mm and strap thicknesses between 0.55 mm and 1.0 mm. The strap frame can be selected according to the required strap width.",
      },
      {
        question: "What are the main technical specifications of the MH-102A Automatic Strapping Machine?",
        answer:
          "The MH-102A operates on a 380V, 50/60 Hz three-phase power supply with 1.4 KW power consumption. It has a standard frame size of 800 \u00d7 600 mm, an adjustable tension range of 0\u201360 kg, and a load-bearing capacity of 100 kg.",
      },
    ],
  }),
  "/bottle-labelling-machine": createProductPageSchemas({
    slug: "bottle-labelling-machine",
    name: "Semi Auto Bottle Labelling Machine",
    description:
      "Semi Auto Bottle Labelling Machine - Efficient machine designed for accurate bottle labelling and smooth packaging operations.",
    faqs: [
      {
        question: "What is a Semi Auto Bottle Labelling Machine?",
        answer:
          "A Semi Auto Bottle Labelling Machine is used to apply labels accurately to bottles, jars, and other containers. It helps maintain consistent label placement and improves packaging efficiency.",
      },
      {
        question: "What models are available in the LT Series?",
        answer:
          "Bhawani Machines offers three models: LT-50 for standard round bottles, LT-50D for round bottles with a date coder, and LT-60 for flat-surface labelling.",
      },
      {
        question: "What is the working speed of the Bottle Labelling Machine?",
        answer:
          "The LT-50 and LT-50D operate at 20\u201340 pieces per minute, while the LT-60 operates at 25\u201340 pieces per minute.",
      },
      {
        question: "How accurate is the labelling process?",
        answer:
          "All three models provide label placement accuracy of \u00b11 mm, supported by microchip computer control and high-precision sensors.",
      },
      {
        question: "What are the power requirements of the Bottle Labelling Machine?",
        answer:
          "The machines operate on 220 V, 50 Hz. Power consumption is 100 W for LT-50, 150 W for LT-50D, and 120 W for LT-60. The LT-60 requires an air pressure of 0.4\u20130.6 MPa.",
      },
    ],
  }),
  "/bottle-labelling-machine-auto": createProductPageSchemas({
    slug: "bottle-labelling-machine-auto",
    name: "Automatic Labelling Machine",
    description:
      "Automatic Labelling Machine - Efficient machine designed for accurate product labelling and smooth packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is an Automatic Labelling Machine used for?",
        answer:
          "An Automatic Labelling Machine applies labels to containers without manual feeding. It is suitable for round bottles, flat containers, cosmetic jars, sauce bottles, beverage bottles, cartons, and boxes.",
      },
      {
        question: "Which models are available in the Automatic Labelling Machine series?",
        answer:
          "Bhawani Machines offers three models: LT-150, LT-150 N, and LT-160. The LT-150 and LT-150 N are designed for round surfaces, while the LT-160 is designed for flat surfaces.",
      },
      {
        question: "What is the working speed of the Automatic Labelling Machine?",
        answer:
          "The LT-150 and LT-150 N offer a working speed of 25\u201350 pieces per minute. The LT-160 operates at 25\u201340 pieces per minute.",
      },
      {
        question: "What is the label placement accuracy of these machines?",
        answer:
          "All three models provide label placement accuracy of \u00b11 mm. They use microchip computer control and high-precision sensors for consistent labelling.",
      },
      {
        question: "What are the power and label size requirements of the machine?",
        answer:
          "All models operate on 220 V, 50 Hz. The LT-150 uses 400 W, the LT-150 N uses 300 W, and the LT-160 uses 240 W. The minimum label sizes are 30 \u00d7 30 mm for the LT-150 series and 30 \u00d7 40 mm for the LT-160. The maximum label size is 150 \u00d7 180 mm.",
      },
    ],
  }),
  "/box-strapping-machine": createProductPageSchemas({
    slug: "box-strapping-machine",
    name: "Box Strapping Machines",
    description:
      "Box Strapping Machines - Efficient machines designed for secure box strapping and safe packaging operations.",
    brandName: "BHAWANI MACHINES",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Box Strapping Machine used for?",
        answer:
          "A Box Strapping Machine is used to secure cartons, boxes, and packages with plastic straps. It helps keep packages firmly closed and makes them easier to handle, store, and transport.",
      },
      {
        question: "Which models are available in the Box Strapping Machine range?",
        answer:
          "Bhawani Machines offers four models: AS-11NS (Single Motor), AS-11ND (Double Motor), AS-100H (Heavy Body), and TP-6000 (Automatic Strapping Machine).",
      },
      {
        question: "What is the strapping speed of these machines?",
        answer:
          "The AS-11NS operates at 2 seconds per strap, AS-11ND at 1.8 seconds per strap, AS-100H at 1.5 seconds per strap, and TP-6000 at 2 seconds per strap.",
      },
      {
        question: "What strap widths are supported by the Box Strapping Machines?",
        answer:
          "The AS-11NS, AS-11ND, and AS-100H support strap widths of 9\u201315 mm. The TP-6000 supports 9 mm and 12 mm straps.",
      },
      {
        question: "What are the power requirements of the Box Strapping Machine?",
        answer:
          "The AS-11NS, AS-11ND, and AS-100H operate on 220 V, 50 Hz power supply. The automatic TP-6000 model requires a 380 V three-phase power supply.",
      },
    ],
  }),
  "/can-sealing-machine-lt160": createProductPageSchemas({
    slug: "can-sealing-machine-lt160",
    name: "Can Sealing Machine",
    description:
      "Can Sealing Machine - Efficient machine designed for secure can sealing and reliable packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Can Sealing Machine used for?",
        answer:
          "A Can Sealing Machine is used to seal cylindrical cans securely. It is suitable for paper cans, ring-pull cans, tin cans, and aluminium cans.",
      },
      {
        question: "What is the sealing height range of the LT-160 Can Sealing Machine?",
        answer:
          "The LT-160 supports an adjustable sealing height ranging from 40 mm to 200 mm, making it suitable for different can sizes.",
      },
      {
        question: "What is the production speed of the LT-160 Can Sealing Machine?",
        answer:
          "The machine offers a sealing speed of 10\u201320 pieces per minute, depending on the can and operating conditions.",
      },
      {
        question: "What is the suitable can diameter for the LT-160 model?",
        answer:
          "The LT-160 Can Sealing Machine supports cans with diameters ranging from 35 mm to 126 mm.",
      },
      {
        question: "What are the technical specifications of the LT-160 Can Sealing Machine?",
        answer:
          "The machine operates on 220 V, 50 Hz power supply with 370 W power consumption. Its dimensions are 69 \u00d7 36 \u00d7 85 cm, and it weighs approximately 50 kg.",
      },
    ],
  }),
  "/cap-sealing-machine": createProductPageSchemas({
    slug: "cap-sealing-machine",
    name: "Handheld Cap Sealing Machine",
    description:
      "Handheld Cap Sealing Machine - Compact machine designed for secure bottle cap sealing and easy packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Handheld Cap Sealing Machine used for?",
        answer:
          "A Handheld Cap Sealing Machine is used to tighten and loosen threaded screw caps on bottles and containers. It provides convenient cap handling with adjustable torque control.",
      },
      {
        question: "Which types of caps can the HC-50 Handheld Cap Sealing Machine handle?",
        answer:
          "The HC-50 is suitable for plastic round caps, dropper caps, spout caps, and nozzle caps. It supports screw cap diameters ranging from 10 mm to 50 mm.",
      },
      {
        question: "What is the production speed of the HC-50 Cap Sealing Machine?",
        answer:
          "The HC-50 offers a production speed of 10\u201320 pieces per minute, depending on the cap type and operating conditions.",
      },
      {
        question: "What are the power requirements of the HC-50 model?",
        answer:
          "The machine operates on a 220 V, 50 Hz power supply and has a motor power of 80 W.",
      },
      {
        question: "What are the main features of the HC-50 Handheld Cap Sealing Machine?",
        answer:
          "The HC-50 is a lightweight, portable machine weighing approximately 2 kg. It features adjustable torque control, a dual tightening and loosening function, and a protective clutch to help prevent cap damage.",
      },
    ],
  }),
  "/cap-sealing-machine-desktop": createProductPageSchemas({
    slug: "cap-sealing-machine-desktop",
    name: "Desktop Cap Sealing Machine",
    description:
      "Desktop Cap Sealing Machine - Compact machine designed for secure bottle cap sealing and efficient packaging operations",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: desktopCapSealingFaqs,
  }),
  "/cap-sealing-machine-ropp": createProductPageSchemas({
    slug: "cap-sealing-machine-ropp",
    name: "ROPP Cap Sealing Machine",
    description:
      "ROPP Cap Sealing Machine - Efficient machine designed for secure aluminium cap sealing and reliable packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: desktopCapSealingFaqs,
  }),
  "/carton-sealing-machine": createProductPageSchemas({
    slug: "carton-sealing-machine",
    name: "Carton Sealing Machine",
    description:
      "Carton Sealing Machine - Efficient machine designed for secure carton sealing and smooth packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    productsBreadcrumbName: "Our Product",
    faqs: [
      {
        question: "What is a Carton Sealing Machine used for?",
        answer:
          "A Carton Sealing Machine is used to seal the top and bottom of cardboard boxes with adhesive tape. It is suitable for corrugated cartons, shipping boxes, e-commerce packages, and heavy export boxes.",
      },
      {
        question: "What is the model number of the Carton Sealing Machine?",
        answer:
          "Bhawani Machines offers the Carton Sealing Machine under model FXJ-6050. It is designed for continuous and uniform carton sealing.",
      },
      {
        question: "What is the sealing speed of the FXJ-6050 Carton Sealing Machine?",
        answer:
          "The FXJ-6050 offers a sealing speed of up to 20 metres per minute, making it suitable for packaging operations that require continuous box sealing.",
      },
      {
        question: "What tape widths are supported by the FXJ-6050 model?",
        answer:
          "The machine supports standard adhesive tape widths ranging from 48 mm to 72 mm.",
      },
      {
        question: "What are the technical specifications of the FXJ-6050 Carton Sealing Machine?",
        answer:
          "The machine operates on a 220 V, 50 Hz power supply with 180 W power consumption. It supports box sizes from 200 \u00d7 150 mm to 500 \u00d7 600 mm. Its dimensions are 160 \u00d7 74 \u00d7 159 cm, and it weighs 145 kg.",
      },
    ],
  }),
  "/case-erector": createProductPageSchemas({
    slug: "case-erector",
    name: "Case Erector",
    description:
      "Case Erector - Efficient machine designed for automatic carton forming and consistent box preparation for packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Case Erector Machine used for?",
        answer:
          "A Case Erector Machine is used to automatically open flat-packed corrugated cartons, fold their flaps, and prepare them for filling and packaging. It helps reduce manual work and improves packaging efficiency.",
      },
      {
        question: "What is the model number of the Case Erector Machine?",
        answer:
          "Bhawani Machines offers the Case Erector under model CF-20TX. It is designed for automatic carton opening and erecting operations.",
      },
      {
        question: "What is the production speed of the CF-20TX Case Erector?",
        answer:
          "The CF-20TX operates at a speed of approximately 12 cases per minute, making it suitable for medium-speed packaging lines.",
      },
      {
        question: "What carton sizes can the CF-20TX Case Erector handle?",
        answer:
          "The machine supports minimum carton dimensions of 250 \u00d7 150 \u00d7 190 mm and maximum dimensions of 550 \u00d7 390 \u00d7 400 mm (L \u00d7 W \u00d7 H).",
      },
      {
        question: "What are the technical specifications of the CF-20TX Case Erector?",
        answer:
          "The machine operates on a 220 V, 50 Hz power supply and requires 6 kg/cm\u00b2 air pressure. It supports tape widths of 4.8\u20137.5 cm, measures 2005 \u00d7 1950 \u00d7 1285 mm, and weighs 600 kg.",
      },
    ],
  }),
  "/coding-machine": createProductPageSchemas({
    slug: "coding-machine",
    name: "Online Ribbon Coding Machine",
    description:
      "Online Ribbon Coding Machine - Efficient machine designed for clear printing of batch numbers, manufacturing dates, and expiry details on packaging.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    productsBreadcrumbName: "our Products",
    faqs: [
      {
        question: "What is an Online Ribbon Coding Machine used for?",
        answer:
          "An Online Ribbon Coding Machine is used to print production dates, expiry dates, batch numbers, and other important information on packaging materials. It is suitable for plastic bags, paper bags, food packaging, and pharmaceutical products.",
      },
      {
        question: "Which models are available in the HP-241G Series?",
        answer:
          "Bhawani Machines offers three models: HP-241G 400, HP-241G 500, and HP-241G 600. These models are available with different frame sizes to suit packaging line requirements.",
      },
      {
        question: "What is the printing speed of the HP-241G Ribbon Coding Machine?",
        answer:
          "The HP-241G Series offers a printing speed of up to 120 times per minute, supporting regular coding operations in packaging lines.",
      },
      {
        question: "How many lines can the Online Ribbon Coding Machine print?",
        answer:
          "The HP-241G Series supports printing from 1 to 4 lines. It uses a thermal ribbon measuring 30 \u00d7 100 mm for clear and durable printing.",
      },
      {
        question: "What are the technical specifications of the HP-241G Series?",
        answer:
          "The machine operates on a 220 V, 50 Hz power supply with 180 W power consumption. It supports a letter size of 2 \u00d7 3 \u00d7 15 mm. The available frame sizes are 400 mm, 500 mm, and 600 mm, and each model weighs approximately 9 kg.",
      },
    ],
  }),
  "/coding-machine-cij": createProductPageSchemas({
    slug: "coding-machine-cij",
    name: "Continuous Inkjet Printer (CIJ)",
    description:
      "Continuous Inkjet Printer - Efficient printing machine designed for clear and continuous coding of product details on packaging.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    productsBreadcrumbName: "our Products",
    faqs: [
      {
        question: "What is a Continuous Inkjet Printer (CIJ) used for?",
        answer:
          "A Continuous Inkjet Printer is used to print variable information such as manufacturing dates, expiry dates, batch numbers, traceability codes, and logos on products and packaging surfaces.",
      },
      {
        question: "What is the model number of the Continuous Inkjet Printer?",
        answer:
          "Bhawani Machines offers the Continuous Inkjet Printer under model PM-3001+. It is designed for high-speed, non-contact coding applications.",
      },
      {
        question: "What is the maximum printing speed of the PM-3001+ CIJ Printer?",
        answer:
          "The PM-3001+ offers a maximum printing speed of up to 285 metres per minute, making it suitable for high-speed production lines.",
      },
      {
        question: "Which materials can be printed using the PM-3001+ CIJ Printer?",
        answer:
          "The machine supports printing on metals, plastics, PVC, glass bottles, and flexible packaging materials.",
      },
      {
        question: "What are the technical specifications of the PM-3001+ Continuous Inkjet Printer?",
        answer:
          "The printer supports up to 5 print lines, with a print height of 1.2\u201315 mm. It features a 10.1-inch high-resolution touchscreen, 220V AC input voltage, and a filter change interval of 6,000 hours.",
      },
    ],
  }),
  "/coding-machine-tij": createProductPageSchemas({
    slug: "coding-machine-tij",
    name: "Thermal Inkjet Printer (QM Series)",
    description:
      "Thermal Inkjet Printer (QM Series) - Efficient printing machine designed for clear printing of batch numbers, dates, and product details on packaging.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Thermal Inkjet Printer (TIJ) used for?",
        answer:
          "A Thermal Inkjet Printer is used to print variable information such as manufacturing dates, expiry dates, batch numbers, barcodes, logos, and product details on packaging materials.",
      },
      {
        question: "Which models are available in the QM Series Thermal Inkjet Printer?",
        answer:
          "Bhawani Machines offers two models: QM-860 (Handheld) and QM-5001 (Online). The QM-860 is designed for portable manual printing, while the QM-5001 can be integrated into conveyor lines.",
      },
      {
        question: "What is the printing resolution of the QM Series Thermal Inkjet Printer?",
        answer:
          "Both models offer a printing resolution of 600 DPI, helping produce clear and high-quality text, logos, and barcodes.",
      },
      {
        question: "Which materials can be printed using the QM Series TIJ Printer?",
        answer:
          "The printers support printing on cardboard, plastic, metal, and glass surfaces. They use solvent-based or water-based ink cartridges.",
      },
      {
        question: "What are the technical specifications of the QM Series Thermal Inkjet Printer?",
        answer:
          "The QM Series offers a printing height of 1\u201312.7 mm and a printing speed of 0\u201350 metres per minute. It features a TIJ 2.5 thermal foaming nozzle, a 4.3-inch intelligent screen, and a printing distance of 2\u20135 mm.",
      },
    ],
  }),
  "/coding-machine-tij-7000": createProductPageSchemas({
    slug: "coding-machine-tij-7000",
    name: "Thermal Inkjet Printer 7000 Series",
    description:
      "Thermal Inkjet Printer 7000 Series - Efficient printing machine designed for clear and accurate product coding on packaging.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    productsBreadcrumbName: "our Products",
    faqs: [
      {
        question: "What is a Thermal Inkjet Printer 7000 Series used for?",
        answer:
          "The Thermal Inkjet Printer 7000 Series is used to print manufacturing dates, expiry dates, batch numbers, barcodes, and variable product information on packaging materials. It is suitable for high-speed production and conveyor lines.",
      },
      {
        question: "Which models are available in the Thermal Inkjet Printer 7000 Series?",
        answer:
          "Bhawani Machines offers two models: QM-7001 and QM-7002. The QM-7001 supports single-head printing, while the QM-7002 supports dual-head printing for increased printing height.",
      },
      {
        question: "What is the maximum printing height of the QM-7000 Series?",
        answer:
          "The QM-7001 supports a printing height of 1\u201312.7 mm, while the QM-7002 supports a printing height of 1\u201325.4 mm.",
      },
      {
        question: "What is the printing speed and resolution of the QM-7000 Series?",
        answer:
          "Both models offer a printing speed of 0\u201370 metres per minute and a printing resolution of 600 DPI for clear and accurate coding.",
      },
      {
        question: "Which materials can be printed using the QM-7000 Series Thermal Inkjet Printer?",
        answer:
          "The printer supports printing on cardboard, plastic, metal, and glass surfaces. It is compatible with solvent-based and water-based ink cartridges.",
      },
    ],
  }),
  "/continuous-band-sealer": createProductPageSchemas({
    slug: "continuous-band-sealer",
    name: "Continuous Band Sealer",
    description:
      "Continuous Band Sealer - Efficient sealing machine designed for continuous pouch sealing and secure packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Continuous Band Sealer used for?",
        answer:
          "A Continuous Band Sealer is used to seal plastic bags and pouches continuously using heat and pressure. It is suitable for packaging food products, powders, liquids, and other industrial materials.",
      },
      {
        question: "Which models are available in the FR-900 Continuous Band Sealer series?",
        answer:
          "Bhawani Machines offers FR-900 Horizontal and FR-900 Vertical models. Both models are available with Mild Steel (MS) and Stainless Steel (SS) body options.",
      },
      {
        question: "What is the sealing speed of the FR-900 Continuous Band Sealer?",
        answer:
          "The FR-900 offers an adjustable sealing speed of 0\u201312 metres per minute, making it suitable for continuous packaging operations.",
      },
      {
        question: "What is the sealing temperature and width of the FR-900 model?",
        answer:
          "The machine supports an adjustable temperature range of 0\u2013300\u00b0C and a sealing width of 6\u201312 mm. It can handle sealing thicknesses from 0.02 mm to 0.80 mm.",
      },
      {
        question: "What are the technical specifications of the FR-900 Continuous Band Sealer?",
        answer:
          "The machine operates on a 220 V, 50 Hz power supply with 500 W power consumption. The horizontal model weighs 25 kg, while the vertical model weighs 30 kg. Both models support a conveyor load of up to 5 kg.",
      },
    ],
  }),
  "/continuous-band-sealer-1100": createProductPageSchemas({
    slug: "continuous-band-sealer-1100",
    name: "Continuous Band Sealer",
    description:
      "Continuous Band Sealer - Reliable machine designed for continuous sealing of pouches and bags for secure packaging.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Continuous Band Sealer FR-1100 used for?",
        answer:
          "The FR-1100 Continuous Band Sealer is used to seal heavy bags and pouches continuously using heat and pressure. It is suitable for bulk powders, agricultural products, chemicals, and other industrial packaging applications.",
      },
      {
        question: "What is the maximum loading capacity of the FR-1100 Continuous Band Sealer?",
        answer:
          "The FR-1100 has a loading capacity of up to 25 kg. It can handle heavy bags with product heights ranging from 80 mm to 600 mm.",
      },
      {
        question: "What is the sealing speed of the FR-1100 model?",
        answer:
          "The FR-1100 offers an adjustable sealing speed of 0\u201312 metres per minute, making it suitable for continuous packaging operations.",
      },
      {
        question: "What are the sealing width and temperature range of the FR-1100?",
        answer:
          "The machine supports a sealing width of 6\u201312 mm and an adjustable temperature range of 0\u2013300\u00b0C for sealing different packaging materials.",
      },
      {
        question: "What are the technical specifications of the FR-1100 Continuous Band Sealer?",
        answer:
          "The machine operates on a 220 V, 50 Hz power supply with 1235 W power consumption. It has a mild steel body, dimensions of 1243 \u00d7 580 \u00d7 1228 mm, and a total weight of 80 kg.",
      },
    ],
  }),
  "/conveyor": createProductPageSchemas({
    slug: "conveyor",
    name: "Conveyor Belts",
    description:
      "Conveyor Belts - Efficient material handling solutions designed for smooth product movement and continuous packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Conveyor Belt used for?",
        answer:
          "A Conveyor Belt is used to move products from one point to another during packaging and production operations. It is suitable for packaging lines, coding and marking, product transfer, and sorting stations.",
      },
      {
        question: "Which models are available in the CB Series Conveyor Belt?",
        answer:
          "Bhawani Machines offers two models: CB-250 and CB-350. These models are designed for different product-width requirements in industrial packaging lines.",
      },
      {
        question: "What is the product width supported by the CB Series Conveyor Belt?",
        answer:
          "The CB-250 supports a product width of 200 mm, while the CB-350 supports a product width of 300 mm.",
      },
      {
        question: "What is the speed and handling capacity of the Conveyor Belt?",
        answer:
          "Both models feature variable speed control, allowing the conveying speed to be adjusted according to production requirements. Their listed capacity is 20\u201340 pieces per minute.",
      },
      {
        question: "What are the technical specifications of the CB Series Conveyor Belt?",
        answer:
          "Both models operate on a 220 V, 50 Hz power supply. The CB-250 has 60 W power consumption and weighs 25 kg, while the CB-350 has 120 W power consumption and weighs 35 kg.",
      },
    ],
  }),
  "/double-nozzle-filling-machine": createProductPageSchemas({
    slug: "double-nozzle-filling-machine",
    name: "Double Nozzle Filling Machine",
    description:
      "Double Nozzle Filling Machine - Efficient machine designed for simultaneous filling of two containers with accurate and consistent results.",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Double Nozzle Filling Machine used for?",
        answer:
          "A Double Nozzle Filling Machine is used to fill two containers simultaneously with liquids or pastes. It is suitable for edible oils, shampoos, lotions, sauces, honey, liquid beverages, and other packaging applications.",
      },
      {
        question: "Which models are available in the Double Nozzle Filling Machine series?",
        answer:
          "Bhawani Machines offers two models: G2WY1000 for liquid filling and G2WG1000 for both liquid and paste filling.",
      },
      {
        question: "What is the filling capacity of the G2WY and G2WG models?",
        answer:
          "Both models support a filling range of 100 ml to 1000 ml, making them suitable for different container sizes.",
      },
      {
        question: "What is the working speed and filling accuracy of the Double Nozzle Filling Machine?",
        answer:
          "Both models offer a working speed of 5\u201330 bottles per minute (bpm) with a filling accuracy of \u2264 \u00b11%.",
      },
      {
        question: "What are the technical specifications of the Double Nozzle Filling Machine?",
        answer:
          "Both models operate on a 220 V, 50 Hz power supply with 500 W power consumption. They require 0.4\u20130.6 MPa air pressure. The G2WY1000 weighs 40 kg, while the G2WG1000 weighs 53 kg.",
      },
    ],
  }),
  "/edge-sealing-machine": createProductPageSchemas({
    slug: "edge-sealing-machine",
    name: "Edge Sealing Machine",
    description:
      "Edge Sealing Machine - Efficient machine designed for secure edge sealing of packages and smooth packaging operations",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is an Edge Sealing Machine used for?",
        answer:
          "An Edge Sealing Machine is used to seal carton edges during packaging. It helps secure cartons with tape and supports an organised carton-packing process.",
      },
      {
        question: "Which model is available for the Edge Sealing Machine?",
        answer:
          "Bhawani Machines offers the MH-FJ-P1 model for automatic carton edge sealing.",
      },
      {
        question: "What are the main features of the MH-FJ-P1 Edge Sealing Machine?",
        answer:
          "The machine has an automatic carton pusher that moves the next carton only after the previous carton is sealed. It also allows manual adjustment of carton width and height.",
      },
      {
        question: "What carton sizes can the machine handle?",
        answer:
          "The minimum carton size is 340 \u00d7 200 \u00d7 200 mm, while the maximum carton size is 670 \u00d7 480 \u00d7 500 mm (L \u00d7 W \u00d7 H).",
      },
      {
        question: "What are the technical specifications of the Edge Sealing Machine?",
        answer:
          "The MH-FJ-P1 operates on 220V, 50Hz power and requires 0.4\u20130.6 MPa air pressure. It supports tape widths of 4.8\u20137.5 cm, has machine dimensions of 2200 \u00d7 1240 \u00d7 1620 mm, and weighs 280 kg.",
      },
    ],
  }),
  "/filling-machine": createProductPageSchemas({
    slug: "filling-machine",
    name: "Particle Filling Machine - Table Type",
    description:
      "Particle Filling Machine - Table Type - Compact machine designed for accurate filling of particles and granules into containers.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Particle Filling Machine used for?",
        answer:
          "A Particle Filling Machine is used to measure and fill granules, powders, and other non-sticky solid materials into pouches or containers. It is suitable for products such as rice, flour, coffee beans, seeds, nuts, dry fruits, and small components.",
      },
      {
        question: "Which models are available in the GF Series Particle Filling Machine?",
        answer:
          "The GF Series is available in four models: GF-100 and GF-500 with single filling heads, and GF-100D and GF-500D with double filling heads.",
      },
      {
        question: "What is the filling capacity of the GF Series?",
        answer:
          "The GF-100 and GF-100D models support a filling range of 1\u2013100 g per head. The GF-500 and GF-500D models support 5\u2013500 g per head.",
      },
      {
        question: "What is the working speed of the Particle Filling Machine?",
        answer:
          "The working speed depends on the model. GF-100 operates at 10\u201315 bags per minute, GF-100D at 20\u201330 bags per minute, GF-500 at 5\u201315 bags per minute, and GF-500D at 10\u201330 bags per minute.",
      },
      {
        question: "What are the main features of the GF Series Particle Filling Machine?",
        answer:
          "The machine features microcomputer intelligent control, adjustable filling speed, an infrared sensor for filling accuracy, and a strong vibration system for smooth material flow. It operates on 220V, 50Hz power and offers filling precision of \u00b11%.",
      },
    ],
  }),
  "/flow-wrap-machine": createProductPageSchemas({
    slug: "flow-wrap-machine",
    name: "Flow Wrap Machine",
    description:
      "Flow Wrap Machine - Efficient machine designed for wrapping products in protective film for secure and hygienic packaging.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Flow Wrap Machine used for?",
        answer:
          "A Flow Wrap Machine is used to pack individual solid products in a continuous film. It creates sealed packages and is suitable for biscuits, bakery products, chocolates, candies, soaps, cosmetics, hardware parts, trays, boxes, and stationery.",
      },
      {
        question: "Which models are available in the BG350 Series Flow Wrap Machine?",
        answer:
          "Bhawani Machines offers two models: BG350DAN and BG350XDAN. Both are designed for horizontal packaging of individual solid products.",
      },
      {
        question: "What are the main features of the BG350 Series Flow Wrap Machine?",
        answer:
          "The machine uses a three-servo system for precise operation and synchronization. It has touchscreen controls, stores up to 99 product sizes, and maintains cutting accuracy within 2 mm.",
      },
      {
        question: "What is the packing speed of the BG350 Series?",
        answer:
          "The BG350DAN model offers a packing speed of 40\u2013230 bags per minute. The BG350XDAN model has a packing speed of up to 25 metres per minute.",
      },
      {
        question: "What are the technical specifications of the Flow Wrap Machine?",
        answer:
          "Both models operate on 220V, 50Hz power with a 2.4 kW rating. They support film widths of 120\u2013340 mm and a maximum product height of 60 mm. The maximum film roll diameter is 320 mm.",
      },
    ],
  }),
  "/induction-sealing-machine": createProductPageSchemas({
    slug: "induction-sealing-machine",
    name: "Manual Induction Sealing Machine",
    description:
      "Manual Induction Sealing Machine - Compact machine designed for secure induction sealing of bottle caps and container openings",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Manual Induction Sealing Machine used for?",
        answer:
          "A Manual Induction Sealing Machine is used to seal non-metallic plastic and glass bottles with aluminium foil. It creates an airtight, tamper-evident seal that helps prevent leakage and maintain product freshness.",
      },
      {
        question: "Which models are available in the Manual Induction Sealing Machine?",
        answer:
          "Bhawani Machines offers two models: DGYF-200, with a sealing range of 20\u201380 mm, and DGYF-600C, with a sealing range of 20\u2013130 mm.",
      },
      {
        question: "Which products can be sealed using this machine?",
        answer:
          "The machine is suitable for plastic bottles, glass bottles, cosmetics, pharmaceutical products, beverages, and chemicals. It is designed for non-metallic threaded bottles.",
      },
      {
        question: "What is the sealing speed of the Manual Induction Sealing Machine?",
        answer:
          "The machine offers a sealing speed of 0\u201330 pieces per minute. The actual speed may depend on the bottle and sealing requirements.",
      },
      {
        question: "What are the technical specifications of the Manual Induction Sealing Machine?",
        answer:
          "Both models operate on 220V, 50Hz power with a 500W rating and an air-cooling system. The DGYF-200 weighs approximately 2.5 kg, while the DGYF-600C weighs approximately 6.5 kg.",
      },
    ],
  }),
  "/induction-sealing-machine-continuous": createProductPageSchemas({
    slug: "induction-sealing-machine-continuous",
    name: "Continuous Induction Sealing Machine",
    description:
      "Continuous Induction Sealing Machine - Efficient machine designed for continuous induction sealing of bottle caps and container openings.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Continuous Induction Sealing Machine used for?",
        answer:
          "A Continuous Induction Sealing Machine is used to seal non-metallic plastic and glass bottles with aluminium foil. It uses electromagnetic induction to create secure seals and is suitable for cosmetics, pharmaceutical products, beverages, and chemicals.",
      },
      {
        question: "Which models are available in the Continuous Induction Sealing Machine?",
        answer:
          "Bhawani Machines offers two models: LGYF-2000, with 2000W power and a sealing range of 20\u2013130 mm, and LGYF-6000, with 600W power and a sealing range of 20\u201380 mm.",
      },
      {
        question: "What are the main features of the Continuous Induction Sealing Machine?",
        answer:
          "The machine features an integrated conveyor belt, electronic stepless speed adjustment, voltage and ammeters for monitoring, and a forced air-cooling system. It is designed for continuous operation in automated packaging lines.",
      },
      {
        question: "What is the sealing speed of the LGYF Series?",
        answer:
          "The LGYF Series offers an adjustable sealing speed of up to 12 metres per minute. The conveyor speed can be adjusted to match production requirements.",
      },
      {
        question: "What are the technical specifications of the Continuous Induction Sealing Machine?",
        answer:
          "Both models operate on 220V, 50Hz power and support bottle heights of 40\u2013300 mm. The LGYF-2000 weighs approximately 40 kg, while the LGYF-6000 weighs approximately 26 kg. Their sealing ranges are 20\u2013130 mm and 20\u201380 mm, respectively.",
      },
    ],
  }),
  "/l-sealing-machine": createProductPageSchemas({
    slug: "l-sealing-machine",
    name: "L Sealing Machine",
    description:
      "L Sealing Machine - Efficient machine designed for precise film cutting and sealing to provide secure product packaging.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is an L Sealing Machine used for?",
        answer:
          "An L Sealing Machine is used to seal products with shrink film by creating an L-shaped seal around the product. It is suitable for packaging boxes, books, stationery, hardware, electronics, and other products using POF, PE, and PVC shrink films.",
      },
      {
        question: "Which models are available in the L Sealing Machine?",
        answer:
          "Bhawani Machines offers two models: LT450L with an integrated conveyor and FQL 450 A, a pneumatic industrial L-Sealer.",
      },
      {
        question: "What are the main features of the LT450L L Sealing Machine?",
        answer:
          "The LT450L features automatic shrink film feeding, smooth film tension control, precise cutting, and an integrated outfeed conveyor. It can also be connected to production lines and shrink tunnels.",
      },
      {
        question: "What is the production capacity of the L Sealing Machine?",
        answer:
          "The LT450L offers a production speed of 0\u201320 pieces per minute, while the FQL 450 A operates at 15\u201330 bags per minute.",
      },
      {
        question: "What are the technical specifications of the L Sealing Machine?",
        answer:
          "Both models operate on 220V, 50Hz power. The LT450L has 1 KW power and a sealing size of 400 \u00d7 300 mm. The FQL 450 A has 1.35 KW power and a sealing size of 560 \u00d7 440 mm. Their weights are 66 kg and 300 kg, respectively.",
      },
    ],
  }),
  "/large-particle-filling-machine": createProductPageSchemas({
    slug: "large-particle-filling-machine",
    name: "Particle Filling Machine - Floor Standing",
    description:
      "Particle Filling Machine - Floor Standing - Efficient machine designed for accurate filling of particles and granules into containers.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Floor Standing Particle Filling Machine used for?",
        answer:
          "A Floor Standing Particle Filling Machine is used to measure and fill granules, seeds, grains, dry fruits, coffee beans, and other non-sticky solid materials into bags or containers. It is suitable for high-volume packaging applications.",
      },
      {
        question: "Which models are available in the Floor Standing Particle Filling Machine?",
        answer:
          "Bhawani Machines offers four models: GF-1000, GF-1000D, GF-5000, and GF-C1000. These models are designed for different filling capacities and packaging requirements.",
      },
      {
        question: "What is the filling capacity of the GF Series models?",
        answer:
          "The GF-1000 and GF-1000D offer a filling range of 10\u20131000 g. The GF-1000D has a double-head filling arrangement. The GF-5000 and GF-C1000 support a filling range of 50\u20135000 g.",
      },
      {
        question: "What is the working speed of the Floor Standing Particle Filling Machine?",
        answer:
          "The GF-1000 operates at 10\u201320 bags per minute, while the GF-1000D operates at 20\u201330 bags per minute. The GF-5000 and GF-C1000 models offer a speed of 5\u201315 bags per minute.",
      },
      {
        question: "What are the main features of the Floor Standing Particle Filling Machine?",
        answer:
          "The machine features microcomputer intelligent control, adjustable filling speed, an infrared sensor for filling accuracy, and a digital display controller. It operates on 220V, 50Hz power and offers filling precision of \u00b11%.",
      },
    ],
  }),
  "/liquid-filling-machine": createProductPageSchemas({
    slug: "liquid-filling-machine",
    name: "Digital Liquid Filling Machine",
    description:
      "Digital Liquid Filling Machine - Efficient machine designed for accurate liquid filling with easy digital controls.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Digital Liquid Filling Machine used for?",
        answer:
          "A Digital Liquid Filling Machine is used to measure and fill low-viscosity liquids into bottles and containers. It is suitable for water, milk, juices, sanitizers, syrups, oils, and other liquid beverages.",
      },
      {
        question: "Which models are available in the Digital Liquid Filling Machine?",
        answer:
          "Bhawani Machines offers two models: LT-130 with a single filling head and LT-130D with double filling heads.",
      },
      {
        question: "What is the filling capacity of the LT-130 and LT-130D models?",
        answer:
          "The LT-130 supports a filling range of 5\u20133500 ml, while the LT-130D can fill 5\u20133500 ml through each of its two filling heads.",
      },
      {
        question: "What are the main features of the Digital Liquid Filling Machine?",
        answer:
          "The machine features a digital control panel for adjusting filling speed and time. It offers pedal switch and automatic operating modes, along with an anti-drip function for clean and accurate filling.",
      },
      {
        question: "What are the technical specifications of the Digital Liquid Filling Machine?",
        answer:
          "Both models operate on 220V, 50Hz power. The LT-130 has a power rating of 30W, while the LT-130D has 60W. Both offer a maximum suction height of 2 metres, a maximum flow rate of 3.2 L/min per head, and a repeat error of less than 0.5%.",
      },
    ],
  }),
  "/manual-paste-filling-machine": createProductPageSchemas({
    slug: "manual-paste-filling-machine",
    name: "Manual Paste Filling Machine",
    description:
      "Manual Paste Filling Machine - Compact machine designed for accurate filling of paste products into containers.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Manual Paste Filling Machine used for?",
        answer:
          "A Manual Paste Filling Machine is used to fill pastes, creams, gels, and viscous liquids into containers. It is suitable for small and medium businesses, laboratories, and daily chemical applications.",
      },
      {
        question: "Which models are available in the Manual Paste Filling Machine series?",
        answer:
          "Bhawani Machines offers two models: A03-100, which uses a hand pressure lever, and A02-50, which uses a pneumatic pedal for filling.",
      },
      {
        question: "What is the filling capacity of the A03-100 and A02-50 models?",
        answer:
          "The A03-100 model supports a filling range of 5\u2013100 ml, while the A02-50 model supports 5\u201350 ml. Both models have a 10-litre hopper capacity.",
      },
      {
        question: "What is the filling speed of the Manual Paste Filling Machine?",
        answer:
          "The A03-100 model offers a filling speed of 20\u201330 bottles per minute, while the A02-50 model operates at 20\u201360 bottles per minute.",
      },
      {
        question: "What are the main features of the Manual Paste Filling Machine?",
        answer:
          "The machine offers manual and pneumatic working modes, different hopper options, and food-grade stainless steel contact parts. Available hopper configurations include standard, vertical with mixer, mixer with heater, and horizontal mixer.",
      },
    ],
  }),
  "/paging-machine": createProductPageSchemas({
    slug: "paging-machine",
    name: "Paging Machine (Friction Feeder)",
    description:
      "Paging Machine (Friction Feeder) - Efficient machine designed for smooth feeding and separation of labels, sheets, and packaging materials.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Paging Machine used for?",
        answer:
          "A Paging Machine, also known as a Friction Feeder, is used to separate stacked flat products and feed them individually onto a conveyor belt. It is suitable for empty pouches, paper bags, flat cartons, cards, and labels.",
      },
      {
        question: "Which model is available in the Paging Machine?",
        answer:
          "Bhawani Machines offers the CPM-300 Paging Machine, designed for automatic feeding and separation of flat products in packaging and production lines.",
      },
      {
        question: "What are the main features of the CPM-300 Paging Machine?",
        answer:
          "The machine provides high-speed feeding, adjustable product-size settings, and accurate separation of individual products. It can be integrated with inkjet printers, TIJ coders, and labelling machines to automate coding and labelling processes.",
      },
      {
        question: "What is the working speed of the CPM-300 Paging Machine?",
        answer:
          "The CPM-300 offers an adjustable feeding speed of 0\u201360 metres per minute. Its speed can be adjusted according to product size and production requirements.",
      },
      {
        question: "What are the technical specifications of the CPM-300 Paging Machine?",
        answer:
          "The machine operates on 220V, 50Hz power with a 120W rating. It supports product widths of 50\u2013350 mm and lengths of 65\u2013500 mm. Its dimensions are 1400 \u00d7 350 \u00d7 700 mm, and it weighs 30 kg.",
      },
    ],
  }),
  "/paste-filling-machine": createProductPageSchemas({
    slug: "paste-filling-machine",
    name: "Paste Filling Machine",
    description:
      "Paste Filling Machine - Efficient machine designed for accurate filling of paste products into containers for smooth packaging operations.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Pneumatic Paste Filling Machine used for?",
        answer:
          "A Pneumatic Paste Filling Machine is used to fill thick liquids, creams, gels, and pastes into bottles or containers. It is suitable for cosmetic creams, bath gels, shampoos, honey, syrups, viscous oils, sauces, and ketchups.",
      },
      {
        question: "Which models are available in the G1WG Series Paste Filling Machine?",
        answer:
          "Bhawani Machines offers four models: G1WG100, G1WG500, G1WG1000, and G1WG5000. Each model is designed for a different filling capacity.",
      },
      {
        question: "What is the filling capacity of the G1WG Series models?",
        answer:
          "The G1WG100 supports 10\u2013100 ml, G1WG500 supports 50\u2013500 ml, G1WG1000 supports 100\u20131000 ml, and G1WG5000 supports 500\u20135000 ml.",
      },
      {
        question: "What are the main features of the Pneumatic Paste Filling Machine?",
        answer:
          "The machine uses a pneumatic piston system with a high-capacity top hopper. It features an anti-drip filling nozzle, adjustable filling range, and adjustable filling speed for consistent filling of thick liquids and pastes.",
      },
      {
        question: "What are the technical specifications of the G1WG Series Paste Filling Machine?",
        answer:
          "All four models operate on 220V, 50Hz power with a 500W rating. They offer a working speed of 5\u201330 bottles per minute, filling accuracy of \u2264 \u00b11%, and require 0.4\u20130.6 MPa air pressure. Machine weight ranges from 33 kg to 50 kg, depending on the model.",
      },
    ],
  }),
  "/pneumatic-liquid-filling-machine": createProductPageSchemas({
    slug: "pneumatic-liquid-filling-machine",
    name: "Pneumatic Liquid Filling Machine",
    description:
      "Pneumatic Liquid Filling Machine - Efficient machine designed for accurate liquid filling using pneumatic operation.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Pneumatic Liquid Filling Machine used for?",
        answer:
          "A Pneumatic Liquid Filling Machine is used to fill liquids into bottles and containers using a compressed-air-operated piston system. It is suitable for edible oils, milk, cream, juices, beverages, liquid soaps, sanitizers, syrups, honey, and cosmetic lotions.",
      },
      {
        question: "Which models are available in the G1WY Series Pneumatic Liquid Filling Machine?",
        answer:
          "Bhawani Machines offers four models: G1WY100, G1WY500, G1WY1000, and G1WY5000. Each model supports a different filling range to meet various packaging requirements.",
      },
      {
        question: "What is the filling capacity of the G1WY Series models?",
        answer:
          "The G1WY100 supports 10\u2013100 ml, G1WY500 supports 50\u2013500 ml, G1WY1000 supports 100\u20131000 ml, and G1WY5000 supports 500\u20135000 ml.",
      },
      {
        question: "What are the main features of the Pneumatic Liquid Filling Machine?",
        answer:
          "The machine uses a pneumatic piston filling system for accurate and repeatable filling. It features stainless steel construction, adjustable piston feed speed, and an easy-to-clean design suitable for food, beverage, and medical applications.",
      },
      {
        question: "What are the technical specifications of the G1WY Series Pneumatic Liquid Filling Machine?",
        answer:
          "All four models operate on 220V, 50Hz power with a 20W rating. They offer a working speed of 5\u201330 bottles per minute, filling accuracy of \u2264 \u00b11%, and require 0.4\u20130.6 MPa air pressure. Machine weight ranges from 20 kg to 35 kg, depending on the model.",
      },
    ],
  }),
  "/powder-filling-machine": createProductPageSchemas({
    slug: "powder-filling-machine",
    name: "Powder Filling Machine",
    description:
      "Powder Filling Machine - Efficient machine designed for accurate filling of powder products into containers and pouches.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Powder Filling Machine used for?",
        answer:
          "A Powder Filling Machine is used to measure and fill fine powders into pouches, bottles, and containers. It is suitable for spices, masala, herbs, pharmaceutical powders, chemical powders, flour, baking ingredients, and cosmetic powders.",
      },
      {
        question: "Which models are available in the Powder Filling Machine?",
        answer:
          "Bhawani Machines offers two models: VPF-1000, a floor-standing auger filler with a servo motor, and TPF-300, a tabletop auger filler with a stepper motor.",
      },
      {
        question: "What is the filling capacity of the VPF-1000 and TPF-300 models?",
        answer:
          "The VPF-1000 supports a filling range of 10\u20132000 g, while the TPF-300 supports 0.5\u20131000 g. Both models are designed for different powder packaging requirements.",
      },
      {
        question: "What is the filling speed of the Powder Filling Machine?",
        answer:
          "The VPF-1000 offers a filling speed of 15\u201330 bags per minute, while the TPF-300 operates at 15\u201325 bags per minute.",
      },
      {
        question: "What are the main features of the Powder Filling Machine?",
        answer:
          "The machine uses auger filling technology for accurate and consistent powder filling. It features a touchscreen HMI, adjustable settings, and customizable screw sizes. The VPF-1000 has a 25-litre hopper, while the TPF-300 has a 10-litre hopper.",
      },
    ],
  }),
  "/shrink-wrapping-machine": createProductPageSchemas({
    slug: "shrink-wrapping-machine",
    name: "Shrink Wrapping Machine",
    description:
      "Shrink Wrapping Machine - Efficient machine designed to wrap products with protective shrink film for secure packaging.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Shrink Wrapping Machine used for?",
        answer:
          "A Shrink Wrapping Machine is used to wrap products with heat-shrinkable film. It helps protect products from dust, tampering, and handling damage while providing neat packaging.",
      },
      {
        question: "Which products can be packed using the BS and BSG Series?",
        answer:
          "These machines are suitable for bottles and cans, cartons, boxes, books, paper reams, cosmetics, toiletries, food trays, sweets, hardware, and daily chemical products.",
      },
      {
        question: "Which shrink films are compatible with these machines?",
        answer:
          "The BS and BSG Series machines are designed to work with PVC, POF, and PE shrink films.",
      },
      {
        question: "What are the available models of Shrink Wrapping Machines?",
        answer:
          "Bhawani Machines offers four models: BS-3020, BS-4525, BSG-4525, and BSG-4535. They differ in power, tunnel size, loading capacity, and machine dimensions.",
      },
      {
        question: "What are the main features of the BS and BSG Series?",
        answer:
          "The machines use infrared radiation for heat shrinking and include electronic variable speed control and a solid-state temperature regulator for reliable packaging performance.",
      },
    ],
  }),
  "/stretch-wrapping-machine": createProductPageSchemas({
    slug: "stretch-wrapping-machine",
    name: "Stretch Wrapping Machine",
    description:
      "Stretch Wrapping Machine - Efficient machine designed to wrap products with stretch film for secure storage and transportation.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Stretch Wrapping Machine used for?",
        answer:
          "A Stretch Wrapping Machine is used to wrap cartons, boxes, and parcels with stretch film. It helps protect packages from dust, moisture, and transit damage while keeping the load stable.",
      },
      {
        question: "Which products can be packed using the DBC-800 Series?",
        answer:
          "The DBC-800 Series is suitable for corrugated boxes, courier parcels, cartons, books, paper reams, electronics, appliances, luggage, and export cargo.",
      },
      {
        question: "What are the available models of the Stretch Wrapping Machine?",
        answer:
          "Bhawani Machines offers two models: DBC-800 (Electrical) and DBC-800S (Pneumatic). Both are designed for box and parcel stretch wrapping.",
      },
      {
        question: "What is the maximum wrapping size and loading capacity?",
        answer:
          "Both models support a maximum wrapping size of 900 \u00d7 900 \u00d7 900 mm. The DBC-800 supports a maximum loading weight of 30 kg, while the DBC-800S supports up to 80 kg.",
      },
      {
        question: "What are the main features of the DBC-800 Series?",
        answer:
          "The machines feature adjustable wrapping revolutions, simple controls, and a stretch film dispenser. They operate at a wrapping speed of 30 revolutions per minute and support film thicknesses of 17\u201335 microns.",
      },
    ],
  }),
  "/vacuum-packaging-machine": createProductPageSchemas({
    slug: "vacuum-packaging-machine",
    name: "Vacuum Packaging Machine",
    description:
      "Vacuum Packaging Machine - Efficient machine designed to remove air from packages and provide secure, airtight product packaging.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Vacuum Packaging Machine used for?",
        answer:
          "A Vacuum Packaging Machine removes air from the packaging pouch and seals it securely. It helps protect products from oxidation, moisture, mildew, and insects while extending their storage life.",
      },
      {
        question: "Which products can be packed using the DZ Series Vacuum Packaging Machine?",
        answer:
          "The DZ Series is suitable for meat and poultry, seafood, cheese and dairy products, dry fruits, nuts, electronic parts, and medical devices.",
      },
      {
        question: "What are the available models of the Single Chamber Vacuum Packaging Machine?",
        answer:
          "Bhawani Machines offers four models: DZ-260 L, DZ-260, DZ-500/2E, and DZ-645/2E. These models differ in chamber dimensions, sealing length, and vacuum pump capacity.",
      },
      {
        question: "What is the sealing length of the DZ Series models?",
        answer:
          "The DZ-260 L and DZ-260 models have a sealing length of 260 mm. The DZ-500/2E offers 500 mm, while the DZ-645/2E offers 645 mm sealing length.",
      },
      {
        question: "What are the main features of the DZ Series Vacuum Packaging Machine?",
        answer:
          "The DZ Series features adjustable vacuum settings, variable sealing temperature, and a strong sealing bar for airtight packaging. It operates on 220V, 50Hz power supply.",
      },
    ],
  }),
  "/vacuum-packaging-machine-double": createProductPageSchemas({
    slug: "vacuum-packaging-machine-double",
    name: "Vacuum Packaging Machine (Double Chamber)",
    description:
      "Vacuum Packaging Machine (Double Chamber) - Efficient machine designed for continuous vacuum sealing and airtight packaging of products.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Double Chamber Vacuum Packaging Machine used for?",
        answer:
          "A Double Chamber Vacuum Packaging Machine removes air from packaging and seals products to support storage and protection. It is suitable for meat, seafood, dairy products, nuts, grains, medical devices, and industrial parts.",
      },
      {
        question: "Which models are available in the Double Chamber Vacuum Packaging Machine series?",
        answer:
          "Bhawani Machines offers two models: DZ-500/2SB and DZ-600/2SB. Both are designed for commercial and industrial vacuum packaging applications.",
      },
      {
        question: "How does a double chamber vacuum packaging machine improve packaging productivity?",
        answer:
          "The machine has two chambers, allowing operators to load products in one chamber while the other performs vacuuming and sealing. This helps reduce waiting time and improve packaging output.",
      },
      {
        question: "What are the main features of the Double Chamber Vacuum Packaging Machine?",
        answer:
          "Key features include dual vacuum pumps, four sealing bars, adjustable sealing temperature, time-based vacuum control, and a streamlined vacuum extraction and sealing process.",
      },
      {
        question: "What are the technical specifications of the DZ-500/2SB and DZ-600/2SB models?",
        answer:
          "Both models operate at 380 V and have a 1500 W motor. The DZ-500/2SB has a 500 mm sealing length and weighs 140 kg, while the DZ-600/2SB has a 600 mm sealing length and weighs 170 kg.",
      },
    ],
  }),
  "/vacuum-packaging-machine-outside": createProductPageSchemas({
    slug: "vacuum-packaging-machine-outside",
    name: "Vacuum Packaging Machine (Outside Chamber)",
    description:
      "Vacuum Packaging Machine (Outside Chamber) - Compact machine designed for air removal and secure vacuum packaging of products.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is an Outside Chamber Vacuum Packaging Machine used for?",
        answer:
          "An Outside Chamber Vacuum Packaging Machine is used to remove air from packaging and seal products. It is suitable for fresh produce, meat, poultry, dry foods, electronic parts, medical supplies, and hardware components.",
      },
      {
        question: "Which models are available in the Outside Chamber Vacuum Packaging Machine range?",
        answer:
          "Bhawani Machines offers two models: VS-500TT (Table Type) and VS-600 (Full Table Standing). Both are designed for versatile vacuum packaging applications.",
      },
      {
        question: "What are the main functions of an Outside Chamber Vacuum Packaging Machine?",
        answer:
          "The machine offers three functions in one unit: vacuuming, sealing, and inflation. This provides flexibility for different packaging requirements.",
      },
      {
        question: "How does an Outside Chamber Vacuum Packaging Machine help preserve products?",
        answer:
          "The vacuum packaging process reduces exposure to air and moisture. It helps prevent oxidation, mildew, insect damage, and moisture-related deterioration, extending product storage life.",
      },
      {
        question: "What is the difference between the VS-500TT and VS-600 models?",
        answer:
          "The VS-500TT is a table-type model, while the VS-600 is a full-table standing model. The VS-500TT uses hand pressure, whereas the VS-600 uses a pneumatic system. Both models have a listed dimension of 270 \u00d7 270 \u00d7 700 mm.",
      },
    ],
  }),
  "/web-sealer-machine": createProductPageSchemas({
    slug: "web-sealer-machine",
    name: "Web Sealer Machine",
    description:
      "Web Sealer Machine - Efficient machine designed for continuous film sealing and secure packaging of products.",
    offerUrl: "https://bhawanimachines.com",
    homeUrl: "https://bhawanimachines.com",
    faqs: [
      {
        question: "What is a Web Sealer Machine used for?",
        answer:
          "A Web Sealer Machine is used for automatic sleeve wrapping and shrink packaging of products such as beverage bottles, cans, glass jars, cartons, and multipacks.",
      },
      {
        question: "Which models are available in the Web Sealer Machine?",
        answer:
          "Bhawani Machines offers the LT-5040 A Web Sealer and BSE-6040 Shrink Tunnel. These machines work together to provide an automated sealing and shrink-wrapping solution.",
      },
      {
        question: "Can the Web Sealer Machine pack products with and without bottom trays?",
        answer:
          "Yes, the machine is suitable for wrapping bottles, cans, and multipack products with or without bottom trays.",
      },
      {
        question: "What are the main features of the Web Sealer Machine?",
        answer:
          "Key features include automatic sleeve wrapping, a shrink tunnel, a super cooling system, simple operation, low maintenance, and electromagnetic safety switches to prevent sealing errors.",
      },
      {
        question: "What are the technical specifications of the LT-5040 A and BSE-6040 models?",
        answer:
          "The LT-5040 A operates at 1.8 kW, while the BSE-6040 shrink tunnel operates at 20 kW. Both use a 380 V three-phase supply. The packing speed is 0\u20138 pieces per minute for the LT-5040 A and 0\u201310 pieces per minute for the BSE-6040.",
      },
    ],
  }),
  "/automatic-counting-and-packing-machines-manufacturer-in-maharashtra": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Automatic Counting and Packing Machine Manufacturer in Maharashtra",
      image: "https://bhawanimachines.com/images/automatic-pouch-agf-100-four-head.jpg",
      description:
        "Bhawani Machines is a leading manufacturer, supplier, and trader of Automatic Counting and Packing Machines (single, double, and four head optical counting and pouch packaging machines) in Maharashtra.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/automatic-counting-and-packing-machines-manufacturer-in-maharashtra",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Automatic Pouch Packing Machine",
          item: "https://bhawanimachines.com/automatic-pouch-packing-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Automatic Counting and Packing Machine Manufacturer in Maharashtra",
          item: "https://bhawanimachines.com/automatic-counting-and-packing-machines-manufacturer-in-maharashtra",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is an automatic counting and packing machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It's a machine that dispenses a set quantity of product into a pouch and seals it automatically. That replaces manual portioning, so packs are faster and more consistent.",
          },
        },
        {
          "@type": "Question",
          name: "What kinds of products can it pack?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Products such as flour, rice, grains, coffee beans, seeds, nuts, dry fruits and small components suit these machines. Non-sticky solid particles and powders work best.",
          },
        },
        {
          "@type": "Question",
          name: "What is the difference between single and four head machines?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A single head machine fills one pouch at a time, while a four head machine has four independent filling heads and delivers much higher output.",
          },
        },
        {
          "@type": "Question",
          name: "How fast does it run?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Speed depends on the model. The 100 series single and double head machines run at roughly 10 to 25 bags per minute, and the four head models reach up to 40 bags per minute.",
          },
        },
        {
          "@type": "Question",
          name: "Can the machine be customized for my product?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. If your product, pack size or counting requirement is specific, contact Bhawani Machines, and the team will discuss a setup that fits.",
          },
        },
      ],
    },
  ],
  "/automatic-pouch-packing-machines-manufacturer-in-maharashtra": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Automatic Pouch Packing Machine Manufacturer in Maharashtra",
      image: "https://bhawanimachines.com/images/automatic-pouch-ags-100.jpg",
      description:
        "Bhawani Machines is a leading manufacturer, supplier, and trader of Automatic Pouch Packing Machines in Maharashtra. Form-fill-seal machines from 100 to 5000 Series & Four Head.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/automatic-pouch-packing-machines-manufacturer-in-maharashtra",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Automatic Pouch Packing Machine",
          item: "https://bhawanimachines.com/automatic-pouch-packing-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Automatic Pouch Packing Machine Manufacturer in Maharashtra",
          item: "https://bhawanimachines.com/automatic-pouch-packing-machines-manufacturer-in-maharashtra",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What products can an automatic pouch packing machine handle?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The 100 Series suits non-sticky solid particles and powders, such as flour, rice and grains, coffee beans, seeds, nuts, dry fruits and small components.",
          },
        },
        {
          "@type": "Question",
          name: "Which pouch sealing styles are available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Centre sealing, side sealing and 4-side sealing are available, and bag formers can be changed to suit different pouch sizes.",
          },
        },
        {
          "@type": "Question",
          name: "Should I choose an electric or pneumatic drive?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Electric needs no air supply, while pneumatic uses compressed air. Share your workshop set-up with our team and they'll recommend the better fit.",
          },
        },
        {
          "@type": "Question",
          name: "How many pouches can the machine make per minute?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The 100 Series runs at roughly 10 to 25 bags a minute, depending on the model. Higher series are available for greater output.",
          },
        },
        {
          "@type": "Question",
          name: "Can the machine be customized for my product?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We build machines to match production requirements, so share your product, pouch size and filling range and we'll advise what suits you.",
          },
        },
      ],
    },
  ],
  "/liquid-packing-machines-manufacturer-in-maharashtra": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Liquid Packing Machine Manufacturer in Maharashtra",
      image: "https://bhawanimachines.com/images/liquid-filling-lt-130.jpg",
      description:
        "Bhavani Machines is a leading manufacturer, supplier, and trader of Liquid Packing Machines (LT Series: LT-130 single head & LT-130D double head digital liquid fillers) in Maharashtra.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/liquid-packing-machines-manufacturer-in-maharashtra",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Digital Liquid Filling Machine",
          item: "https://bhawanimachines.com/liquid-filling-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Liquid Packing Machine Manufacturer in Maharashtra",
          item: "https://bhawanimachines.com/liquid-packing-machines-manufacturer-in-maharashtra",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does a liquid packing machine do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It fills a set amount of liquid into a bottle or container automatically, so you don\u2019t have to measure and pour each one by hand.",
          },
        },
        {
          "@type": "Question",
          name: "Which liquid machines does Bhavani Machines offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We offer the Digital Liquid Filling Machine in two models: LT-130 with a single head and LT-130D with a double head.",
          },
        },
        {
          "@type": "Question",
          name: "What kinds of liquid can it fill?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Thin liquids such as water, milk, juice, sanitizer, alcohol, syrups and oils are all suitable.",
          },
        },
        {
          "@type": "Question",
          name: "What fill volumes can I get?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Anywhere from 5 ml up to 3500 ml. You can set the filling speed and time on the digital panel.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I buy a liquid packing machine in Maharashtra?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can get one from Bhavani Machines in Pune. Reach out to the team for pricing, availability and delivery details.",
          },
        },
      ],
    },
  ],
  "/powder-packing-machines-manufacturer-in-maharashtra": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Powder Packing Machine Manufacturer in Maharashtra",
      image: "https://bhawanimachines.com/images/automatic-pouch-powder-apf.jpg",
      description:
        "Bhavani Machines is a leading manufacturer, supplier, and trader of Powder Packing Machines (APF Series: APF-100, APF-250, APF-1000 auger powder fillers) in Maharashtra.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/powder-packing-machines-manufacturer-in-maharashtra",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Automatic Pouch Packing Machine",
          item: "https://bhawanimachines.com/automatic-pouch-packing-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Powder Packing Machine Manufacturer in Maharashtra",
          item: "https://bhawanimachines.com/powder-packing-machines-manufacturer-in-maharashtra",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does a powder packing machine do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It fills a set amount of powder into a pouch and seals it automatically, so you don\u2019t have to weigh and seal each pack by hand.",
          },
        },
        {
          "@type": "Question",
          name: "Which powder packing machines does Bhavani Machines offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We offer the APF Series in three models: APF-100, APF-250 and APF-1000.",
          },
        },
        {
          "@type": "Question",
          name: "What kinds of powder can it pack?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Spices, flour, milk powder, cocoa powder, chemical powder and paint powder are all suitable.",
          },
        },
        {
          "@type": "Question",
          name: "What pack sizes can I get?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Depending on the model, anywhere from 3 g up to 1000 g. You can also adjust the pack weight and bag length.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I buy a powder packing machine in Maharashtra?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can get one from Bhavani Machines in Pune. Reach out to the team for pricing, availability and delivery details.",
          },
        },
      ],
    },
  ],
  "/semi-automatic-pouch-packing-machines-manufacturer-in-maharashtra": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Semi Automatic Pouch Packing Machine Manufacturer in Maharashtra",
      image: "https://bhawanimachines.com/images/particle-filling-gf-1000.webp",
      description:
        "Bhawani Machines is a leading manufacturer, supplier, and trader of Semi Automatic Pouch Packing Machines (GF Series particle fillers and continuous band sealers) in Maharashtra.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/semi-automatic-pouch-packing-machines-manufacturer-in-maharashtra",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Automatic Pouch Packing Machine",
          item: "https://bhawanimachines.com/automatic-pouch-packing-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Semi Automatic Pouch Packing Machine Manufacturer in Maharashtra",
          item: "https://bhawanimachines.com/semi-automatic-pouch-packing-machines-manufacturer-in-maharashtra",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What's the difference between semi-automatic and automatic pouch packing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "In a semi-automatic set-up, an operator positions the pouch and the machine doses it. In an automatic machine, forming, filling and sealing happen in one cycle.",
          },
        },
        {
          "@type": "Question",
          name: "How accurate is the filling?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The GF Series is rated at plus or minus 1 per cent. Accuracy also depends on the product, so share yours with our team for guidance.",
          },
        },
        {
          "@type": "Question",
          name: "Can one machine fill both powders and granules?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, it suits non-sticky solid particles and powders such as flour, rice, coffee, seeds and dry fruits. Sticky products need a different machine.",
          },
        },
        {
          "@type": "Question",
          name: "How do I choose between the 100 g and 500 g models?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Pick by pack size. The GF-100 fills 1 to 100 g, and the GF-500 fills 5 to 500 g. Tell us your pouch sizes and we'll recommend one.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need a separate sealer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, the filled pouch is closed on a sealer. We offer continuous band sealers that suit foil, plastic and multi-layer pouches.",
          },
        },
      ],
    },
  ],
  "/snacks-packing-machines-manufacturer-in-maharashtra": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Snacks Packing Machine Manufacturer in Maharashtra",
      image: "https://bhawanimachines.com/images/flow-wrap-machine.jpg",
      description:
        "Bhawani Machines is a leading manufacturer, supplier, and trader of Snacks Packing Machines (flow wrap and vertical pouch packing machines for chips, namkeen, wafers, nuts) in Maharashtra.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/snacks-packing-machines-manufacturer-in-maharashtra",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Flow Wrap Machine",
          item: "https://bhawanimachines.com/flow-wrap-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Snacks Packing Machine Manufacturer in Maharashtra",
          item: "https://bhawanimachines.com/snacks-packing-machines-manufacturer-in-maharashtra",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is a snack packing machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is a machine that measures out a quantity of snacks, puts it into a pouch or wrapper and seals it, usually automatically, so packs are faster and more consistent than hand packing.",
          },
        },
        {
          "@type": "Question",
          name: "Which snacks can be packed on these machines?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Pouch packing machines handle items like snacks, nuts, seeds, pulses and dry fruits, while flow wrap machines suit biscuits, bakery items and chocolates. Share your product with our team to confirm the best fit.",
          },
        },
        {
          "@type": "Question",
          name: "What pouch sealing styles are available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Center sealing, side sealing and four-side sealing options are available on pouch packing models. The right style depends on how you want the finished pack to look.",
          },
        },
        {
          "@type": "Question",
          name: "How fast is a snack packing machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Speed depends on the model and your product. Multi-head pouch packing machines are listed at 20 to 60 pouches per minute, and flow wrap models can run faster for suitable products.",
          },
        },
        {
          "@type": "Question",
          name: "Can Bhawani Machines build a customised machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. If your pack size, product or output target is specific, contact the team, and they will discuss a machine tailored to your requirements.",
          },
        },
      ],
    },
  ],
  "/vacuum-packing-machines-manufacturer-in-maharashtra": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Vacuum Packing Machine Manufacturer in Maharashtra",
      image: "https://bhawanimachines.com/images/vacuum-packaging-dz-260-l.jpg",
      description:
        "Bhawani Machines is a leading manufacturer, supplier, and trader of Vacuum Packing Machines (DZ series single chamber, tabletop, and heavy double chamber machines) in Maharashtra.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/vacuum-packing-machines-manufacturer-in-maharashtra",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Vacuum Packaging Machine",
          item: "https://bhawanimachines.com/vacuum-packaging-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vacuum Packing Machine Manufacturer in Maharashtra",
          item: "https://bhawanimachines.com/vacuum-packing-machines-manufacturer-in-maharashtra",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How does a vacuum packing machine work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You place the pouch in the chamber, the air is pumped out, and a heated seal bar closes the pouch before air returns. The result is a tight, airtight pack.",
          },
        },
        {
          "@type": "Question",
          name: "What is the difference between single and double chamber machines?",
          acceptedAnswer: {
            "@type": "Answer",
          
            text: "A single chamber machine seals one load at a time. A double chamber machine lets you load one chamber while the other seals, so output goes up.",
          },
        },
        {
          "@type": "Question",
          name: "Which products can be vacuum packed?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Meat, seafood, cheese, dry fruits and nuts are common, along with electronic parts and medical devices. Share your product with our team to confirm the best fit.",
          },
        },
        {
          "@type": "Question",
          name: "Can the sealing temperature and vacuum level be adjusted?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The vacuum is controlled with a time potentiometer, and the sealing temperature can be adjusted to suit different pouch thicknesses.",
          },
        },
        {
          "@type": "Question",
          name: "How do I choose the right model?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Start with your product, pouch size and daily volume. Share these with Bhawani Machines, and the team will suggest a suitable chamber size and model.",
          },
        },
      ],
    },
  ],
  "/automatic-counting-and-packing-machines-manufacturer-in-pune": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Automatic Counting and Packing Machine Manufacturer in Pune",
      image: "https://bhawanimachines.com/images/automatic-pouch-agf-100-four-head.jpg",
      description:
        "Bhawani Machines is a leading manufacturer, supplier, and trader of Automatic Counting and Packing Machines in Pune. Single, double, and four head packaging machinery.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/automatic-counting-and-packing-machines-manufacturer-in-pune",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "High-Speed Automated Pouch Packing",
          item: "https://bhawanimachines.com/automatic-pouch-packing-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Automatic Counting and Packing Machine Manufacturer in Pune",
          item: "https://bhawanimachines.com/automatic-counting-and-packing-machines-manufacturer-in-pune",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you make automatic counting and packing machines in Pune?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We build them in Pune and supply them to businesses in the city and nearby areas, with installation guidance and after-sales support.",
          },
        },
        {
          "@type": "Question",
          name: "What can I pack on these machines?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Flour, rice, grains, coffee beans, seeds, nuts, dry fruits and small components suit these machines. Non-sticky solid particles and powders work best.",
          },
        },
        {
          "@type": "Question",
          name: "Single head or four head, which one should I pick?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A single head machine fills one pouch at a time and suits smaller volumes. A four head machine has four independent filling heads and gives much higher output.",
          },
        },
        {
          "@type": "Question",
          name: "How fast does it run?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on the model. The 100 series single and double head machines run at roughly 10 to 25 bags per minute, and the four head models reach up to 40 bags per minute.",
          },
        },
        {
          "@type": "Question",
          name: "Can I see the machine working before I order?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Please call us before you visit, so we can set up a demo with your product.",
          },
        },
      ],
    },
  ],
  "/automatic-pouch-packing-machines-manufacturer-in-pune": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Automatic Pouch Packing Machine Manufacturer in Pune",
      image: "https://bhawanimachines.com/images/automatic-pouch-ags-100.jpg",
      description:
        "Bhawani Machines is a leading manufacturer, supplier, and trader of Automatic Pouch Packing Machines in Pune. Form-fill-seal machines from 100 to 5000 Series & Four Head.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/automatic-pouch-packing-machines-manufacturer-in-pune",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Automatic Pouch Packing Machine",
          item: "https://bhawanimachines.com/automatic-pouch-packing-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Automatic Pouch Packing Machine Manufacturer in Pune",
          item: "https://bhawanimachines.com/automatic-pouch-packing-machines-manufacturer-in-pune",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you provide automatic pouch packing machines in Pune?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We manufacture them in Pune and supply them to businesses in the city and nearby areas, with installation guidance and after-sales support from our local team.",
          },
        },
        {
          "@type": "Question",
          name: "Which products can I pack with the 100 Series?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It suits non-sticky solid particles and powders, such as flour, rice and grains, coffee beans, seeds, nuts, dry fruits and small components.",
          },
        },
        {
          "@type": "Question",
          name: "Can I see the machine working before I buy it?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Since our base is in Pune, you can visit us and see the machine in action. Call us first so we can plan a demo around your product.",
          },
        },
        {
          "@type": "Question",
          name: "How many pouches can the machine make per minute?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The 100 Series runs at roughly 10 to 25 bags a minute, depending on the model. Higher series are available for greater output.",
          },
        },
        {
          "@type": "Question",
          name: "Can the machine be customized for my product?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Share your product, pouch size and filling range, and we will advise what suits you best.",
          },
        },
      ],
    },
  ],
  "/liquid-packing-machines-manufacturer-in-pune": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Liquid Packing Machine Manufacturer in Pune",
      image: "https://bhawanimachines.com/images/liquid-filling-lt-130.jpg",
      description:
        "Bhawani Machines is a leading manufacturer, supplier, and trader of Liquid Packing Machines in Pune. Single & double head digital liquid filling machines from 5 ml to 3500 ml.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/liquid-packing-machines-manufacturer-in-pune",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Digital Liquid Filling Machine",
          item: "https://bhawanimachines.com/liquid-filling-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Liquid Packing Machine Manufacturer in Pune",
          item: "https://bhawanimachines.com/liquid-packing-machines-manufacturer-in-pune",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you make liquid filling machines in Pune?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We build the LT Series in Pune and supply to businesses in the city and nearby areas.",
          },
        },
        {
          "@type": "Question",
          name: "Which model should I pick, LT-130 or LT-130D?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The LT-130 has a single head and fills one container at a time. The LT-130D has a double head and fills two together, giving roughly twice the output. If you are just starting, the single head is often enough.",
          },
        },
        {
          "@type": "Question",
          name: "What liquids can it fill?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Thin liquids such as water, milk, juice, sanitizer, alcohol, syrups and oils are all suitable.",
          },
        },
        {
          "@type": "Question",
          name: "What fill volumes can I set?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Anywhere from 5 ml up to 3500 ml. You set the filling speed and time on the digital panel.",
          },
        },
        {
          "@type": "Question",
          name: "Do you help with installation and training?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our team gives installation guidance and operator training, and stays available for service after delivery.",
          },
        },
      ],
    },
  ],
  "/powder-packing-machines-manufacturer-in-pune": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Powder Packing Machine Manufacturer in Pune",
      image: "https://bhawanimachines.com/images/automatic-pouch-powder-apf.jpg",
      description:
        "Bhawani Machines is a leading manufacturer, supplier, and trader of Powder Packing Machines in Pune. APF Series automatic auger screw powder form-fill-seal machines.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/powder-packing-machines-manufacturer-in-pune",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Automatic Pouch Packing Machine",
          item: "https://bhawanimachines.com/automatic-pouch-packing-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Powder Packing Machine Manufacturer in Pune",
          item: "https://bhawanimachines.com/powder-packing-machines-manufacturer-in-pune",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you make powder packing machines in Pune?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We build the APF Series in Pune and supply to businesses in the city and nearby areas.",
          },
        },
        {
          "@type": "Question",
          name: "Which model should I choose?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on your pack size. APF-100 fills 3 to 100 g, APF-250 fills 5 to 250 g and APF-1000 fills 100 to 1000 g. Tell us your usual pack and we will suggest the right one.",
          },
        },
        {
          "@type": "Question",
          name: "What powders can it pack?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Spices, flour, milk powder, cocoa powder, chemical powder and paint powder are all suitable.",
          },
        },
        {
          "@type": "Question",
          name: "Can I change the pack weight and pouch size?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Pack weight, bag length and speed can be adjusted, and you can fit a different bag former to run another pouch width.",
          },
        },
        {
          "@type": "Question",
          name: "Do you help with installation and training?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our team gives installation guidance and operator training, and stays in touch for service after delivery.",
          },
        },
      ],
    },
  ],
  "/semi-automatic-pouch-packing-machines-manufacturer-in-pune": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Semi Automatic Pouch Packing Machine Manufacturer in Pune",
      image: "https://bhawanimachines.com/images/particle-filling-gf-1000.webp",
      description:
        "Bhawani Machines is a leading manufacturer, supplier, and trader of Semi Automatic Pouch Packing Machines in Pune. GF Series particle fillers and continuous band sealers.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/semi-automatic-pouch-packing-machines-manufacturer-in-pune",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Automatic Pouch Packing Machine",
          item: "https://bhawanimachines.com/automatic-pouch-packing-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Semi Automatic Pouch Packing Machine Manufacturer in Pune",
          item: "https://bhawanimachines.com/semi-automatic-pouch-packing-machines-manufacturer-in-pune",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is semi-automatic different from automatic pouch packing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. In a semi-automatic set-up, the operator places the pouch and the machine measures the product. In an automatic machine, forming, filling and sealing all happen in one cycle.",
          },
        },
        {
          "@type": "Question",
          name: "How accurate is the filling?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The GF Series is rated at plus or minus 1 percent. Results also depend on your product, so tell us what you pack and we will guide you.",
          },
        },
        {
          "@type": "Question",
          name: "Can the same machine fill powders and granules?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, it works for non-sticky solid particles and powders such as flour, rice, coffee, seeds and dry fruits. Sticky products need a different machine.",
          },
        },
        {
          "@type": "Question",
          name: "Which one should I take, the GF-100 or the GF-500?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on your pack size. The GF-100 fills 1 to 100 g and the GF-500 fills 5 to 500 g. Share your pouch sizes and we will tell you which is better for you.",
          },
        },
        {
          "@type": "Question",
          name: "Can I come and see the machine in Pune?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Please call us before you visit, so we can set up a demo with your type of product.",
          },
        },
      ],
    },
  ],
  "/snacks-packing-machines-manufacturer-in-pune": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Snacks Packing Machine Manufacturer in Pune",
      image: "https://bhawanimachines.com/images/flow-wrap-machine.jpg",
      description:
        "Bhawani Machines is a leading manufacturer, supplier, and trader of Snacks Packing Machines in Pune. High-speed multi-head pouch packers & BG350 flow wrap machines.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/snacks-packing-machines-manufacturer-in-pune",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Flow Wrap Machine",
          item: "https://bhawanimachines.com/flow-wrap-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Snacks Packing Machine Manufacturer in Pune",
          item: "https://bhawanimachines.com/snacks-packing-machines-manufacturer-in-pune",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you supply snacks packing machines in Pune?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We make them in Pune and supply them to snack makers in the city and nearby areas, with installation help and after-sales service from our own team.",
          },
        },
        {
          "@type": "Question",
          name: "What snacks can I pack?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Pouch packing machines handle snacks, nuts, seeds, pulses and dry fruits, while flow wrap machines suit biscuits, bakery items and chocolates. Tell us your product and we will confirm the best fit.",
          },
        },
        {
          "@type": "Question",
          name: "Which pouch sealing styles do you have?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Center sealing, side sealing and four-side sealing are available on pouch packing models. The right one depends on how you want your finished pack to look.",
          },
        },
        {
          "@type": "Question",
          name: "How fast does the machine run?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on the model and the product. Multi-head pouch packing machines are listed at 20 to 60 pouches per minute, and flow wrap models can run faster for suitable products.",
          },
        },
        {
          "@type": "Question",
          name: "Can I see a machine before I buy it?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Please call us before you visit, so we can arrange a demo that suits your product.",
          },
        },
      ],
    },
  ],
  "/vacuum-packing-machines-manufacturer-in-pune": [
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Vacuum Packing Machine Manufacturer in Pune",
      image: "https://bhawanimachines.com/images/vacuum-packaging-dz-260-l.jpg",
      description:
        "Bhawani Machines is a leading manufacturer, supplier, and trader of Vacuum Packing Machines in Pune. Single chamber DZ series & double chamber industrial packaging machines.",
      brand: {
        "@type": "Brand",
        name: "Bhawani Machines",
      },
      offers: {
        "@type": "Offer",
        url: "https://bhawanimachines.com/vacuum-packing-machines-manufacturer-in-pune",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          price: "0",
          valueAddedTaxIncluded: "false",
        },
        availability: "https://schema.org/InStock",
        description: "Price On Request",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bhawanimachines.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Extend Shelf Life with Reliable Vacuum Sealing",
          item: "https://bhawanimachines.com/vacuum-packaging-machine/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vacuum Packing Machine Manufacturer in Pune",
          item: "https://bhawanimachines.com/vacuum-packing-machines-manufacturer-in-pune",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you make vacuum packing machines in Pune?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We manufacture them in Pune and supply to businesses in the city and nearby areas, with installation guidance and after-sales support.",
          },
        },
        {
          "@type": "Question",
          name: "How does a vacuum packing machine work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You place the pouch in the chamber, the air is pumped out, and a heated seal bar closes the pouch before air returns. The result is a tight, airtight pack.",
          },
        },
        {
          "@type": "Question",
          name: "Should I take a single chamber or a double chamber machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A single chamber machine seals one load at a time and suits smaller runs. A double chamber machine lets you load one chamber while the other seals, which is better when your volumes are high.",
          },
        },
        {
          "@type": "Question",
          name: "Can the vacuum level and sealing temperature be changed?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The vacuum is controlled with a time potentiometer, and the sealing temperature can be adjusted to suit different pouch thicknesses.",
          },
        },
        {
          "@type": "Question",
          name: "Can I see a machine working before I buy it?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Please call us before you visit, so we can arrange a demo with your type of product.",
          },
        },
      ],
    },
  ],
};
