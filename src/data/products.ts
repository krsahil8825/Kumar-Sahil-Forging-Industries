import CrantkShaft from "./imgs/CrankShaft.png";
import OpenDieForgedSteelBlock from "./imgs/OpenDieForgedSteelBlock.png";
import ForgedGear from "./imgs/ForgedGear.png";
import ForgedFlangeRing from "./imgs/ForgedFlangeRing.png";
import ForgedShaftSleeve from "./imgs/ForgedShaftSleeve.png";
import CNCMachinedForgedCollar from "./imgs/CNCMachinedForgedCollar.png";
import ForgedConnectingRodBlank from "./imgs/ForgedConnectingRodBlank.png";

export type StockStatus = 'in_stock' | 'low_stock' | 'lead_time' | 'custom' | 'beta';

export interface Product {
  id: string;
  name: string;
  code: string;
  category: string;

  shortDesc: string;

  stockStatus: StockStatus;
  stockQty?: number;

  image: string;
}

// product data
export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Closed Die Forged Crankshaft Blank',
    code: 'CDF-CB210',
    category: 'Closed Die Forging',
    shortDesc: 'High-strength alloy steel crankshaft blank forged for automotive and industrial engines.',
    stockStatus: 'in_stock',
    stockQty: 85,
    image: CrantkShaft,
  },
  {
    id: '2',
    name: 'Open Die Forged Steel Block',
    code: 'ODF-SB540',
    category: 'Open Die Forging',
    shortDesc: 'Heavy section forged block for pressure vessel, mining, and energy applications.',
    stockStatus: 'lead_time',
    image: OpenDieForgedSteelBlock,
  },
  {
    id: '3',
    name: 'Forged Gear Hub',
    code: 'FGH-320',
    category: 'Transmission Forgings',
    shortDesc: 'Precision forged gear hub designed for high torque transmission assemblies.',
    stockStatus: 'custom',
    image: ForgedGear,
  },
  {
    id: '4',
    name: 'Forged Flange Ring',
    code: 'FFR-115',
    category: 'Ring Forgings',
    shortDesc: 'Seamless rolled forged flange ring for petrochemical and pipeline systems.',
    stockStatus: 'low_stock',
    stockQty: 18,
    image: ForgedFlangeRing,
  },
  {
    id: '5',
    name: 'Forged Shaft Sleeve',
    code: 'FSS-900',
    category: 'Shaft Forgings',
    shortDesc: 'Heat-treated forged sleeve for heavy-duty rotating shafts and couplings.',
    stockStatus: 'in_stock',
    stockQty: 64,
    image: ForgedShaftSleeve,
  },
  {
    id: '6',
    name: 'CNC Machined Forged Collar',
    code: 'CMF-480',
    category: 'CNC Machined Forgings',
    shortDesc: 'Forged and CNC-finished collar with tight tolerances for assembly fitment.',
    stockStatus: 'in_stock',
    stockQty: 92,
    image: CNCMachinedForgedCollar,
  },
  {
    id: '7',
    name: 'Forged Connecting Rod Blank',
    code: 'FCR-211',
    category: 'Closed Die Forging',
    shortDesc: 'Optimized grain-flow forged connecting rod blank for fatigue resistance.',
    stockStatus: 'in_stock',
    stockQty: 140,
    image: ForgedConnectingRodBlank,
  },
] as const;

