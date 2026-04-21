import advancedMetallurgyImage from '../assets/images/advanced-metallurgy.jpg';
import syncroMeshGearHubsImage from '../assets/images/syncro-mesh-gear-hubs.jpg';
import customFabricationImage from '../assets/images/custom-fabrication.jpg';
import modularChassisBlocksImage from '../assets/images/modular-chassis-blocks.jpg';
import industrialComponentsImage from '../assets/images/industrial-components.jpg';
import heroManufacturingImage from '../assets/images/hero-manufacturing.jpg';
import precisionValveSetImage from '../assets/images/precision-valve-set.jpg';
import industrialHeatExchangerImage from '../assets/images/industrial-heat-exchanger.jpg';
import aboutHeroImage from '../assets/images/about-hero.jpg';
import contactHeroImage from '../assets/images/contact-hero.jpg';
import cryogenicStorageVesselImage from '../assets/images/cryogenic-storage-vessel.jpg';
import precisionOpticalGagesImage from '../assets/images/precision-optical-gages.jpg';

export interface Product {
  id: string;
  name: string;
  code: string;
  description: string;
  stock: string;
  image: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Titan-Series Turbine Blades',
    code: 'TS-400',
    description: 'High-thermal resistant titanium-alloy blades engineered for aerospace propulsion and heavy-duty power generation systems.',
    stock: '450 Units',
    image: advancedMetallurgyImage,
  },
  {
    id: '2',
    name: 'Syncro-Mesh Gear Hubs',
    code: 'SM-X2',
    description: 'Low-friction syncro-mesh gear sets designed for high-torque industrial machinery and automated robotics assemblies.',
    stock: 'Custom Lead Time: 2w',
    image: syncroMeshGearHubsImage,
  },
  {
    id: '3',
    name: 'Hydro-Force Actuators',
    code: 'HFA-90',
    description: 'Precision-sealed hydraulic cylinders for extreme load management in construction and mining equipment.',
    stock: '12 Units',
    image: customFabricationImage,
  },
  {
    id: '4',
    name: 'Modular Chassis Blocks',
    code: 'MCB-V5',
    description: 'Lightweight 6061-T6 aluminum modular blocks for electronics housing and structural framework assembly.',
    stock: 'Ships in 24h',
    image: modularChassisBlocksImage,
  },
  {
    id: '5',
    name: 'Ultra-Load Bearings',
    code: 'ULB-8000',
    description: 'Tapered roller bearings designed for maximum radial and axial load capacity in heavy industrial rotating equipment.',
    stock: '88 Units',
    image: industrialComponentsImage,
  },
  {
    id: '6',
    name: 'Smart-Sense Modules',
    code: 'SS-I40',
    description: 'IoT-enabled vibration and temperature sensors for real-time predictive maintenance and factory automation.',
    stock: 'Beta Testing',
    image: heroManufacturingImage,
  },
  // Adding more for pagination demo
  {
    id: '7',
    name: 'Precision Valve Set',
    code: 'PVS-22',
    description: 'Stainless steel precision valves for high-pressure fluid control in chemical processing plants.',
    stock: '120 Units',
    image: precisionValveSetImage,
  },
  {
    id: '8',
    name: 'Industrial Heat Exchanger',
    code: 'IHE-Pro',
    description: 'Compact heat exchange units designed for industrial cooling and thermal management applications.',
    stock: '5 Units',
    image: industrialHeatExchangerImage,
  },
  {
    id: '9',
    name: 'Robotic Articulation Arms',
    code: 'RAA-X7',
    description: 'High-precision robotic arms for flexible manufacturing and automated assembly environments.',
    stock: 'Special Order',
    image: aboutHeroImage,
  },
  {
    id: '10',
    name: 'Forged Support Struts',
    code: 'FSS-88',
    description: 'Heavy-duty forged steel struts for structural reinforcement in high-stress industrial architectural projects.',
    stock: 'In Stock',
    image: contactHeroImage,
  },
  {
    id: '11',
    name: 'Cryogenic Storage Vessel',
    code: 'CSV-9',
    description: 'Vacuum-insulated cryogenic tanks for storing liquid nitrogen and other industrial gases safely.',
    stock: '2 Units',
    image: cryogenicStorageVesselImage,
  },
  {
    id: '12',
    name: 'Precision Optical Gages',
    code: 'POG-400',
    description: 'Laser-based measurement tools for ensuring micron-level accuracy in manufacturing processes.',
    stock: '15 Units',
    image: precisionOpticalGagesImage,
  },
];

// Generate more items to reach 24+
for (let i = 13; i <= 30; i++) {
  const baseProduct = products[(i - 1) % 6];
  products.push({
    ...baseProduct,
    id: i.toString(),
    name: `${baseProduct.name} - Version ${Math.floor(i / 6) + 1}`,
    code: `${baseProduct.code}-${i}`
  });
}
