import PuneVacuumPackingClient from '@/components/PuneVacuumPackingClient';

export const metadata = {
  title: "Vacuum Packing Machines Manufacturer In Pune|Bhawani Machine",
  description: "Bhawani Machines is trusted Vacuum Packing Machines Manufacturer In Pune and Supplier, Dealer of Vacuum Sealing Packaging Machine In Maharashtra,Get a Quote Now",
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
