export const LOCATIONS_CONFIG = {
  maharashtra: {
    key: 'maharashtra',
    name: 'Maharashtra',
    state: 'Maharashtra',
    tagline: 'Leading Industrial Packaging Machine Supplier Across Maharashtra',
    headline: 'Packaging Machinery Manufacturer in Maharashtra',
    regionFocus: 'Serving Mumbai, Thane, Pune, Nashik, Aurangabad, Nagpur, Kolhapur, Solapur and all MIDC Industrial Corridors across Maharashtra.',
    whyChooseUs: [
      {
        title: 'Statewide Delivery & Installation',
        desc: 'Prompt on-site installation, machine setup, and operational training across all manufacturing hubs and MIDC zones in Maharashtra.'
      },
      {
        title: 'Certified Heavy-Duty Engineering',
        desc: 'Manufactured with high-grade SS-304/SS-316 stainless steel, heavy-duty frames, and precision electronic components for 24/7 continuous duty.'
      },
      {
        title: 'Rapid After-Sales Technical Support',
        desc: 'Dedicated technical response team and readily available inventory of spare parts to eliminate operational downtime.'
      },
      {
        title: 'Customized Packaging Automation',
        desc: 'Customized form-fill-seal, bagging, vacuum, and filling solutions tailored to FMCG, agricultural, chemical, and food processing lines in Maharashtra.'
      }
    ]
  },
  pune: {
    key: 'pune',
    name: 'Pune',
    state: 'Maharashtra',
    tagline: 'Direct Pune Factory Manufacturer & Rapid Support Center',
    headline: 'Packaging Machinery Manufacturer in Pune',
    regionFocus: 'Direct factory dispatch from our Pune manufacturing facility in Ambegaon Bk., Katraj-Narhe Road. Serving Bhosari, Chakan, Talwade, PCMC, Hadapsar, Shirwal & Ranjangaon.',
    whyChooseUs: [
      {
        title: 'Local Pune Manufacturing Facility',
        desc: 'Visit our Pune manufacturing plant to see live machine demonstrations, trial test your sample products, and inspect build quality.'
      },
      {
        title: 'Same-Day Spares & Field Service',
        desc: 'Instant engineer visits and same-day genuine spare parts dispatch across PCMC, Chakan, Bhosari, Hadapsar, and Pirangut industrial clusters.'
      },
      {
        title: 'Factory-Direct Pricing',
        desc: 'Get direct manufacturer pricing without intermediary markups, backed by complete warranty and factory support.'
      },
      {
        title: 'Turnkey Line Integration in Pune',
        desc: 'End-to-end integration with existing conveyors, coding printers, labelling machines, and automated checkweighers in Pune factories.'
      }
    ]
  }
};

