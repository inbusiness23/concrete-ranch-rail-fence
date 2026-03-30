export type RailConfig = 2 | 3 | 4;

export interface CalculatorInput {
  linearFeet: number;
  railConfig: RailConfig;
  corners: number;
  gates: number;
}

export interface MaterialItem {
  name: string;
  qty: number;
  unit: string;
  unitPrice: number;
  subtotal: number;
  note?: string;
}

export interface CalculatorResult {
  materials: MaterialItem[];
  totalLinearFeet: number;
  railConfig: RailConfig;
  totalMaterialsCost: number;
  estimatedWeight: number;
  // Cost comparisons
  woodSplitRailCost20yr: number;
  vinylRanchRailCost20yr: number;
  concreteCost20yr: number;
  savings20yrVsWood: number;
}

// Pricing at 35% gross margin (retail)
const PRICE_PER_FT: Record<RailConfig, number> = {
  2: 34,
  3: 37,
  4: 40,
};

// Post weights by config
const POST_WEIGHT: Record<RailConfig, number> = {
  2: 104,
  3: 178,
  4: 220,
};

const RAIL_WEIGHT = 45; // estimated lbs per 8ft rail
const SECTION_SPAN = 8; // feet between posts

export function calculate(input: CalculatorInput): CalculatorResult {
  const { linearFeet, railConfig, corners, gates } = input;

  const sections = Math.ceil(linearFeet / SECTION_SPAN);
  const linePosts = Math.max(0, sections - 1);
  const endPosts = 2 + gates * 2; // 2 ends + 2 per gate opening
  const cornerPosts = corners;
  const totalPosts = linePosts + endPosts + cornerPosts;
  const totalRails = sections * railConfig;
  const concreteBags = totalPosts * 2; // 2 bags per post

  const postWeight = POST_WEIGHT[railConfig];
  const estimatedWeight = totalPosts * postWeight + totalRails * RAIL_WEIGHT;

  const pricePerFt = PRICE_PER_FT[railConfig];
  const totalMaterialsCost = linearFeet * pricePerFt;

  // Unit prices (estimated from total)
  const postUnitPrice = pricePerFt * SECTION_SPAN * 0.4; // ~40% of section cost is posts
  const railUnitPrice = pricePerFt * SECTION_SPAN * 0.6 / railConfig; // ~60% is rails

  const materials: MaterialItem[] = [
    {
      name: `${railConfig}-Rail Line Post`,
      qty: linePosts,
      unit: "posts",
      unitPrice: postUnitPrice,
      subtotal: linePosts * postUnitPrice,
    },
    {
      name: "End Post",
      qty: endPosts,
      unit: "posts",
      unitPrice: postUnitPrice,
      subtotal: endPosts * postUnitPrice,
    },
  ];

  if (cornerPosts > 0) {
    materials.push({
      name: "Corner Post",
      qty: cornerPosts,
      unit: "posts",
      unitPrice: postUnitPrice * 1.1, // corners slightly more
      subtotal: cornerPosts * postUnitPrice * 1.1,
    });
  }

  materials.push({
    name: "8 ft Concrete Rail",
    qty: totalRails,
    unit: "rails",
    unitPrice: railUnitPrice,
    subtotal: totalRails * railUnitPrice,
  });

  materials.push({
    name: "Fast-Set Concrete (60 lb bags)",
    qty: concreteBags,
    unit: "bags",
    unitPrice: 5.5,
    subtotal: concreteBags * 5.5,
    note: "2 bags per post for footings",
  });

  // 20-year cost comparisons
  const concreteCost20yr = totalMaterialsCost; // one-time, zero maintenance
  const woodSplitRailCost20yr = linearFeet * 20 + (linearFeet * 3 * 4) + (linearFeet * 20); // install + 4 stainings + replacement at yr 12
  const vinylRanchRailCost20yr = linearFeet * 28 + (linearFeet * 15); // install + partial replacement

  return {
    materials,
    totalLinearFeet: linearFeet,
    railConfig,
    totalMaterialsCost,
    estimatedWeight,
    woodSplitRailCost20yr,
    vinylRanchRailCost20yr,
    concreteCost20yr,
    savings20yrVsWood: woodSplitRailCost20yr - concreteCost20yr,
  };
}
