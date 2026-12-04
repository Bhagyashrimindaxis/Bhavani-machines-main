import MaharashtraSnacksPackingClient from '@/components/MaharashtraSnacksPackingClient';

export const metadata = {
  title: 'Snacks Packing Machine Manufacturer in Maharashtra | Bhawani Machines',
  description: 'Bhawani Machines is a leading manufacturer, supplier, and trader of Snacks Packing Machines (flow wrap and vertical pouch packing machines for chips, namkeen, wafers, nuts) in Maharashtra.',
  keywords: [
    'Snacks Packing Machine Manufacturer in Maharashtra',
    'Snacks Packing Machine Supplier in Maharashtra',
    'Snacks Packing Machine Trader in Maharashtra',
    'Chips Packing Machine Pune',
    'Namkeen Packing Machine Maharashtra',
    'Flow Wrap Machine Maharashtra',
    'Multi Head Snacks Weigher Pune',
    'Bhawani Machines'
  ],
  openGraph: {
    title: 'Snacks Packing Machine Manufacturer in Maharashtra | Bhawani Machines',
    description: 'Bhawani Machines builds high-performance snacks packing machinery (vertical pouch packing & flow wrap machines) for food businesses across Maharashtra.',
    url: 'https://bhawanimachines.com/snacks-packing-machines-manufacturer-in-maharashtra',
    siteName: 'Bhawani Machines',
    images: [
      {
        url: '/images/flow-wrap-machine.webp',
        width: 800,
        height: 600,
        alt: 'Snacks Packing Machine Manufacturer in Maharashtra',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function SnacksPackingMachinesMaharashtraPage() {
  return <MaharashtraSnacksPackingClient />;
}
