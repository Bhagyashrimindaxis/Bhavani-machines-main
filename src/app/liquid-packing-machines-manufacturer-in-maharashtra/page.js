import MaharashtraLiquidPackingClient from '@/components/MaharashtraLiquidPackingClient';

export const metadata = {
  title: 'Liquid Packing Machine Manufacturer in Maharashtra | Bhawani Machines',
  description: 'Bhavani Machines is a leading manufacturer, supplier, and trader of Liquid Packing Machines (LT Series: LT-130 single head & LT-130D double head digital liquid fillers) in Maharashtra.',
  keywords: [
    'Liquid Packing Machine Manufacturer in Maharashtra',
    'Liquid Packing Machine Supplier in Maharashtra',
    'Liquid Packing Machine Trader in Maharashtra',
    'Digital Liquid Filling Machine Pune',
    'Bottle Filling Machine Maharashtra',
    'LT-130 Liquid Filler',
    'LT-130D Liquid Packing Machine',
    'Bhavani Machines'
  ],
  openGraph: {
    title: 'Liquid Packing Machine Manufacturer in Maharashtra | Bhawani Machines',
    description: 'Bhavani Machines builds digital anti-drip liquid packing and filling machines (LT Series: 5 ml to 3500 ml) for juices, milk, water, and oils across Maharashtra.',
    url: 'https://bhawanimachines.com/liquid-packing-machines-manufacturer-in-maharashtra',
    siteName: 'Bhavani Machines',
    images: [
      {
        url: '/images/liquid-filling-lt-130.webp',
        width: 800,
        height: 600,
        alt: 'Liquid Packing Machine Manufacturer in Maharashtra',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function LiquidPackingMachinesMaharashtraPage() {
  return <MaharashtraLiquidPackingClient />;
}
