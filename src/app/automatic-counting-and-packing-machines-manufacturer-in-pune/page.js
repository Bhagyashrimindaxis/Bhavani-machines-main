import PuneCountingPackingClient from '@/components/PuneCountingPackingClient';

export const metadata = {
  title: 'Automatic Counting and Packing Machine Manufacturer in Pune | Bhawani Machines',
  description: 'Bhawani Machines is a leading manufacturer, supplier, and trader of Automatic Counting and Packing Machines in Pune. Single, double, and four head packaging machinery.',
  keywords: [
    'Automatic Counting and Packing Machine Manufacturer in Pune',
    'Automatic Counting and Packing Machine Supplier in Pune',
    'Automatic Counting and Packing Machine Trader in Pune',
    'Counting and Packing Machine Pune',
    'Automatic Counting Machine Pune',
    'Pouch Packing Machine Pune',
    'AGF-100 Four Head Packing Machine',
    'Bhawani Machines'
  ],
  openGraph: {
    title: 'Automatic Counting and Packing Machine Manufacturer in Pune | Bhawani Machines',
    description: 'Bhawani Machines manufactures high-performance automatic counting and packing machines from single head up to four head models from our Pune workshop.',
    url: 'https://bhawanimachines.com/automatic-counting-and-packing-machines-manufacturer-in-pune',
    siteName: 'Bhawani Machines',
    images: [
      {
        url: '/images/automatic-pouch-agf-100-four-head.webp',
        width: 800,
        height: 600,
        alt: 'Automatic Counting and Packing Machine Manufacturer in Pune',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function AutomaticCountingAndPackingMachinesPunePage() {
  return <PuneCountingPackingClient />;
}
