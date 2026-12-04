import MaharashtraPowderPackingClient from '@/components/MaharashtraPowderPackingClient';

export const metadata = {
  title: 'Powder Packing Machine Manufacturer in Maharashtra | Bhawani Machines',
  description: 'Bhavani Machines is a leading manufacturer, supplier, and trader of Powder Packing Machines (APF Series: APF-100, APF-250, APF-1000 auger powder fillers) in Maharashtra.',
  keywords: [
    'Powder Packing Machine Manufacturer in Maharashtra',
    'Powder Packing Machine Supplier in Maharashtra',
    'Powder Packing Machine Trader in Maharashtra',
    'Auger Powder Filling Machine Pune',
    'Spice Packing Machine Maharashtra',
    'Flour Packing Machine Maharashtra',
    'APF Series Powder Packing Machine',
    'Bhavani Machines'
  ],
  openGraph: {
    title: 'Powder Packing Machine Manufacturer in Maharashtra | Bhawani Machines',
    description: 'Bhavani Machines builds precision auger powder packing machines (APF Series) for spices, flour, milk powder, and chemicals across Maharashtra.',
    url: 'https://bhawanimachines.com/powder-packing-machines-manufacturer-in-maharashtra',
    siteName: 'Bhavani Machines',
    images: [
      {
        url: '/images/automatic-pouch-powder-apf.webp',
        width: 800,
        height: 600,
        alt: 'Powder Packing Machine Manufacturer in Maharashtra',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function PowderPackingMachinesMaharashtraPage() {
  return <MaharashtraPowderPackingClient />;
}
