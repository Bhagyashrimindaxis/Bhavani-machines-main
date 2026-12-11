import PuneSnacksPackingClient from '@/components/PuneSnacksPackingClient';

export const metadata = {
  title: "Snacks Packing Machines Manufacturer In Pune|Bhawani Machine",
  description: "Bhawani Machines is trusted Snacks Packing Machines Manufacturer In Pune and Supplier, Dealer of Namkeen Packaging Machine In Maharashtra,Get a Quote Now",
  keywords: [
    'Snacks Packing Machine Manufacturer in Pune',
    'Snacks Packing Machine Supplier in Pune',
    'Snacks Packing Machine Trader in Pune',
    'Snacks Packing Machine Pune',
    'Namkeen Packing Machine Pune',
    'Chips Packing Machine Pune',
    'Flow Wrap Machine Pune',
    'Bhawani Machines'
  ],
  openGraph: {
    title: 'Snacks Packing Machine Manufacturer in Pune | Bhawani Machines',
    description: 'Bhawani Machines manufactures high-performance pouch packaging and servo-controlled flow wrap machinery for namkeen, chips, wafers, and bakery snacks in Pune.',
    url: 'https://bhawanimachines.com/snacks-packing-machines-manufacturer-in-pune',
    siteName: 'Bhawani Machines',
    images: [
      {
        url: '/images/flow-wrap-machine.webp',
        width: 800,
        height: 600,
        alt: 'Snacks Packing Machine Manufacturer in Pune',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function SnacksPackingMachinesPunePage() {
  return <PuneSnacksPackingClient />;
}
