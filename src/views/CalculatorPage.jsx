"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import SEOHead from "../components/common/SEOHead";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Button from "../components/common/Button";
import CustomSelect from "../components/common/CustomSelect";
import {
  CONCRETE_MIXES,
  COST_TIERS,
  calculateConcrete,
  calculateSteelWeight,
  calculateBricks,
  calculatePlaster,
  calculateConstructionCost,
  TOOLS_CATALOG,
} from "../utils/calculators";

const TOOL_DOCS = {
  "concrete-calculator": {
    title: "Concrete Calculator",
    metaTitle: "Concrete Calculator (Cement, Sand & Aggregate) | ConstructionSaarthi",
    metaDescription:
      "Calculate wet concrete volume, dry volume, cement bags, sand, and aggregate for slabs, beams, and footings with clear mix ratios and assumptions.",
    whoUses: "Contractors, site engineers, supervisors, and homeowners planning concrete pours.",
    formulaText:
      "Wet Volume = Length × Width × Depth. Dry Volume = Wet Volume × 1.54 (to account for voids in dry loose materials). Individual material volumes = (Ratio Part / Sum of Ratio Parts) × Dry Volume (with wastage). Cement bags = (Cement Volume × 1440 kg/m³) / 50 kg.",
    workedExample:
      "For a 4 m × 3 m × 0.15 m M20 slab (1:1.5:3) with 5% wastage: Wet volume = 1.80 m³. Dry volume with 1.54 factor and 5% wastage = 2.911 m³. Cement = (1 / 5.5) × 2.911 = 0.529 m³ ≈ 762 kg (16 bags of 50 kg). Sand ≈ 0.794 m³; Aggregate ≈ 1.588 m³.",
    limitations:
      "Nominal mix ratios (M10–M25) are indicative only. Structural concrete for columns, heavy beams, or multi-storey RCC frames should follow an approved structural mix design.",
    guideSlug: "/resources/m20-concrete-mix-ratio-calculation-and-practical-example",
    guideTitle: "M20 Concrete Mix Ratio: Calculation and Practical Example",
    howToSteps: [
      "Select your Concrete Mix Grade (M10, M15, M20, or M25) based on structural requirements (M20 is standard for residential RCC slabs, beams, and footings under IS 456:2000).",
      "Choose your preferred measurement unit (metres, feet, or millimetres) and enter the Length, Width, and Depth/Thickness of the pour.",
      "Keep a 5% wastage allowance (or adjust for site handling) and click Calculate Estimate to view wet volume, dry volume, 50 kg cement bags, sand, and coarse aggregate.",
    ],
    referenceTable: {
      title: "Concrete Mix Ratio Reference Table (IS 456 Context)",
      headers: ["Grade", "Mix Ratio (C : S : A)", "Cement / m³ (50 kg bags)", "Common Site Application"],
      rows: [
        ["M10", "1 : 3 : 6", "~4.4 bags", "PCC levelling course, pathways"],
        ["M15", "1 : 2 : 4", "~6.3 bags", "Flooring base, non-structural PCC"],
        ["M20", "1 : 1.5 : 3", "~8.0 bags", "RCC slabs, beams, columns, footings"],
        ["M25", "1 : 1 : 2", "~11.0 bags", "Heavy-load RCC columns, commercial slabs"],
      ],
    },
    faqs: [
      {
        q: "Why is wet volume multiplied by 1.54?",
        a: "Dry loose sand and coarse aggregate contain air voids. When mixed with water and cement paste, the volume compacts by roughly 35%, so ~1.54 m³ of dry loose materials is commonly assumed to produce 1 m³ of compacted wet concrete.",
      },
      {
        q: "Which grade is best for house slab casting in India?",
        a: "As per IS 456:2000, M20 (1:1.5:3) is the minimum recommended grade for reinforced concrete (RCC) slabs and beams.",
      },
      {
        q: "How many kg are in one cement bag, and how many cft in 1 brass?",
        a: "Standard Indian cement bags weigh 50 kg per bag (bulk density 1,440 kg/m³). One brass of sand or aggregate equals 100 cubic feet (cft).",
      },
      {
        q: "Should I add extra wastage?",
        a: "Yes, adding 5% wastage helps cover spillage, mortar sticking to mixer drums, and minor formwork leakage.",
      },
    ],
  },
  "steel-weight-calculator": {
    title: "Steel Weight Calculator",
    metaTitle: "Steel Weight Calculator (D² / 162 Formula) | ConstructionSaarthi",
    metaDescription:
      "Calculate theoretical reinforcement steel bar weight in kg and tonnes using the standard D² / 162 formula for any bar diameter and length.",
    whoUses: "Civil engineers, quantity surveyors, contractors, and bar benders preparing bar bending schedules.",
    formulaText:
      "Weight per metre (kg/m) = D² / 162, where D is the nominal bar diameter in millimetres (derived from steel density 7,850 kg/m³). Total Weight (kg) = Weight per metre × Length (m) × Number of Bars.",
    workedExample:
      "For 10 bars of 12 mm diameter, each 12 m long: Weight/m = 12² / 162 = 0.889 kg/m. Total length = 120 m. Total theoretical weight = 0.889 × 120 = 106.67 kg (0.1067 tonnes).",
    limitations:
      "Outputs represent approximate theoretical weight. Actual supplied weight on weighbridges can vary within IS 1786 rolling tolerances and manufacturer specifications.",
    guideSlug: "/resources/how-to-calculate-steel-weight-using-bar-diameter",
    guideTitle: "How to Calculate Steel Weight Using Bar Diameter",
    howToSteps: [
      "Select the nominal TMT bar diameter (6 mm to 32 mm) from your structural drawing or Bar Bending Schedule (BBS).",
      "Choose length in metres or feet and enter the cutting length per bar.",
      "Enter the total quantity of bars and click Calculate Estimate to get unit weight (kg/m), total kg, and metric tonnes.",
    ],
    referenceTable: {
      title: "Standard TMT Bar Unit Weight Chart (IS 1786)",
      headers: ["Diameter (mm)", "Weight / Metre (kg/m)", "12 m Standard Bar (kg)", "Typical Structural Use"],
      rows: [
        ["8 mm", "0.395 kg/m", "4.74 kg", "Stirrups, slab distribution bars"],
        ["10 mm", "0.617 kg/m", "7.41 kg", "Main slab bars, lintels"],
        ["12 mm", "0.889 kg/m", "10.67 kg", "Beams, small columns, heavy slabs"],
        ["16 mm", "1.580 kg/m", "18.96 kg", "Main column & beam longitudinal bars"],
        ["20 mm", "2.469 kg/m", "29.63 kg", "Heavy columns, multi-storey beams"],
        ["25 mm", "3.858 kg/m", "46.30 kg", "Foundations, high-load columns"],
      ],
    },
    faqs: [
      {
        q: "Where does 162 come from in D² / 162?",
        a: "It comes from (π / 4) × D² × 1 m × 7,850 kg/m³ converted from mm² to m²: (3.14159 / 4) × 7850 / 1,000,000 ≈ 1 / 162.28.",
      },
      {
        q: "What is the standard length of a TMT bar in India?",
        a: "Standard factory-supplied TMT bars are 12 metres (approx. 39.37 feet) long.",
      },
      {
        q: "Does this include lap length or cutting wastage?",
        a: "No. Add appropriate lap lengths, hook allowances, and 3%–5% cutting wastage separately based on your bar bending schedule.",
      },
    ],
  },
  "brick-calculator": {
    title: "Brick Calculator",
    metaTitle: "Brick Calculator with Mortar & Openings | ConstructionSaarthi",
    metaDescription:
      "Estimate the number of bricks required for a wall after deducting doors/windows and adding mortar joint thickness and wastage.",
    whoUses: "Masons, site supervisors, contractors, and homeowners planning masonry work.",
    formulaText:
      "Gross Area = Wall Length × Wall Height. Net Area = Gross Area − Opening Area. Net Wall Volume = Net Area × Wall Thickness. Single Brick Volume with Mortar = (L + mortar) × (W + mortar) × (H + mortar). Total Bricks = (Net Wall Volume / Single Brick Volume with Mortar) × (1 + Wastage%).",
    workedExample:
      "For a 5 m × 3 m wall (230 mm thick) with one 2 m² door opening, standard 190×90×90 mm modular bricks, 10 mm mortar, and 5% wastage: Net area = 13 m², Net volume = 2.99 m³. One brick with mortar = 0.20 × 0.10 × 0.10 = 0.002 m³. Raw bricks = 1,495; with 5% wastage = 1,570 bricks.",
    limitations:
      "Assumes uniform coursing and standard bond. Actual brick counts vary with non-standard brick dimensions, frog size, half-brick vs full-brick bonds, and site breakage.",
    guideSlug: "/resources/brickwork-estimation-for-a-100-sq-ft-wall",
    guideTitle: "Brickwork Estimation for a 100 Sq. Ft. Wall",
    howToSteps: [
      "Select metres or feet and enter the gross Wall Length and Wall Height.",
      "Choose wall thickness: 115 mm (4.5-inch half-brick partition) or 230 mm (9-inch full-brick external wall).",
      "Enter total door/window opening area to deduct and keep 5% wastage to get net wall volume and brick count.",
    ],
    referenceTable: {
      title: "Quick Reference: Bricks per 100 Sq. Ft. Wall (Indicative)",
      headers: ["Wall Type", "Thickness", "Modular Bricks (190×90×90 mm)", "Typical Mortar Ratio"],
      rows: [
        ["Half-Brick Partition Wall", "115 mm (4.5 in)", "~535 – 560 bricks", "1 : 4 (richer mix)"],
        ["Full-Brick External Wall", "230 mm (9 in)", "~1,070 – 1,125 bricks", "1 : 6 cement-sand"],
      ],
    },
    faqs: [
      {
        q: "What is the standard modular brick size in India?",
        a: "Standard modular brick size (IS 1077) is 190 mm × 90 mm × 90 mm (200 × 100 × 100 mm with 10 mm mortar). Conventional regional clay bricks vary (~230 × 110 × 70 mm).",
      },
      {
        q: "Why should door and window openings be deducted?",
        a: "Deducting openings prevents over-ordering bricks for wall sections occupied by frames and glazing.",
      },
      {
        q: "Which mortar ratio is used for 4.5-inch vs 9-inch walls?",
        a: "1:4 cement-sand mortar is commonly used for 4.5-inch partition walls for added stiffness, while 1:6 is standard for 9-inch walls.",
      },
    ],
  },
  "construction-cost-calculator": {
    title: "Construction Cost Calculator",
    metaTitle: "Construction Cost Calculator (Indicative Estimate) | ConstructionSaarthi",
    metaDescription:
      "Estimate indicative residential building construction cost based on built-up area, specification tier or custom rate per sq. ft., and contingency.",
    whoUses: "Homeowners, builders, and project planners preparing early-stage budgets.",
    formulaText:
      "Base Estimated Cost = Built-up Area (sq. ft.) × Rate per sq. ft. Total Estimated Cost = Base Cost × (1 + Contingency%). Breakdown reflects typical indicative shares (42% Structure, 34% Finishing, 16% MEP, 8% Overheads).",
    workedExample:
      "For a 1,200 sq. ft. home at ₹2,050/sq. ft. with 5% contingency: Base cost = ₹24,60,000. Contingency = ₹1,23,000. Total indicative estimate = ₹25,83,000.",
    limitations:
      "Reference tier rates are illustrative regional benchmarks (Gujarat/India residential context, 2026) and NOT live market quotes. Land cost, municipal approvals, compound walls, deep foundations, solar, modular interiors, and GST are excluded unless factored into your rate.",
    guideSlug: "/resources/construction-cost-per-sq-ft-in-gujarat-factors-to-consider",
    guideTitle: "Construction Cost Per Sq. Ft. in Gujarat: Factors to Consider",
    howToSteps: [
      "Enter your total proposed Built-up Area in sq. ft. or sq. m.",
      "Choose a Specification Tier (Basic, Standard, or Premium) or enter your local contractor's quoted rate per sq. ft.",
      "Set a contingency allowance (typically 5%–10%) to view an itemised structural, finishing, and MEP budget breakdown.",
    ],
    referenceTable: {
      title: "Indicative Residential Cost Breakdown Share",
      headers: ["Cost Component", "Typical Share", "Key Cost Drivers"],
      rows: [
        ["Substructure & Superstructure (RCC, Masonry)", "~42%", "Soil depth, floor count, steel & cement rates"],
        ["Finishing (Plaster, Tiles, Paint, Doors/Windows)", "~34%", "Flooring brand, window frames, elevation work"],
        ["MEP Services (Plumbing, Electrical, Sanitary)", "~16%", "Concealed wiring, sanitaryware, CPVC/UPVC specs"],
        ["Site Overheads & Supervision", "~8%", "Site labour welfare, curing, supervision"],
      ],
    },
    faqs: [
      {
        q: "Is the default tier rate a guaranteed contractor quote?",
        a: "No. Default rates are indicative reference benchmarks only. Always enter a local contractor rate or obtain itemised BOQ quotes for your city and specification.",
      },
      {
        q: "What is typically excluded from basic per sq. ft. rates?",
        a: "Land purchase, government/RERA approvals, borewell, lift, modular kitchen/wardrobes, compound walls, and GST are usually quoted separately.",
      },
      {
        q: "Why should I include a 5%–10% contingency?",
        a: "Material price fluctuations, foundation depth adjustments after excavation, and mid-project specification upgrades are common on residential builds.",
      },
    ],
  },
  "plaster-calculator": {
    title: "Plaster Calculator",
    metaTitle: "Plaster Calculator (Cement & Sand Mortar) | ConstructionSaarthi",
    metaDescription:
      "Calculate cement bags and sand required for 12 mm, 15 mm, or 20 mm wall and ceiling plastering using mortar ratios.",
    whoUses: "Site engineers, plastering contractors, and supervisors estimating finishing mortar.",
    formulaText:
      "Wet Plaster Volume = Surface Area × Plaster Thickness. Dry Volume = Wet Volume × 1.33 × (1 + Wastage%). Cement & Sand volumes are split by mortar ratio (e.g. 1:4 = 1 part cement + 4 parts sand).",
    workedExample:
      "For 100 m² wall area with 12 mm thickness, 1:4 mortar, 1.33 dry factor, and 5% wastage: Wet volume = 1.20 m³. Dry volume = 1.676 m³. Cement = (1/5) × 1.676 = 0.335 m³ ≈ 483 kg (10 bags). Sand = 1.341 m³.",
    limitations:
      "Uneven brickwork, plumb corrections, and excessive rebound during application can increase actual mortar consumption beyond theoretical thickness.",
    guideSlug: "/resources/how-to-calculate-wall-plaster-material",
    guideTitle: "How to Calculate Wall Plaster Material",
    howToSteps: [
      "Select sq. m. or sq. ft. and enter the net plasterable wall or ceiling surface area (after deducting large openings).",
      "Choose plaster thickness (12 mm internal, 15 mm rough/external, or 20 mm double-coat external) and mortar ratio (1:3 to 1:6).",
      "Click Calculate Estimate to get dry mortar volume, 50 kg cement bags, and fine sand quantity.",
    ],
    referenceTable: {
      title: "Standard Plaster Thickness & Mortar Ratio Guide",
      headers: ["Application", "Thickness", "Common Mortar Ratio", "Notes"],
      rows: [
        ["RCC Ceiling Plaster", "6 – 10 mm", "1 : 3 or 1 : 4", "Thin coat on smooth shuttered soffit"],
        ["Internal Smooth Wall", "12 mm", "1 : 4 or 1 : 5", "Standard internal masonry face"],
        ["Rough / External Wall", "15 – 20 mm", "1 : 4", "Weather-exposed or uneven brick faces"],
      ],
    },
    faqs: [
      {
        q: "Which mortar ratio is used for internal vs external plaster?",
        a: "1:4 or 1:5 is commonly used for internal wall plaster (12 mm), while 1:3 or 1:4 is often used for ceilings or external weather-exposed plaster (15–20 mm).",
      },
      {
        q: "Why is a 1.33 factor used for plaster instead of 1.54?",
        a: "Plaster mortar uses only cement and fine sand (no coarse aggregate), so the void adjustment factor is lower (typically ~1.30–1.35) than concrete.",
      },
      {
        q: "How long should plaster be cured?",
        a: "Water curing for at least 7 days after plastering prevents shrinkage cracks and helps the mortar achieve proper surface hardness.",
      },
    ],
  },
};

