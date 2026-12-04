import PunePouchPackingClient from '@/components/PunePouchPackingClient';

export const metadata = {
  title: 'Automatic Pouch Packing Machine Manufacturer in Pune | Bhawani Machines',
  description: 'Bhawani Machines is a leading manufacturer, supplier, and trader of Automatic Pouch Packing Machines in Pune. Form-fill-seal machines from 100 to 5000 Series & Four Head.',
  keywords: [
    'Automatic Pouch Packing Machine Manufacturer in Pune',
    'Automatic Pouch Packing Machine Supplier in Pune',
    'Automatic Pouch Packing Machine Trader in Pune',
    'Pouch Packing Machine Pune',
    'Form Fill Seal Machine Pune',
    'Food Packaging Machines Pune',
    'Bhawani Machines'
  ],
  openGraph: {
    title: 'Automatic Pouch Packing Machine Manufacturer in Pune | Bhawani Machines',
    description: 'Bhawani Machines builds high-performance automatic form-fill-seal pouch packing machinery from 100 up to 5000 Series for food and product businesses in Pune.',
    url: 'https://bhawanimachines.com/automatic-pouch-packing-machines-manufacturer-in-pune',
    siteName: 'Bhawani Machines',
    images: [
      {
        url: '/images/automatic-pouch-ags-100.webp',
        width: 800,
        height: 600,
        alt: 'Automatic Pouch Packing Machine Manufacturer in Pune',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function AutomaticPouchPackingMachinesPunePage() {
  return <PunePouchPackingClient />;
}
