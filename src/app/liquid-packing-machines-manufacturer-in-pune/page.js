import PuneLiquidPackingClient from '@/components/PuneLiquidPackingClient';

export const metadata = {
  title: 'Liquid Packing Machine Manufacturer in Pune | Bhawani Machines',
  description: 'Bhawani Machines is a leading manufacturer, supplier, and trader of Liquid Packing Machines in Pune. Single & double head digital liquid filling machines from 5 ml to 3500 ml.',
  keywords: [
    'Liquid Packing Machine Manufacturer in Pune',
    'Liquid Packing Machine Supplier in Pune',
    'Liquid Packing Machine Trader in Pune',
    'Liquid Filling Machine Pune',
    'Digital Liquid Filling Machine Pune',
    'LT-130 Liquid Filling Machine',
    'LT-130D Double Head Liquid Filling Machine',
    'Bottle Filling Machine Pune',
    'Bhawani Machines'
  ],
  openGraph: {
    title: 'Liquid Packing Machine Manufacturer in Pune | Bhawani Machines',
    description: 'Bhawani Machines manufactures high-precision digital liquid packing and filling machines with anti-drip nozzles and wide volume ranges from our Pune facility.',
    url: 'https://bhawanimachines.com/liquid-packing-machines-manufacturer-in-pune',
    siteName: 'Bhawani Machines',
    images: [
      {
        url: '/images/liquid-filling-lt-130.webp',
        width: 800,
        height: 600,
        alt: 'Liquid Packing Machine Manufacturer in Pune',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function LiquidPackingMachinesPunePage() {
  return <PuneLiquidPackingClient />;
}