export const MACHINE_DEFINITIONS = [
  {
    slug: 'automatic-pouch-packing-machines',
    name: 'Automatic Pouch Packing Machines',
    shortName: 'Automatic Pouch Packing',
    category: 'Auto Form-Fill-Seal (FFS)',
    tagline: 'High-Precision Automated Weighing, Pouch Forming, Filling & Sealing',
    maharashtraUrl: '/automatic-pouch-packing-machines-manufacturer-in-maharashtra',
    puneUrl: '/automatic-pouch-packing-machines-manufacturer-in-pune',
    images: [
      {
        id: 'ags-100',
        src: '/images/automatic-pouch-ags-100.webp',
        alt: 'Automatic Pouch Packing Machine - Single Head AGS-100',
        name: 'AGS - 100 Series',
        subtext: 'Single Head (1 - 100 g)',
        badge: 'AGS-100 Single Head'
      },
      {
        id: 'agd-100',
        src: '/images/automatic-pouch-agd-100.webp',
        alt: 'Automatic Pouch Packing Machine - Double Head AGD-100',
        name: 'AGD - 100 Series',
        subtext: 'Double Head (1 - 100 g x 2)',
        badge: 'AGD-100 Double Head'
      },
      {
        id: 'ags-500',
        src: '/images/automatic-pouch-ags-500.webp',
        alt: 'Automatic Pouch Packing Machine - AGS-500 Series',
        name: 'AGS - 500 Series',
        subtext: 'Medium Weight (50 - 500 g)',
        badge: 'AGS-500 Series'
      }
    ],
    overview: 'Our Automatic Pouch Packing Machines are engineered for fully automated Form-Fill-Seal (FFS) packaging of granular, particle, and free-flowing items. Equipped with high-speed microcomputer controls and precision load cell weighing sensors, these machines ensure uniform bag sizing, leak-proof sealing, and maximum production speed with minimal material wastage.',
    features: [
      {
        icon: 'fas fa-microchip',
        title: 'Microcomputer Digital Control',
        desc: 'Intuitive digital PLC display enables swift adjustment of pouch length, filling weight, sealing temperature, and batch counts.'
      },
      {
        icon: 'fas fa-shield-alt',
        title: 'Food-Grade SS 304 Construction',
        desc: 'All product contact parts are crafted from mirror-polished stainless steel compliant with stringent food safety and GMP norms.'
      },
      {
        icon: 'fas fa-cogs',
        title: 'Flexible Sealing Configurations',
        desc: 'Supports Center Sealing, 3-Side Sealing, and 4-Side Sealing with interchangeable bag forming collars for multiple pouch widths.'
      },
      {
        icon: 'fas fa-tachometer-alt',
        title: 'Dual Speed Vibration Feeding',
        desc: 'Advanced dual-vibration hopper ensures ultra-precise dosing of both fragile grains and fine granules without jamming.'
      }
    ],
    applications: [
      'Tea & Coffee Beans',
      'Rice, Grains & Pulses',
      'Spices & Seasonings',
      'Seeds & Agro Products',
      'Dry Fruits & Nuts',
      'Sugar & Salt',
      'Confectionery & Candies',
      'Small Hardware Components'
    ],
    specifications: [
      { label: 'Voltage / Power', value: '220V 50Hz / 500W - 1200W' },
      { label: 'Filling Range', value: '1g - 100g / 50g - 500g (Model Dependent)' },
      { label: 'Packaging Speed', value: '20 - 45 pouches / minute' },
      { label: 'Pouch Formats', value: 'Center Seal, Back Seal, 3-Side Seal' },
      { label: 'Film Material', value: 'Laminated film, Aluminum foil, Filter paper' },
      { label: 'Accuracy', value: '± 0.2g to 1g (Product Dependent)' },
      { label: 'Air Pressure (Pneumatic)', value: '0.4 - 0.6 MPa (Optional Pulling)' }
    ]
  },

  {
    slug: 'semi-automatic-pouch-packing-machines',
    name: 'Semi Automatic Pouch Packing Machines',
    shortName: 'Semi Auto Pouch Packing',
    category: 'Semi-Automatic Packaging Line',
    tagline: 'Versatile, Cost-Effective Pouch Dosing & Continuous Band Sealing Systems',
    maharashtraUrl: '/semi-automatic-pouch-packing-machines-manufacturer-in-maharashtra',
    puneUrl: '/semi-automatic-pouch-packing-machines-manufacturer-in-pune',
    images: [
      {
        id: 'gf-1000',
        src: '/images/particle-filling-gf-1000.webp',
        alt: 'Semi Automatic Particle & Pouch Filling Machine GF-1000',
        name: 'GF - 1000 Series',
        subtext: 'Floor Type Dispenser (10 - 1000 g)',
        badge: 'GF-1000 Dispenser'
      },
      {
        id: 'fr-900',
        src: '/images/flow-wrap-fr900-horizontal-ss.webp',
        alt: 'Continuous Band Sealer FR-900 Stainless Steel',
        name: 'FR - 900 SS Band Sealer',
        subtext: 'High-Speed Heat Sealer',
        badge: 'FR-900 SS Sealer'
      },
      {
        id: 'gf-1000c',
        src: '/images/particle-filling-gf-1000c.webp',
        alt: 'Semi Automatic Particle & Pouch Packing System GF-1000C',
        name: 'GF - 1000C Combo',
        subtext: 'High-Speed Floor Standing Unit',
        badge: 'GF-1000C Combo'
      }
    ],
    overview: 'Our Semi Automatic Pouch Packing Machines offer the ideal balance between automation, budget-friendliness, and operational flexibility. Designed for small to medium scale packaging units, contract packers, and varied batch sizes, these machines combine precision pedal-activated product dosing with continuous conveyorized band heat sealing for pre-formed pouches and bags.',
    features: [
      {
        icon: 'fas fa-hand-pointer',
        title: 'Pedal & Sensor Actuation',
        desc: 'Operators can trigger rapid dispensing cycles via foot pedal or hands-free infrared optical proximity sensor.'
      },
      {
        icon: 'fas fa-stream',
        title: 'Continuous Band Heat Sealing',
        desc: 'Integrated conveyorized sealer handles unlimited pouch lengths with adjustable temperature controllers (0-300°C) and variable conveyor speeds.'
      },
      {
        icon: 'fas fa-sync',
        title: 'Rapid Product Changeover',
        desc: 'Fast cleanout hoppers and tool-less adjustments permit switching between differing products and pouch sizes in minutes.'
      },
      {
        icon: 'fas fa-print',
        title: 'Embossing & Date Coding',
        desc: 'Optional solid-ink coding wheels for printing batch numbers, manufacturing dates, and expiry dates directly on the seal line.'
      }
    ],
    applications: [
      'Grains, Cereals & Dal',
      'Whole Spices & Herb Powders',
      'Fertilizer & Agro Granules',
      'Chemicals & Detergents',
      'Namkeen & Fryums',
      'Flour & Besan in Pre-formed Bags',
      'Fasteners & Industrial Hardware',
      'Granular Pet Foods'
    ],
    specifications: [
      { label: 'Voltage / Power', value: '220V 50Hz / 650W' },
      { label: 'Dosing Capacity', value: '10g - 1000g / 50g - 5000g' },
      { label: 'Sealing Speed', value: '0 - 12 meters / minute' },
      { label: 'Sealing Width', value: '10 mm (Standard) / 12 mm' },
      { label: 'Pouch Types', value: 'Stand-up pouches, Zip pouches, Gusset bags, 3D Pouches' },
      { label: 'Pouch Materials', value: 'PE, PP, Foil laminates, Kraft paper pouches' },
      { label: 'Conveyor Load', value: 'Up to 5 kg standard (Heavy-duty option available)' }
    ]
  },

  {
    slug: 'snacks-packing-machines',
    name: 'Snacks Packing Machines',
    shortName: 'Snacks Packing Machines',
    category: 'Flow Wrap & Snacks Packaging',
    tagline: 'High-Speed Nitrogen-Flush Pillow & Pouch Packaging for Crispy Snacks',
    maharashtraUrl: '/snacks-packing-machines-manufacturer-in-maharashtra',
    puneUrl: '/snacks-packing-machines-manufacturer-in-pune',
    images: [
      {
        id: 'bg350',
        src: '/images/flow-wrap-machine.webp',
        alt: 'High-Speed Flow Wrap Snacks Packaging Machine BG-350',
        name: 'BG-350 Flow Wrapper',
        subtext: 'High-Speed Horizontal Pillow Packing',
        badge: 'BG-350 Horizontal'
      },
      {
        id: 'ags-500-snack',
        src: '/images/automatic-pouch-ags-500.webp',
        alt: 'Automatic Vertical Snacks Pouch Packing Machine',
        name: 'AGS - 500 Snacks Line',
        subtext: 'Vertical Form-Fill-Seal (50 - 500 g)',
        badge: 'Vertical FFS Snacks'
      },
      {
        id: 'four-head-snack',
        src: '/images/automatic-pouch-agf-100-four-head.webp',
        alt: 'Four Head High Speed Snacks Weigher & Pouch Packer',
        name: 'AGF - Four Head Line',
        subtext: 'Multi-Head High-Throughput System',
        badge: 'Four-Head Snacks Line'
      }
    ],
    overview: 'Our Snacks Packing Machines are specially built for fragile, extruded, and crispy snack foods that require delicate handling and airtight hermetic sealing. Featuring optional nitrogen gas flushing for extended freshness and crispiness, these horizontal flow wrappers and vertical pouch formers safeguard delicate snacks from breakage while attaining unmatched packaging speeds.',
    features: [
      {
        icon: 'fas fa-wind',
        title: 'Nitrogen Gas Flushing System',
        desc: 'Replaces oxygen with nitrogen during the sealing cycle to preserve product crunchiness, aroma, and prevent oxidation or rancidity.'
      },
      {
        icon: 'fas fa-feather-alt',
        title: 'Anti-Crush Gentle Product Feeding',
        desc: 'Customized low-drop chute design and synchronized lug-feed conveyor eliminate chip and wafer breakage during packaging.'
      },
      {
        icon: 'fas fa-bolt',
        title: 'Ultra High Output Speed',
        desc: 'High-frequency rotary jaw sealing enables packaging outputs from 40 up to 120 packs per minute with uniform pillow seals.'
      },
      {
        icon: 'fas fa-eye',
        title: 'High-Sensitivity Photocell Eye',
        desc: 'Optical registration sensor tracks printed eyemarks on films with sub-millimeter precision for perfectly centered graphics.'
      }
    ],
    applications: [
      'Potato Wafers & Chips',
      'Namkeen & Farsan Mixes',
      'Kurkure & Extruded Puffs',
      'Banana Chips & Tapioca Wafers',
      'Popcorn & Roasted Makhana',
      'Biscuits, Cookies & Rusks',
      'Fried Sev, Gathiya & Bhujia',
      'Chikki & Energy Bars'
    ],
    specifications: [
      { label: 'Output Capacity', value: '40 - 100 packs / minute' },
      { label: 'Film Width', value: 'Max 350 mm / 450 mm' },
      { label: 'Bag Length', value: '65 - 280 mm (Customizable)' },
      { label: 'Bag Width', value: '30 - 160 mm' },
      { label: 'Drive System', value: 'Dual Inverter / Servo Motor with PLC' },
      { label: 'Power Supply', value: '220V 50Hz, 2.4 kW' },
      { label: 'Nitrogen Port', value: 'Standard quick-connect nitrogen manifold included' }
    ]
  },

  {
    slug: 'vacuum-packing-machines',
    name: 'Vacuum Packing Machines',
    shortName: 'Vacuum Packing Machines',
    category: 'Vacuum Packaging Equipment',
    tagline: 'Heavy-Duty Industrial Vacuum Chambers for Extended Shelf Life',
    maharashtraUrl: '/vacuum-packing-machines-manufacturer-in-maharashtra',
    puneUrl: '/vacuum-packing-machines-manufacturer-in-pune',
    images: [
      {
        id: 'dz-260-l',
        src: '/images/vacuum-packaging-dz-260-l.webp',
        alt: 'Tabletop Single Chamber Vacuum Packaging Machine DZ-260 L',
        name: 'DZ - 260 L (Tabletop)',
        subtext: 'Compact Single Chamber (260mm Seal)',
        badge: 'DZ-260 L Tabletop'
      },
      {
        id: 'dz-500-2e',
        src: '/images/vacuum-packaging-dz-500-2e.webp',
        alt: 'Industrial Floor Standing Vacuum Packaging Machine DZ-500/2E',
        name: 'DZ - 500 / 2E (Dual Bar)',
        subtext: 'Floor Type with 2x 500mm Seal Bars',
        badge: 'DZ-500 Dual Bar'
      },
      {
        id: 'dz-double',
        src: '/images/vacuum-packaging-double-chamber.webp',
        alt: 'Double Chamber Heavy-Duty Industrial Vacuum Packaging Machine',
        name: 'Double Chamber Heavy Series',
        subtext: 'Continuous Dual Bed Operations',
        badge: 'Double Chamber Heavy'
      }
    ],
    overview: 'Our Vacuum Packing Machines are engineered to deliver reliable air-evacuation and hermetic seals for food preservation, pharmaceutical packaging, and electronic moisture protection. By depleting atmospheric oxygen down to trace levels, our industrial vacuum chambers prevent mold growth, bacterial degradation, freezer burn, and oxidation.',
    features: [
      {
        icon: 'fas fa-compress-arrows-alt',
        title: 'High-Displacement Vacuum Pumps',
        desc: 'Equipped with heavy-duty oil-lubricated rotary vane vacuum pumps generating vacuum levels up to 99.9% (-0.1 MPa).'
      },
      {
        icon: 'fas fa-cube',
        title: 'Deep-Drawn Seamless SS Chamber',
        desc: 'Hygiene-first stainless steel chamber without sharp corners for hassle-free sanitization and long-lasting corrosion resistance.'
      },
      {
        icon: 'fas fa-glass-whiskey',
        title: 'Transparent Heavy Acrylic Lid',
        desc: 'High-strength shatterproof acrylic lid offers 360° visual monitoring of the vacuum and degassing cycle.'
      },
      {
        icon: 'fas fa-sliders-h',
        title: 'Microcomputer Programmable Panel',
        desc: 'Store up to 10 customizable presets for vacuum time, gas flush time, seal time, and chamber cool-down.'
      }
    ],
    applications: [
      'Processed Meat, Fish & Poultry',
      'Paneer, Cheese & Dairy Products',
      'Pickles, Chutneys & Wet Pastes',
      'Dry Fruits, Cashews & Walnuts',
      'Steered Rice & Organic Pulses',
      'Electronic PCB & Semiconductor Bags',
      'Medical Devices & Sterile Sutures',
      'Spices & Aromatic Coffee'
    ],
    specifications: [
      { label: 'Chamber Material', value: 'Grade 304 Stainless Steel' },
      { label: 'Seal Length', value: '260 mm (DZ-260) / 500 mm x 2 (DZ-500)' },
      { label: 'Sealing Width', value: '8 mm - 10 mm Flat Double Wire' },
      { label: 'Vacuum Pump Output', value: '10 m³/h to 40 m³/h' },
      { label: 'Cycle Time', value: '15 - 35 seconds per batch' },
      { label: 'Power Input', value: '220V 50Hz (Single Phase) / 380V (Three Phase)' },
      { label: 'Ultimate Vacuum', value: '≤ 1.0 KPa' }
    ]
  },

  {
    slug: 'automatic-counting-and-packing-machines',
    name: 'Automatic Counting And Packing Machines',
    shortName: 'Counting & Packing Lines',
    category: 'High-Precision Automated Counting',
    tagline: 'Zero-Error Optical Counting, Friction Paging & Integrated Pouch Packaging',
    maharashtraUrl: '/automatic-counting-and-packing-machines-manufacturer-in-maharashtra',
    puneUrl: '/automatic-counting-and-packing-machines-manufacturer-in-pune',
    images: [
      {
        id: 'cpm-300',
        src: '/images/paging-machine-cpm-300.webp',
        alt: 'High-Speed Friction Feeder & Paging Machine CPM-300',
        name: 'CPM - 300 Paging Feeder',
        subtext: 'High-Speed Card & Pouch Counter',
        badge: 'CPM-300 Counter'
      },
      {
        id: 'carton-packing-line',
        src: '/images/automatic-carton-packaging-line.webp',
        alt: 'Integrated Automatic Counting and Carton Packing Line',
        name: 'Complete Counting & Packing Line',
        subtext: 'Fully Automated End-to-End Line',
        badge: 'Automated Line'
      },
      {
        id: 'four-head-counter',
        src: '/images/automatic-pouch-agf-100-four-head.webp',
        alt: 'Four Head Multi-Channel Electronic Counting Machine',
        name: 'Multi-Channel Optical Weigher',
        subtext: 'High Precision Multi-Head Feed',
        badge: 'Multi-Channel Optical'
      }
    ],
    overview: 'Our Automatic Counting And Packing Machines integrate state-of-the-art optical fiber scanning sensors, friction paging feeders, and automated bagging systems to eliminate human counting errors. Perfect for hardware, pharmaceuticals, confectionery, and flat stationery, these machines verify piece counts at speeds exceeding 1,000 units per minute before sealing.',
    features: [
      {
        icon: 'fas fa-bullseye',
        title: 'Optical Fiber Detection Array',
        desc: 'High-speed infrared photocell arrays accurately register tiny components regardless of color, opacity, or irregular shape.'
      },
      {
        icon: 'fas fa-sort-numeric-up-alt',
        title: 'Preset Batch Counting & Auto-Dump',
        desc: 'Easily set desired piece count per pack (e.g. 10, 50, 100, 500 pcs) with automated gate release into synchronized pouch lines.'
      },
      {
        icon: 'fas fa-layer-group',
        title: 'High-Speed Friction Paging',
        desc: 'Feeds and counts flat pouches, labels, blister packs, cards, and carton flats at speeds up to 300 sheets per minute.'
      },
      {
        icon: 'fas fa-times-circle',
        title: 'Auto Reject for Miscounted Packs',
        desc: 'Automated pneumatic pusher instantly redirects under-count or over-count batches without stopping the main line.'
      }
    ],
    applications: [
      'Hardware Fasteners (Nuts, Bolts, Screws, Washers)',
      'Plastic Moulded Parts & Toys',
      'Tablets, Capsules & Softgels',
      'Confectionery (Eclairs, Toffees, Lozenges)',
      'Flat Pouches, Envelopes & Cardboard Cartons',
      'Furniture Fittings & Hinges',
      'Electrical Switches & Connectors',
      'Automotive Small Spares'
    ],
    specifications: [
      { label: 'Counting Speed', value: 'Up to 2,000 pieces / minute' },
      { label: 'Counting Accuracy', value: '≥ 99.9% (Zero-error optical gating)' },
      { label: 'Paging Feeder Speed', value: '10 - 60 meters / minute' },
      { label: 'Compatible Sizes', value: 'L: 60-320mm, W: 60-280mm, Thickness: 0.2-5mm' },
      { label: 'Power Consumption', value: '180W - 1500W' },
      { label: 'Control Unit', value: 'Industrial Touchscreen PLC' },
      { label: 'Integration', value: 'Directly couples with CIJ / TIJ Printers & Band Sealers' }
    ]
  },

  {
    slug: 'powder-packing-machines',
    name: 'Powder Packing Machines',
    shortName: 'Powder Packing Machines',
    category: 'Auger Powder Dosing & Bagging',
    tagline: 'Dust-Free Servo Auger Precision Powder Filling & Vertical Pouch Packaging',
    maharashtraUrl: '/powder-packing-machines-manufacturer-in-maharashtra',
    puneUrl: '/powder-packing-machines-manufacturer-in-pune',
    images: [
      {
        id: 'apf-powder',
        src: '/images/automatic-pouch-powder-apf.webp',
        alt: 'Automatic Vertical Form-Fill-Seal Powder Packing Machine APF',
        name: 'APF - Auto Powder Line',
        subtext: 'Continuous Form-Fill-Seal (10 - 1000 g)',
        badge: 'APF Form-Fill-Seal'
      },
      {
        id: 'vpf-1000',
        src: '/images/powder-filling-vpf-1000.webp',
        alt: 'Floor Standing Servo Auger Powder Filling Machine VPF-1000',
        name: 'VPF - 1000 Series',
        subtext: 'Floor Type Servo Auger Filler',
        badge: 'VPF-1000 Servo Auger'
      },
      {
        id: 'tpf-300',
        src: '/images/powder-filling-tpf-300.webp',
        alt: 'Tabletop Precision Powder Filling Machine TPF-300',
        name: 'TPF - 300 Series',
        subtext: 'Tabletop Stepper Motor Auger',
        badge: 'TPF-300 Tabletop'
      }
    ],
    overview: 'Our Powder Packing Machines are specifically engineered to conquer the complexities of fine, aerated, and cohesive powders. Utilizing servo-driven precision auger screws with specialized dust-containment funnels and agitation blades, these machines eliminate dusting, preserve product density, and maintain tight dosing tolerances across every pouch.',
    features: [
      {
        icon: 'fas fa-crosshairs',
        title: 'Servo Motor Auger Dosing',
        desc: 'High-torque digital servo motor controls exact auger screw revolutions down to fractional degrees for sub-gram precision.'
      },
      {
        icon: 'fas fa-smog',
        title: 'Dust Enclosure & Vacuum Port',
        desc: 'Sealed hopper design with integrated dust extraction suction port prevents airborne particulate emissions in your facility.'
      },
      {
        icon: 'fas fa-blender',
        title: 'Continuous Hopper Agitator',
        desc: 'Independent motor drives internal mixing blades to prevent powder bridging, tunneling, or aeration in the hopper.'
      },
      {
        icon: 'fas fa-toolbox',
        title: 'Split-Hopper Fast Cleanout',
        desc: 'Quick-release clamp stainless steel split hopper allows fast washdown and auger screw replacement without tools.'
      }
    ],
    applications: [
      'Turmeric, Chilli & Garam Masala Powders',
      'Wheat Flour (Atta), Maida & Besan',
      'Milk Powder & Dairy Whitener',
      'Pharmaceutical & Nutraceutical Powders',
      'Protein & Dietary Supplement Blends',
      'Chemicals, Talcum & Detergent Powders',
      'Coffee & Cocoa Powder',
      'Pesticide & Agrochemical Dusts'
    ],
    specifications: [
      { label: 'Dosing Range', value: '5g - 1000g (Interchangeable Auger Screws)' },
      { label: 'Dosing Accuracy', value: '± 0.5% - 1% (Product Dependent)' },
      { label: 'Packaging Speed', value: '20 - 45 pouches / minute' },
      { label: 'Hopper Volume', value: '25 Liters / 50 Liters (SS 304 / 316)' },
      { label: 'Sealing Style', value: 'Center seal, 3-side seal, 4-side seal, Gusset' },
      { label: 'Motor System', value: 'Digital AC Servo Motor + PLC Touch Panel' },
      { label: 'Power Consumption', value: '220V 50Hz, 1.5 kW' }
    ]
  },

  {
    slug: 'liquid-packing-machines',
    name: 'Liquid Packing Machines',
    shortName: 'Liquid Packing Machines',
    category: 'Liquid Dosing & Pouch Packaging',
    tagline: 'High-Accuracy Digital Gear Pump & Pneumatic Anti-Drip Liquid Packing Systems',
    maharashtraUrl: '/liquid-packing-machines-manufacturer-in-maharashtra',
    puneUrl: '/liquid-packing-machines-manufacturer-in-pune',
    images: [
      {
        id: 'lt-130',
        src: '/images/liquid-filling-lt-130.webp',
        alt: 'Digital Liquid Filling & Pouch Packaging Machine LT-130',
        name: 'LT - 130 Single Head',
        subtext: 'Digital Microcomputer Pump (5 - 3500 ml)',
        badge: 'LT-130 Single Head'
      },
      {
        id: 'lt-130d',
        src: '/images/liquid-filling-lt-130d.webp',
        alt: 'Double Head Digital Liquid Filling Machine LT-130D',
        name: 'LT - 130D Double Head',
        subtext: 'Dual Synchronized Pumps (5 - 3500 ml x 2)',
        badge: 'LT-130D Double Head'
      },
      {
        id: 'pneumatic-liquid',
        src: '/images/pneumatic-liquid-filling-g1wy.webp',
        alt: 'Pneumatic Piston Liquid & Paste Filling Machine G1WY',
        name: 'G1WY Pneumatic Line',
        subtext: 'Piston Filler for Free & Viscous Liquids',
        badge: 'G1WY Pneumatic'
      }
    ],
    overview: 'Our Liquid Packing Machines deliver unmatched accuracy and hygiene for free-flowing and semi-viscous liquids. Equipped with precision digital peristaltic or magnetic gear pumps, pneumatic shut-off nozzles, and drip-collection trays, these machines prevent spillage, splashing, and container contamination while maintaining rapid throughput.',
    features: [
      {
        icon: 'fas fa-tint-slash',
        title: 'Pneumatic Anti-Drip Diving Nozzle',
        desc: 'Bottom-up diving nozzle eliminates surface foaming while instant pneumatic cut-off valves prevent dripping on seal zones.'
      },
      {
        icon: 'fas fa-calculator',
        title: 'Microcomputer Digital Calibration',
        desc: 'Program liquid volume directly in milliliters or fluid ounces via digital timer and flow calibration interface.'
      },
      {
        icon: 'fas fa-vial',
        title: 'Medical Grade Silicone Tubing',
        desc: 'Food-safe and chemical-resistant tubing allows safe packaging of acidic juices, edible oils, cosmetics, and harsh sanitizers.'
      },
      {
        icon: 'fas fa-shield-virus',
        title: 'Sanitary CIP (Clean-in-Place) Ready',
        desc: 'Simple pump reversal mode flushes water or sanitizing fluids through all contact pathways within 2 minutes.'
      }
    ],
    applications: [
      'Edible Oils, Mustard & Ghee',
      'Fruit Juices, Syrups & Squash',
      'Water, Mineral Water & Flavored Drinks',
      'Milk, Lassi & Liquid Dairy',
      'Liquid Handwash, Sanitizer & Shampoo',
      'Sauces, Vinegar, Soya & Ketchup',
      'Lubricating Engine Oils & Brake Fluids',
      'Liquid Fertilizers & Agrochemicals'
    ],
    specifications: [
      { label: 'Filling Range', value: '5 ml - 3500 ml (Multi-stage programmable)' },
      { label: 'Filling Accuracy', value: '± 0.5% to ± 1%' },
      { label: 'Flow Rate per Nozzle', value: 'Up to 3.2 Liters / minute' },
      { label: 'Number of Nozzles', value: 'Single Head / Double Head / 4-Head Line' },
      { label: 'Tubing Material', value: 'Food-grade silicone / PTFE options' },
      { label: 'Power Input', value: '220V 50Hz, 80W - 400W' },
      { label: 'Air Pressure (for Piston)', value: '0.4 - 0.6 MPa (Pneumatic models)' }
    ]
  }
];
