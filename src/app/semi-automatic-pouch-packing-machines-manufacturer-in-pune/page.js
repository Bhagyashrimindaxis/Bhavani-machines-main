import PuneSemiAutoPouchPackingClient from '@/components/PuneSemiAutoPouchPackingClient';

export const metadata = {
  title: 'Semi Automatic Pouch Packing Machine Manufacturer in Pune | Bhawani Machines',
  description: 'Bhawani Machines is a leading manufacturer, supplier, and trader of Semi Automatic Pouch Packing Machines in Pune. GF Series particle fillers and continuous band sealers.',
  keywords: [
    'Semi Automatic Pouch Packing Machine Manufacturer in Pune',
    'Semi Automatic Pouch Packing Machine Supplier in Pune',
    'Semi Automatic Pouch Packing Machine Trader in Pune',
    'Semi Automatic Pouch Packing Machine Pune',
    'Table Top Particle Filling Machine Pune',
    'GF-100 Particle Filler Pune',
    'GF-500 Particle Filler Pune',
    'Continuous Band Sealer Pune',
    'Bhawani Machines'
  ],
  openGraph: {
    title: 'Semi Automatic Pouch Packing Machine Manufacturer in Pune | Bhawani Machines',
    description: 'Bhawani Machines manufactures high-precision semi-automatic pouch packing machines and GF Series table-top particle fillers with continuous band sealers in Pune.',
    url: 'https://bhawanimachines.com/semi-automatic-pouch-packing-machines-manufacturer-in-pune',
    siteName: 'Bhawani Machines',
    images: [
      {
        url: '/images/particle-filling-gf-1000.webp',
        width: 800,
        height: 600,
        alt: 'Semi Automatic Pouch Packing Machine Manufacturer in Pune',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function SemiAutomaticPouchPackingMachinesPunePage() {
  return <PuneSemiAutoPouchPackingClient />;
}
