/**
 * Deterministic construction calculation utilities.
 * All arithmetic is pure and separate from UI components.
 */

const FT_TO_M = 0.3048;
const MM_TO_M = 0.001;
const SQFT_TO_SQM = 0.09290304;
const CEMENT_DENSITY_KG_PER_M3 = 1440;
const CEMENT_BAG_KG = 50;

export function toMetres(value, unit) {
  const v = Number(value);
  if (!Number.isFinite(v)) return NaN;
  if (unit === "m") return v;
  if (unit === "ft") return v * FT_TO_M;
  if (unit === "mm") return v * MM_TO_M;
  return NaN;
}

export function roundTo(value, decimals = 2) {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function roundVolume(value) {
  if (value > 0 && value < 0.001) return roundTo(value, 6);
  return roundTo(value, 3);
}

export const CONCRETE_MIXES = {
  M15: { label: "M15 (1 : 2 : 4)", parts: [1, 2, 4] },
  M20: { label: "M20 (1 : 1.5 : 3)", parts: [1, 1.5, 3] },
  M25: { label: "M25 (1 : 1 : 2)", parts: [1, 1, 2] },
  M10: { label: "M10 (1 : 3 : 6)", parts: [1, 3, 6] },
};

export function calculateConcrete({
  length,
  width,
  depth,
  unit = "m",
  grade = "M20",
  dryFactor = 1.54,
  wastagePct = 5,
}) {
  const lM = toMetres(length, unit);
  const wM = toMetres(width, unit);
  const dM = toMetres(depth, unit);
  const waste = Number(wastagePct);
  const factor = Number(dryFactor);

  if (!(lM > 0 && wM > 0 && dM > 0)) {
    throw new Error("Length, width, and depth must be positive numbers.");
  }
  if (!(factor >= 1 && factor <= 2)) {
    throw new Error("Dry volume factor must be between 1.0 and 2.0.");
  }
  if (waste < 0 || waste > 30) {
    throw new Error("Wastage percentage must be between 0% and 30%.");
  }

  const mix = CONCRETE_MIXES[grade] || CONCRETE_MIXES.M20;
  const [cPart, sPart, aPart] = mix.parts;
  const sumParts = cPart + sPart + aPart;

  const wetVolumeM3 = lM * wM * dM;
  const dryVolumeBaseM3 = wetVolumeM3 * factor;
  const dryVolumeWithWasteM3 = dryVolumeBaseM3 * (1 + waste / 100);

  const cementVolumeM3 = (cPart / sumParts) * dryVolumeWithWasteM3;
  const cementKg = cementVolumeM3 * CEMENT_DENSITY_KG_PER_M3;
  const cementBags = cementKg / CEMENT_BAG_KG;

  const sandVolumeM3 = (sPart / sumParts) * dryVolumeWithWasteM3;
  const aggregateVolumeM3 = (aPart / sumParts) * dryVolumeWithWasteM3;

  return {
    wetVolumeM3: roundVolume(wetVolumeM3),
    dryVolumeBaseM3: roundVolume(dryVolumeBaseM3),
    dryVolumeWithWasteM3: roundVolume(dryVolumeWithWasteM3),
    cementVolumeM3: roundVolume(cementVolumeM3),
    cementKg: roundTo(cementKg, cementKg < 1 ? 4 : 1),
    cementBags: Math.ceil(cementBags),
    cementBagsExact: roundTo(cementBags, 2),
    sandVolumeM3: roundVolume(sandVolumeM3),
    sandCft: roundTo(sandVolumeM3 * 35.3147, sandVolumeM3 < 0.001 ? 4 : 2),
    aggregateVolumeM3: roundVolume(aggregateVolumeM3),
    aggregateCft: roundTo(aggregateVolumeM3 * 35.3147, aggregateVolumeM3 < 0.001 ? 4 : 2),
    mixLabel: mix.label,
    sumParts,
    dryFactor: factor,
    wastagePct: waste,
  };
}

export function calculateSteelWeight({
  diameterMm,
  lengthPerBar,
  numBars = 1,
  unit = "m",
}) {
  const d = Number(diameterMm);
  const l = Number(lengthPerBar);
  const qty = Number(numBars);

  if (!(d > 0)) {
    throw new Error("Bar diameter must be a positive number in mm.");
  }
  if (!(l > 0)) {
    throw new Error("Bar length must be a positive number.");
  }
  if (!Number.isInteger(qty) || qty < 1) {
    throw new Error("Number of bars must be a positive whole number.");
  }

  const lengthM = unit === "ft" ? l * FT_TO_M : l;
  const weightPerMetreKg = (d * d) / 162;
  const totalLengthM = lengthM * qty;
  const totalWeightKg = weightPerMetreKg * totalLengthM;
  const totalWeightTonnes = totalWeightKg / 1000;

  return {
    diameterMm: d,
    weightPerMetreKg: roundTo(weightPerMetreKg, 3),
    lengthPerBarM: roundTo(lengthM, 3),
    totalLengthM: roundTo(totalLengthM, 2),
    numBars: qty,
    totalWeightKg: roundTo(totalWeightKg, 2),
    totalWeightTonnes: roundTo(totalWeightTonnes, 4),
  };
}

export function calculateBricks({
  wallLength,
  wallHeight,
  wallThicknessMm = 230,
  brickLengthMm = 190,
  brickWidthMm = 90,
  brickHeightMm = 90,
  mortarMm = 10,
  unit = "m",
  openingArea = 0,
  wastagePct = 5,
}) {
  const lM = toMetres(wallLength, unit);
  const hM = toMetres(wallHeight, unit);
  const tM = Number(wallThicknessMm) * MM_TO_M;
  const bL = Number(brickLengthMm) * MM_TO_M;
  const bW = Number(brickWidthMm) * MM_TO_M;
  const bH = Number(brickHeightMm) * MM_TO_M;
  const mM = Number(mortarMm) * MM_TO_M;
  const waste = Number(wastagePct);

  if (!(lM > 0 && hM > 0 && tM > 0)) {
    throw new Error("Wall length, height, and thickness must be positive.");
  }
  if (!(bL > 0 && bW > 0 && bH > 0) || mM < 0) {
    throw new Error("Brick dimensions must be positive and mortar non-negative.");
  }
  if (waste < 0 || waste > 30) {
    throw new Error("Wastage percentage must be between 0% and 30%.");
  }

  const openNum = Number(openingArea) || 0;
  if (openNum < 0) {
    throw new Error("Opening area cannot be negative.");
  }
  const openingAreaSqM = unit === "ft" ? openNum * SQFT_TO_SQM : openNum;

  const grossAreaSqM = lM * hM;
  if (openingAreaSqM >= grossAreaSqM) {
    throw new Error("Deducted opening area cannot exceed or equal gross wall area.");
  }

  const netAreaSqM = grossAreaSqM - openingAreaSqM;
  const netWallVolumeM3 = netAreaSqM * tM;

  const singleBrickWithMortarM3 = (bL + mM) * (bW + mM) * (bH + mM);
  const rawBricks = netWallVolumeM3 / singleBrickWithMortarM3;
  const wastageBricks = rawBricks * (waste / 100);
  const totalBricks = Math.ceil(rawBricks + wastageBricks);

  return {
    grossAreaSqM: roundTo(grossAreaSqM, 2),
    openingAreaSqM: roundTo(openingAreaSqM, 2),
    netAreaSqM: roundTo(netAreaSqM, 2),
    netWallVolumeM3: roundTo(netWallVolumeM3, 3),
    estimatedBricks: Math.ceil(rawBricks),
    wastageBricks: Math.ceil(wastageBricks),
    totalBricks,
    wastagePct: waste,
  };
}

export function calculatePlaster({
  area,
  thicknessMm = 12,
  mortarRatio = "1:4",
  unit = "sqm",
  dryFactor = 1.33,
  wastagePct = 5,
}) {
  const rawArea = Number(area);
  const tM = Number(thicknessMm) * MM_TO_M;
  const factor = Number(dryFactor);
  const waste = Number(wastagePct);

  if (!(rawArea > 0 && tM > 0)) {
    throw new Error("Surface area and plaster thickness must be positive.");
  }
  if (waste < 0 || waste > 30) {
    throw new Error("Wastage percentage must be between 0% and 30%.");
  }

  const areaSqM = unit === "sqft" ? rawArea * SQFT_TO_SQM : rawArea;
  const [cPart, sPart] = mortarRatio.split(":").map(Number);
  const sumParts = cPart + sPart;

  const wetVolumeM3 = areaSqM * tM;
  const dryVolumeM3 = wetVolumeM3 * factor * (1 + waste / 100);

  const cementVolumeM3 = (cPart / sumParts) * dryVolumeM3;
  const cementKg = cementVolumeM3 * CEMENT_DENSITY_KG_PER_M3;
  const cementBags = cementKg / CEMENT_BAG_KG;
  const sandVolumeM3 = (sPart / sumParts) * dryVolumeM3;

  return {
    areaSqM: roundTo(areaSqM, 2),
    wetVolumeM3: roundTo(wetVolumeM3, 3),
    dryVolumeM3: roundTo(dryVolumeM3, 3),
    cementKg: roundTo(cementKg, 1),
    cementBags: Math.ceil(cementBags),
    cementBagsExact: roundTo(cementBags, 2),
    sandVolumeM3: roundTo(sandVolumeM3, 3),
    sandCft: roundTo(sandVolumeM3 * 35.3147, 2),
    mortarRatio,
    dryFactor: factor,
    wastagePct: waste,
  };
}

export const COST_TIERS = {
  basic: { label: "Basic / Economy Specification", defaultRateSqFt: 1650 },
  standard: { label: "Standard Residential Specification", defaultRateSqFt: 2050 },
  premium: { label: "Premium Specification", defaultRateSqFt: 2650 },
};

export function calculateConstructionCost({
  builtUpArea,
  areaUnit = "sqft",
  ratePerSqFt,
  tier = "standard",
  contingencyPct = 5,
}) {
  const area = Number(builtUpArea);
  const rate = Number(ratePerSqFt);
  const contingency = Number(contingencyPct);

  if (!(area > 0)) {
    throw new Error("Built-up area must be a positive number.");
  }
  if (!(rate > 0)) {
    throw new Error("Rate per sq. ft. must be a positive number.");
  }
  if (contingency < 0 || contingency > 25) {
    throw new Error("Contingency allowance must be between 0% and 25%.");
  }

  const areaSqFt = areaUnit === "sqm" ? area / SQFT_TO_SQM : area;
  const baseCost = areaSqFt * rate;
  const contingencyAmount = baseCost * (contingency / 100);
  const totalEstimatedCost = baseCost + contingencyAmount;

  // Indicative breakdown proportions for typical residential RCC construction
  const breakdown = [
    { label: "Substructure & Superstructure (RCC, Masonry)", pct: 42 },
    { label: "Finishing (Plaster, Flooring, Paint, Doors/Windows)", pct: 34 },
    { label: "MEP Services (Plumbing, Electrical, Sanitary)", pct: 16 },
    { label: "Site Overheads & Supervision", pct: 8 },
  ].map((item) => ({
    ...item,
    amount: Math.round((baseCost * item.pct) / 100),
  }));

  return {
    areaSqFt: roundTo(areaSqFt, 2),
    ratePerSqFt: rate,
    tierLabel: COST_TIERS[tier]?.label || "Custom Rate",
    baseCost: Math.round(baseCost),
    contingencyAmount: Math.round(contingencyAmount),
    totalEstimatedCost: Math.round(totalEstimatedCost),
    contingencyPct: contingency,
    breakdown,
  };
}

export const TOOLS_CATALOG = [
  {
    slug: "concrete-calculator",
    title: "Concrete Calculator",
    summary:
      "Estimate wet concrete volume, dry material volume, cement bags, sand, and aggregate for rectangular pours.",
    inputs: "Length, width, depth, unit (m/ft/mm), mix grade (M10–M25), wastage %",
    guideSlug: "/resources/m20-concrete-mix-ratio-calculation-and-practical-example",
    guideTitle: "M20 Concrete Mix Ratio: Calculation and Practical Example",
  },
  {
    slug: "steel-weight-calculator",
    title: "Steel Weight Calculator",
    summary:
      "Calculate approximate theoretical reinforcement bar weight in kg and tonnes from bar diameter and length.",
    inputs: "Bar diameter (mm), length per bar (m/ft), number of bars",
    guideSlug: "/resources/how-to-calculate-steel-weight-using-bar-diameter",
    guideTitle: "How to Calculate Steel Weight Using Bar Diameter",
  },
  {
    slug: "brick-calculator",
    title: "Brick Calculator",
    summary:
      "Estimate brick quantity for walls with mortar joint thickness, door/window deductions, and wastage allowance.",
    inputs: "Wall length, height, thickness, brick size, mortar thickness, openings",
    guideSlug: "/resources/brickwork-estimation-for-a-100-sq-ft-wall",
    guideTitle: "Brickwork Estimation for a 100 Sq. Ft. Wall",
  },
  {
    slug: "construction-cost-calculator",
    title: "Construction Cost Calculator",
    summary:
      "Calculate an indicative residential building cost estimate with itemised stage breakdown and contingency.",
    inputs: "Built-up area, area unit, specification tier or custom rate, contingency %",
    guideSlug: "/resources/construction-cost-per-sq-ft-in-gujarat-factors-to-consider",
    guideTitle: "Construction Cost Per Sq. Ft. in Gujarat: Factors to Consider",
  },
  {
    slug: "plaster-calculator",
    title: "Plaster Calculator",
    summary:
      "Estimate cement bags and sand volume required for internal or external wall and ceiling plastering.",
    inputs: "Surface area, plaster thickness (mm), mortar ratio (1:3 to 1:6), wastage %",
    guideSlug: "/resources/how-to-calculate-wall-plaster-material",
    guideTitle: "How to Calculate Wall Plaster Material",
  },
];