const CalculatorPage = ({ slug }) => {
  const doc = TOOL_DOCS[slug];

  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  // Concrete state
  const [cUnit, setCUnit] = useState("m");
  const [cLen, setCLen] = useState("4");
  const [cWid, setCWid] = useState("3");
  const [cDep, setCDep] = useState("0.15");
  const [cGrade, setCGrade] = useState("M20");
  const [cWaste, setCWaste] = useState("5");

  // Steel state
  const [sDia, setSDia] = useState("12");
  const [sLen, setSLen] = useState("12");
  const [sUnit, setSUnit] = useState("m");
  const [sBars, setSBars] = useState("10");

  // Brick state
  const [bUnit, setBUnit] = useState("m");
  const [bLen, setBLen] = useState("5");
  const [bHgt, setBHgt] = useState("3");
  const [bThk, setBThk] = useState("230");
  const [bOpen, setBOpen] = useState("2");
  const [bWaste, setBWaste] = useState("5");

  // Cost state
  const [costArea, setCostArea] = useState("1200");
  const [costUnit, setCostUnit] = useState("sqft");
  const [costTier, setCostTier] = useState("standard");
  const [costRate, setCostRate] = useState(
    String(COST_TIERS.standard.defaultRateSqFt)
  );
  const [costCont, setCostCont] = useState("5");

  // Plaster state
  const [pArea, setPArea] = useState("100");
  const [pUnit, setPUnit] = useState("sqm");
  const [pThk, setPThk] = useState("12");
  const [pRatio, setPRatio] = useState("1:4");
  const [pWaste, setPWaste] = useState("5");

  useEffect(() => {
    setError("");
    setResult(null);
  }, [slug]);

  if (!doc) {
    return null;
  }

  const handleCalculate = (e) => {
    e.preventDefault();
    setError("");
    try {
      if (slug === "concrete-calculator") {
        setResult(
          calculateConcrete({
            length: cLen,
            width: cWid,
            depth: cDep,
            unit: cUnit,
            grade: cGrade,
            wastagePct: cWaste,
          })
        );
      } else if (slug === "steel-weight-calculator") {
        setResult(
          calculateSteelWeight({
            diameterMm: sDia,
            lengthPerBar: sLen,
            numBars: Number(sBars),
            unit: sUnit,
          })
        );
      } else if (slug === "brick-calculator") {
        setResult(
          calculateBricks({
            wallLength: bLen,
            wallHeight: bHgt,
            wallThicknessMm: bThk,
            unit: bUnit,
            openingArea: bOpen,
            wastagePct: bWaste,
          })
        );
      } else if (slug === "construction-cost-calculator") {
        setResult(
          calculateConstructionCost({
            builtUpArea: costArea,
            areaUnit: costUnit,
            ratePerSqFt: costRate,
            tier: costTier,
            contingencyPct: costCont,
          })
        );
      } else if (slug === "plaster-calculator") {
        setResult(
          calculatePlaster({
            area: pArea,
            unit: pUnit,
            thicknessMm: pThk,
            mortarRatio: pRatio,
            wastagePct: pWaste,
          })
        );
      }
    } catch (err) {
      setResult(null);
      setError(err.message || "Invalid input values.");
    }
  };

  const handleReset = () => {
    setError("");
    setResult(null);
    if (slug === "concrete-calculator") {
      setCLen("");
      setCWid("");
      setCDep("");
    } else if (slug === "steel-weight-calculator") {
      setSDia("");
      setSLen("");
      setSBars("1");
    } else if (slug === "brick-calculator") {
      setBLen("");
      setBHgt("");
      setBOpen("0");
    } else if (slug === "construction-cost-calculator") {
      setCostArea("");
    } else if (slug === "plaster-calculator") {
      setPArea("");
    }
  };

  const otherTools = TOOLS_CATALOG.filter((t) => t.slug !== slug);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <SEOHead
        title={doc.metaTitle}
        description={doc.metaDescription}
        canonicalPath={`/tools/${slug}`}
      />
      <Header />

      <main className="flex-grow py-10 px-4 lg:px-14 2xl:px-[260px]">
        <div className="max-w-5xl mx-auto space-y-8">
          <Breadcrumbs
            items={[
              { label: "Free Tools", to: "/tools" },
              { label: doc.title },
            ]}
          />

          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-[#060C12]">
              {doc.title}
            </h1>
            <p className="text-sm md:text-base text-[#5F5F5F]">
              <strong className="text-[#2D2D2D]">Who can use it:</strong>{" "}
              {doc.whoUses}
            </p>
          </div>

          {/* Interactive Calculator Card */}
          <div className="bg-white rounded-2xl border border-[#E9E2D8] p-6 sm:p-8 shadow-sm">
            <form onSubmit={handleCalculate} className="space-y-5">
              {slug === "concrete-calculator" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="c-unit" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Dimension Unit
                    </label>
                    <CustomSelect
                      id="c-unit"
                      value={cUnit}
                      onChange={(e) => setCUnit(e.target.value)}
                      options={[
                        { value: "m", label: "Metres (m)" },
                        { value: "ft", label: "Feet (ft)" },
                        { value: "mm", label: "Millimetres (mm)" },
                      ]}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-len" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Length ({cUnit})
                    </label>
                    <input
                      id="c-len"
                      type="number"
                      step="any"
                      min="0.001"
                      required
                      value={cLen}
                      onChange={(e) => setCLen(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-wid" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Width ({cUnit})
                    </label>
                    <input
                      id="c-wid"
                      type="number"
                      step="any"
                      min="0.001"
                      required
                      value={cWid}
                      onChange={(e) => setCWid(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-dep" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Depth / Thickness ({cUnit})
                    </label>
                    <input
                      id="c-dep"
                      type="number"
                      step="any"
                      min="0.001"
                      required
                      value={cDep}
                      onChange={(e) => setCDep(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-grade" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Concrete Mix Grade
                    </label>
                    <CustomSelect
                      id="c-grade"
                      value={cGrade}
                      onChange={(e) => setCGrade(e.target.value)}
                      options={Object.entries(CONCRETE_MIXES).map(([key, val]) => ({
                        value: key,
                        label: val.label,
                      }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-waste" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Wastage Allowance (%)
                    </label>
                    <input
                      id="c-waste"
                      type="number"
                      step="any"
                      min="0"
                      max="30"
                      value={cWaste}
                      onChange={(e) => setCWaste(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>
              )}

              {slug === "steel-weight-calculator" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label htmlFor="s-dia" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Bar Diameter (mm)
                    </label>
                    <CustomSelect
                      id="s-dia"
                      value={sDia}
                      onChange={(e) => setSDia(e.target.value)}
                      options={[6, 8, 10, 12, 16, 20, 25, 32].map((d) => ({
                        value: String(d),
                        label: `${d} mm`,
                      }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="s-unit" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Length Unit
                    </label>
                    <CustomSelect
                      id="s-unit"
                      value={sUnit}
                      onChange={(e) => setSUnit(e.target.value)}
                      options={[
                        { value: "m", label: "Metres (m)" },
                        { value: "ft", label: "Feet (ft)" },
                      ]}
                    />
                  </div>
                  <div>
                    <label htmlFor="s-len" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Length per Bar ({sUnit})
                    </label>
                    <input
                      id="s-len"
                      type="number"
                      step="any"
                      min="0.01"
                      required
                      value={sLen}
                      onChange={(e) => setSLen(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="s-bars" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Quantity of Bars
                    </label>
                    <input
                      id="s-bars"
                      type="number"
                      min="1"
                      step="1"
                      required
                      value={sBars}
                      onChange={(e) => setSBars(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>
              )}

              {slug === "brick-calculator" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="b-unit" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Wall Unit
                    </label>
                    <CustomSelect
                      id="b-unit"
                      value={bUnit}
                      onChange={(e) => setBUnit(e.target.value)}
                      options={[
                        { value: "m", label: "Metres (m)" },
                        { value: "ft", label: "Feet (ft)" },
                      ]}
                    />
                  </div>
                  <div>
                    <label htmlFor="b-len" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Wall Length ({bUnit})
                    </label>
                    <input
                      id="b-len"
                      type="number"
                      step="any"
                      min="0.1"
                      required
                      value={bLen}
                      onChange={(e) => setBLen(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="b-hgt" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Wall Height ({bUnit})
                    </label>
                    <input
                      id="b-hgt"
                      type="number"
                      step="any"
                      min="0.1"
                      required
                      value={bHgt}
                      onChange={(e) => setBHgt(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="b-thk" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Wall Thickness
                    </label>
                    <CustomSelect
                      id="b-thk"
                      value={bThk}
                      onChange={(e) => setBThk(e.target.value)}
                      options={[
                        { value: "115", label: "115 mm (4.5 in Half-Brick)" },
                        { value: "230", label: "230 mm (9 in Full-Brick)" },
                      ]}
                    />
                  </div>
                  <div>
                    <label htmlFor="b-open" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Openings Deduction ({bUnit === "ft" ? "sq. ft." : "sq. m."})
                    </label>
                    <input
                      id="b-open"
                      type="number"
                      step="any"
                      min="0"
                      value={bOpen}
                      onChange={(e) => setBOpen(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="b-waste" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Wastage Allowance (%)
                    </label>
                    <input
                      id="b-waste"
                      type="number"
                      step="any"
                      min="0"
                      max="30"
                      value={bWaste}
                      onChange={(e) => setBWaste(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>
              )}

              {slug === "construction-cost-calculator" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="cost-area" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Built-up Area
                    </label>
                    <input
                      id="cost-area"
                      type="number"
                      step="any"
                      min="1"
                      required
                      value={costArea}
                      onChange={(e) => setCostArea(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="cost-unit" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Area Unit
                    </label>
                    <CustomSelect
                      id="cost-unit"
                      value={costUnit}
                      onChange={(e) => setCostUnit(e.target.value)}
                      options={[
                        { value: "sqft", label: "Square Feet (sq. ft.)" },
                        { value: "sqm", label: "Square Metres (sq. m.)" },
                      ]}
                    />
                  </div>
                  <div>
                    <label htmlFor="cost-tier" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Specification Tier
                    </label>
                    <CustomSelect
                      id="cost-tier"
                      value={costTier}
                      onChange={(e) => {
                        const t = e.target.value;
                        setCostTier(t);
                        if (COST_TIERS[t]) {
                          setCostRate(String(COST_TIERS[t].defaultRateSqFt));
                        }
                      }}
                      options={Object.entries(COST_TIERS).map(([key, val]) => ({
                        value: key,
                        label: val.label,
                      }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="cost-rate" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Rate per sq. ft. (INR ₹)
                    </label>
                    <input
                      id="cost-rate"
                      type="number"
                      step="any"
                      min="1"
                      required
                      value={costRate}
                      onChange={(e) => setCostRate(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="cost-cont" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Contingency (%)
                    </label>
                    <input
                      id="cost-cont"
                      type="number"
                      step="any"
                      min="0"
                      max="25"
                      value={costCont}
                      onChange={(e) => setCostCont(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>
              )}

              {slug === "plaster-calculator" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="p-unit" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Area Unit
                    </label>
                    <CustomSelect
                      id="p-unit"
                      value={pUnit}
                      onChange={(e) => setPUnit(e.target.value)}
                      options={[
                        { value: "sqm", label: "Square Metres (sq. m.)" },
                        { value: "sqft", label: "Square Feet (sq. ft.)" },
                      ]}
                    />
                  </div>
                  <div>
                    <label htmlFor="p-area" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Plaster Surface Area
                    </label>
                    <input
                      id="p-area"
                      type="number"
                      step="any"
                      min="0.1"
                      required
                      value={pArea}
                      onChange={(e) => setPArea(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="p-thk" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Plaster Thickness
                    </label>
                    <CustomSelect
                      id="p-thk"
                      value={pThk}
                      onChange={(e) => setPThk(e.target.value)}
                      options={[
                        { value: "12", label: "12 mm (Internal Wall)" },
                        { value: "15", label: "15 mm (Rough / External)" },
                        { value: "20", label: "20 mm (Double Coat External)" },
                      ]}
                    />
                  </div>
                  <div>
                    <label htmlFor="p-ratio" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Mortar Ratio (Cement : Sand)
                    </label>
                    <CustomSelect
                      id="p-ratio"
                      value={pRatio}
                      onChange={(e) => setPRatio(e.target.value)}
                      options={[
                        { value: "1:3", label: "1 : 3" },
                        { value: "1:4", label: "1 : 4" },
                        { value: "1:5", label: "1 : 5" },
                        { value: "1:6", label: "1 : 6" },
                      ]}
                    />
                  </div>
                  <div>
                    <label htmlFor="p-waste" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Wastage Allowance (%)
                    </label>
                    <input
                      id="p-waste"
                      type="number"
                      step="any"
                      min="0"
                      max="30"
                      value={pWaste}
                      onChange={(e) => setPWaste(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-800"
                >
                  {error}
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <Button type="submit" variant="primary">
                  Calculate Estimate
                </Button>
                <Button type="button" variant="outline" onClick={handleReset}>
                  Reset
                </Button>
              </div>
            </form>

            {/* Accessible Result Summary */}
            <div aria-live="polite" className="mt-6">
              {result && slug === "concrete-calculator" && (
                <div className="bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#060C12]">
                    Estimated Concrete Quantities ({result.mixLabel})
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Wet Volume</p>
                      <p className="text-lg font-bold text-[#060C12]">{result.wetVolumeM3} m³</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Cement (50 kg bags)</p>
                      <p className="text-lg font-bold text-[#B02E0C]">
                        {result.cementBags} {result.cementBags === 1 ? "bag" : "bags"}
                      </p>
                      <p className="text-xs text-[#5F5F5F]">({result.cementKg} kg)</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Sand</p>
                      <p className="text-lg font-bold text-[#060C12]">{result.sandVolumeM3} m³</p>
                      <p className="text-xs text-[#5F5F5F]">({result.sandCft} cft)</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Aggregate</p>
                      <p className="text-lg font-bold text-[#060C12]">{result.aggregateVolumeM3} m³</p>
                      <p className="text-xs text-[#5F5F5F]">({result.aggregateCft} cft)</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#5F5F5F]">
                    Assumptions: Dry volume factor {result.dryFactor}, ratio sum {result.sumParts},
                    cement density 1,440 kg/m³ (50 kg/bag), wastage {result.wastagePct}%.
                    Total dry volume used: {result.dryVolumeWithWasteM3} m³.
                  </p>
                </div>
              )}

              {result && slug === "steel-weight-calculator" && (
                <div className="bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#060C12]">
                    Estimated Theoretical Steel Weight
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Weight per Metre</p>
                      <p className="text-lg font-bold text-[#060C12]">{result.weightPerMetreKg} kg/m</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Total Length ({result.numBars} bars)</p>
                      <p className="text-lg font-bold text-[#060C12]">{result.totalLengthM} m</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Total Theoretical Weight</p>
                      <p className="text-lg font-bold text-[#B02E0C]">{result.totalWeightKg} kg</p>
                      <p className="text-xs text-[#5F5F5F]">({result.totalWeightTonnes} tonnes)</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#5F5F5F]">
                    Formula: ({result.diameterMm}² / 162) × {result.totalLengthM} m. Approximate theoretical weight only.
                  </p>
                </div>
              )}

              {result && slug === "brick-calculator" && (
                <div className="bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#060C12]">
                    Estimated Brick Quantity
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Net Wall Area</p>
                      <p className="text-lg font-bold text-[#060C12]">{result.netAreaSqM} m²</p>
                      <p className="text-xs text-[#5F5F5F]">(Gross {result.grossAreaSqM} − {result.openingAreaSqM} m²)</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Net Wall Volume</p>
                      <p className="text-lg font-bold text-[#060C12]">{result.netWallVolumeM3} m³</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Base Bricks + Wastage</p>
                      <p className="text-lg font-bold text-[#060C12]">{result.estimatedBricks} + {result.wastageBricks}</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Total Estimated Bricks</p>
                      <p className="text-lg font-bold text-[#B02E0C]">{result.totalBricks} bricks</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#5F5F5F]">
                    Assumptions: Modular brick 190×90×90 mm with 10 mm mortar joint, {result.wastagePct}% wastage.
                  </p>
                </div>
              )}

              {result && slug === "construction-cost-calculator" && (
                <div className="bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#060C12]">
                    Indicative Building Cost Estimate
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Base Cost ({result.areaSqFt} sq. ft.)</p>
                      <p className="text-lg font-bold text-[#060C12]">
                        ₹{result.baseCost.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Contingency ({result.contingencyPct}%)</p>
                      <p className="text-lg font-bold text-[#060C12]">
                        ₹{result.contingencyAmount.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Total Indicative Estimate</p>
                      <p className="text-lg font-bold text-[#B02E0C]">
                        ₹{result.totalEstimatedCost.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {result.breakdown.map((item) => (
                      <div
                        key={item.label}
                        className="flex justify-between items-center bg-white rounded-lg px-4 py-2.5 border border-[#E9E2D8] text-xs"
                      >
                        <span className="text-[#5F5F5F]">
                          {item.label} ({item.pct}%)
                        </span>
                        <span className="font-semibold text-[#060C12]">
                          ₹{item.amount.toLocaleString("en-IN")}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-[#5F5F5F]">
                    Tier: {result.tierLabel} at ₹{result.ratePerSqFt}/sq. ft. This is an indicative budget estimate, not a contractor quotation.
                  </p>
                </div>
              )}

              {result && slug === "plaster-calculator" && (
                <div className="bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#060C12]">
                    Estimated Plaster Mortar Quantities ({result.mortarRatio})
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Surface Area</p>
                      <p className="text-lg font-bold text-[#060C12]">{result.areaSqM} m²</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Dry Mortar Volume</p>
                      <p className="text-lg font-bold text-[#060C12]">{result.dryVolumeM3} m³</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Cement (50 kg bags)</p>
                      <p className="text-lg font-bold text-[#B02E0C]">
                        {result.cementBags} {result.cementBags === 1 ? "bag" : "bags"}
                      </p>
                      <p className="text-xs text-[#5F5F5F]">({result.cementKg} kg)</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E9E2D8]">
                      <p className="text-xs text-[#5F5F5F]">Sand</p>
                      <p className="text-lg font-bold text-[#060C12]">{result.sandVolumeM3} m³</p>
                      <p className="text-xs text-[#5F5F5F]">({result.sandCft} cft)</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#5F5F5F]">
                    Assumptions: Dry mortar factor {result.dryFactor}, wastage {result.wastagePct}%, cement density 1,440 kg/m³.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* How to Use & Reference Table */}
          {doc.howToSteps && (
            <div className="bg-white rounded-2xl border border-[#E9E2D8] p-6 space-y-3">
              <h2 className="text-xl font-bold text-[#060C12]">
                How to Use This {doc.title}
              </h2>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-[#5F5F5F] leading-relaxed">
                {doc.howToSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          )}

          {doc.referenceTable && (
            <div className="bg-white rounded-2xl border border-[#E9E2D8] p-6 space-y-3">
              <h2 className="text-xl font-bold text-[#060C12]">
                {doc.referenceTable.title}
              </h2>
              <div className="overflow-x-auto rounded-xl border border-[#E9E2D8]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#F9F6F3] text-[#060C12] font-semibold">
                    <tr>
                      {doc.referenceTable.headers.map((h) => (
                        <th key={h} className="px-4 py-3 border-b border-[#E9E2D8]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9E2D8]">
                    {doc.referenceTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="bg-white">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 text-[#2D2D2D]">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Methodology, Worked Example & Limitations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-[#E9E2D8] p-6 space-y-3">
              <h2 className="text-xl font-bold text-[#060C12]">
                Formula & Methodology
              </h2>
              <p className="text-sm text-[#5F5F5F] leading-relaxed">
                {doc.formulaText}
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-[#E9E2D8] p-6 space-y-3">
              <h2 className="text-xl font-bold text-[#060C12]">
                Worked Example
              </h2>
              <p className="text-sm text-[#5F5F5F] leading-relaxed">
                {doc.workedExample}
              </p>
            </div>
          </div>

          <div className="bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-6 space-y-3">
            <h2 className="text-xl font-bold text-[#060C12]">
              Assumptions & Limitations
            </h2>
            <p className="text-sm text-[#5F5F5F] leading-relaxed">
              {doc.limitations}
            </p>
            <p className="text-xs text-[#5F5F5F]">
              Related guide:{" "}
              <Link href={doc.guideSlug} className="text-[#B02E0C] font-medium hover:underline">
                {doc.guideTitle}
              </Link>{" "}
              |{" "}
              <Link href="/disclaimer" className="text-[#B02E0C] hover:underline">
                Full Disclaimer
              </Link>
            </p>
          </div>

          {/* FAQs */}
          <div className="bg-white rounded-2xl border border-[#E9E2D8] p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#060C12]">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {doc.faqs.map((faq) => (
                <div key={faq.q} className="border-b border-[#E9E2D8] last:border-0 pb-4 last:pb-0">
                  <h3 className="font-semibold text-[#060C12] text-sm md:text-base mb-1">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-[#5F5F5F] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Indicative Market Rates & Wastage Allowances */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-[#E9E2D8] p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#060C12]">
                Indicative Indian Material Rates (2026 Reference)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-[#E9E2D8]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F9F6F3] text-[#060C12] font-semibold">
                    <tr>
                      <th className="px-3 py-2.5 border-b border-[#E9E2D8]">Material</th>
                      <th className="px-3 py-2.5 border-b border-[#E9E2D8]">Unit</th>
                      <th className="px-3 py-2.5 border-b border-[#E9E2D8]">Indicative Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9E2D8]">
                    <tr>
                      <td className="px-3 py-2 text-[#2D2D2D]">Cement (OPC 53 / PPC)</td>
                      <td className="px-3 py-2 text-[#5F5F5F]">50 kg Bag</td>
                      <td className="px-3 py-2 text-[#2D2D2D]">₹360 – ₹430</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 text-[#2D2D2D]">TMT Steel (Fe 500D / 550D)</td>
                      <td className="px-3 py-2 text-[#5F5F5F]">Per Kg</td>
                      <td className="px-3 py-2 text-[#2D2D2D]">₹62 – ₹74 / kg</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 text-[#2D2D2D]">River Sand / M-Sand</td>
                      <td className="px-3 py-2 text-[#5F5F5F]">Per cu. ft.</td>
                      <td className="px-3 py-2 text-[#2D2D2D]">₹45 – ₹75 / cft</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 text-[#2D2D2D]">20 mm Coarse Aggregate</td>
                      <td className="px-3 py-2 text-[#5F5F5F]">Per cu. ft.</td>
                      <td className="px-3 py-2 text-[#2D2D2D]">₹35 – ₹50 / cft</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 text-[#2D2D2D]">Red Clay Bricks</td>
                      <td className="px-3 py-2 text-[#5F5F5F]">Per 1,000 Nos</td>
                      <td className="px-3 py-2 text-[#2D2D2D]">₹6,500 – ₹9,500</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-[#5F5F5F]">
                Rates vary by city, brand, and transport distance. Always verify with local suppliers before procurement.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#E9E2D8] p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#060C12]">
                Standard Site Wastage Allowances (IS 1200 & Field Practice)
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#5F5F5F] leading-relaxed">
                <li>
                  <strong className="text-[#2D2D2D]">Concrete (RMC / Site Mix):</strong>{" "}
                  Add <strong>3% – 5%</strong> for spillage, mixer residue, and minor formwork bulging.
                </li>
                <li>
                  <strong className="text-[#2D2D2D]">TMT Steel Bars:</strong>{" "}
                  Add <strong>3% – 5%</strong> for cutting off-cuts, spacer chairs, and lap lengths.
                </li>
                <li>
                  <strong className="text-[#2D2D2D]">Bricks & Blocks:</strong>{" "}
                  Add <strong>5% – 8%</strong> for transit breakage and half-brick cutting at corners.
                </li>
                <li>
                  <strong className="text-[#2D2D2D]">Wall & Ceiling Plaster:</strong>{" "}
                  Add <strong>5% – 10%</strong> for rebound loss and uneven masonry plumb variations.
                </li>
                <li>
                  <strong className="text-[#2D2D2D]">Tiles & Flooring:</strong>{" "}
                  Add <strong>7% – 10%</strong> (12%–15% for diagonal laying patterns) plus skirting spares.
                </li>
              </ul>
            </div>
          </div>

          {/* Other Calculators */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#060C12]">
              Other Free Calculators
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="bg-white rounded-xl border border-[#E9E2D8] p-4 hover:border-[#B02E0C] transition-colors"
                >
                  <p className="font-semibold text-sm text-[#060C12] mb-1">
                    {tool.title}
                  </p>
                  <p className="text-xs text-[#5F5F5F] line-clamp-2">
                    {tool.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CalculatorPage;
