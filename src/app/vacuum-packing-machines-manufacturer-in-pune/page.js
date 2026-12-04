import PuneVacuumPackingClient from '@/components/PuneVacuumPackingClient';

export const metadata = {
  title: 'Vacuum Packing Machine Manufacturer in Pune | Bhawani Machines',
  description: 'Bhawani Machines is a leading manufacturer, supplier, and trader of Vacuum Packing Machines in Pune. Single chamber DZ series & double chamber industrial packaging machines.',
  keywords: [
    'Vacuum Packing Machine Manufacturer in Pune',
    'Vacuum Packing Machine Supplier in Pune',
    'Vacuum Packing Machine Trader in Pune',
    'Vacuum Packaging Machine Pune',
    'Single Chamber Vacuum Machine Pune',
    'Double Chamber Vacuum Machine Pune',
    'DZ-260 L Vacuum Sealer Pune',
    'DZ-500 Vacuum Sealer Pune',
    'Bhawani Machines'
  ],
  openGraph: {
    title: 'Vacuum Packing Machine Manufacturer in Pune | Bhawani Machines',
    description: 'Bhawani Machines manufactures high-performance single chamber tabletop and industrial double chamber vacuum packing machines from its Pune facility.',
    url: 'https://bhawanimachines.com/vacuum-packing-machines-manufacturer-in-pune',
    siteName: 'Bhawani Machines',
    images: [
      {
        url: '/images/vacuum-packaging-dz-260-l.webp',
        width: 800,
        height: 600,
        alt: 'Vacuum Packing Machine Manufacturer in Pune',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function VacuumPackingMachinesPunePage() {
  return <PuneVacuumPackingClient />;
}
