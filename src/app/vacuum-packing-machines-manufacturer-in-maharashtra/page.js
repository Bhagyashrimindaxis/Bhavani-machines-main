import MaharashtraVacuumPackingClient from '@/components/MaharashtraVacuumPackingClient';

export const metadata = {
  title: 'Vacuum Packing Machine Manufacturer in Maharashtra | Bhawani Machines',
  description: 'Bhawani Machines is a leading manufacturer, supplier, and trader of Vacuum Packing Machines (DZ series single chamber, tabletop, and heavy double chamber machines) in Maharashtra.',
  keywords: [
    'Vacuum Packing Machine Manufacturer in Maharashtra',
    'Vacuum Packing Machine Supplier in Maharashtra',
    'Vacuum Packing Machine Trader in Maharashtra',
    'Tabletop Vacuum Packing Machine Pune',
    'Double Chamber Vacuum Sealer Maharashtra',
    'DZ 260 L Vacuum Sealer',
    'DZ 500 Vacuum Packing Machine',
    'Bhawani Machines'
  ],
  openGraph: {
    title: 'Vacuum Packing Machine Manufacturer in Maharashtra | Bhawani Machines',
    description: 'Bhawani Machines builds industrial tabletop and double chamber vacuum packing machines for meat, dairy, seafood, nuts, and electronics across Maharashtra.',
    url: 'https://bhawanimachines.com/vacuum-packing-machines-manufacturer-in-maharashtra',
    siteName: 'Bhawani Machines',
    images: [
      {
        url: '/images/vacuum-packaging-dz-260-l.webp',
        width: 800,
        height: 600,
        alt: 'Vacuum Packing Machine Manufacturer in Maharashtra',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function VacuumPackingMachinesMaharashtraPage() {
  return <MaharashtraVacuumPackingClient />;
}
