import PunePowderPackingClient from '@/components/PunePowderPackingClient';

export const metadata = {
  title: 'Powder Packing Machine Manufacturer in Pune | Bhawani Machines',
  description: 'Bhawani Machines is a leading manufacturer, supplier, and trader of Powder Packing Machines in Pune. APF Series automatic auger screw powder form-fill-seal machines.',
  keywords: [
    'Powder Packing Machine Manufacturer in Pune',
    'Powder Packing Machine Supplier in Pune',
    'Powder Packing Machine Trader in Pune',
    'Powder Packaging Machine Pune',
    'Auger Powder Packing Machine Pune',
    'Masala Packing Machine Pune',
    'Spices Packing Machine Pune',
    'APF Powder Packing Machine',
    'Bhawani Machines'
  ],
  openGraph: {
    title: 'Powder Packing Machine Manufacturer in Pune | Bhawani Machines',
    description: 'Bhawani Machines manufactures high-performance APF series auger screw powder packing machines from 3 g to 1000 g from our Pune workshop.',
    url: 'https://bhawanimachines.com/powder-packing-machines-manufacturer-in-pune',
    siteName: 'Bhawani Machines',
    images: [
      {
        url: '/images/automatic-pouch-powder-apf.webp',
        width: 800,
        height: 600,
        alt: 'Powder Packing Machine Manufacturer in Pune',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function PowderPackingMachinesPunePage() {
  return <PunePowderPackingClient />;
}
