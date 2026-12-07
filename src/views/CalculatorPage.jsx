"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import SEOHead from "../components/common/SEOHead";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Button from "../components/common/Button";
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
    faqs: [
      {
        q: "Why is wet volume multiplied by 1.54?",
        a: "Dry loose sand and coarse aggregate contain air voids. When mixed with water and cement paste, the volume compacts by roughly 35%, so ~1.54 m³ of dry loose materials is commonly assumed to produce 1 m³ of compacted wet concrete.",
      },
      {
        q: "How many kg are in one cement bag?",
        a: "Standard Indian cement bags weigh 50 kg per bag, with an assumed bulk density of 1,440 kg/m³.",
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
    faqs: [
      {
        q: "Where does 162 come from in D² / 162?",
        a: "It comes from (π / 4) × D² × 1 m × 7,850 kg/m³ converted from mm² to m²: (3.14159 / 4) × 7850 / 1,000,000 ≈ 1 / 162.28.",
      },
      {
        q: "Does this include lap length or wastage?",
        a: "No. Add appropriate lap lengths, hook allowances, and cutting wastage separately based on your bar bending schedule.",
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
    faqs: [
      {
        q: "What is the standard modular brick size in India?",
        a: "Standard modular brick size is 190 mm × 90 mm × 90 mm (200 × 100 × 100 mm with 10 mm mortar). Conventional regional bricks are often ~230 × 110 × 70 mm.",
      },
      {
        q: "Why should door and window openings be deducted?",
        a: "Deducting openings prevents over-ordering bricks for wall sections occupied by frames and glazing.",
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
    faqs: [
      {
        q: "Is the default tier rate a guaranteed contractor quote?",
        a: "No. Default rates are indicative reference benchmarks only. Always enter a local contractor rate or obtain itemised BOQ quotes for your city and specification.",
      },
      {
        q: "What is typically excluded from basic per sq. ft. rates?",
        a: "Land purchase, government/RERA approvals, borewell, lift, modular kitchen/wardrobes, and external landscaping are usually quoted separately.",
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
    faqs: [
      {
        q: "Which mortar ratio is used for internal vs external plaster?",
        a: "1:4 or 1:5 is commonly used for internal wall plaster (12 mm), while 1:3 or 1:4 is often used for ceilings or external weather-exposed plaster (15–20 mm).",
      },
      {
        q: "Why is a 1.33 factor used for plaster instead of 1.54?",
        a: "Plaster mortar uses only cement and fine sand (no coarse aggregate), so the void adjustment factor is lower (typically ~1.30–1.35) than concrete.",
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
                    <select
                      id="c-unit"
                      value={cUnit}
                      onChange={(e) => setCUnit(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm bg-white"
                    >
                      <option value="m">Metres (m)</option>
                      <option value="ft">Feet (ft)</option>
                      <option value="mm">Millimetres (mm)</option>
                    </select>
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
                    <select
                      id="c-grade"
                      value={cGrade}
                      onChange={(e) => setCGrade(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm bg-white"
                    >
                      {Object.entries(CONCRETE_MIXES).map(([key, val]) => (
                        <option key={key} value={key}>
                          {val.label}
                        </option>
                      ))}
                    </select>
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
                    <select
                      id="s-dia"
                      value={sDia}
                      onChange={(e) => setSDia(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm bg-white"
                    >
                      {[6, 8, 10, 12, 16, 20, 25, 32].map((d) => (
                        <option key={d} value={d}>
                          {d} mm
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="s-unit" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Length Unit
                    </label>
                    <select
                      id="s-unit"
                      value={sUnit}
                      onChange={(e) => setSUnit(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm bg-white"
                    >
                      <option value="m">Metres (m)</option>
                      <option value="ft">Feet (ft)</option>
                    </select>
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
                    <select
                      id="b-unit"
                      value={bUnit}
                      onChange={(e) => setBUnit(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm bg-white"
                    >
                      <option value="m">Metres (m)</option>
                      <option value="ft">Feet (ft)</option>
                    </select>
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
                    <select
                      id="b-thk"
                      value={bThk}
                      onChange={(e) => setBThk(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm bg-white"
                    >
                      <option value="115">115 mm (4.5 in Half-Brick)</option>
                      <option value="230">230 mm (9 in Full-Brick)</option>
                    </select>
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
                    <select
                      id="cost-unit"
                      value={costUnit}
                      onChange={(e) => setCostUnit(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm bg-white"
                    >
                      <option value="sqft">Square Feet (sq. ft.)</option>
                      <option value="sqm">Square Metres (sq. m.)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cost-tier" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Specification Tier
                    </label>
                    <select
                      id="cost-tier"
                      value={costTier}
                      onChange={(e) => {
                        const t = e.target.value;
                        setCostTier(t);
                        if (COST_TIERS[t]) {
                          setCostRate(String(COST_TIERS[t].defaultRateSqFt));
                        }
                      }}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm bg-white"
                    >
                      {Object.entries(COST_TIERS).map(([key, val]) => (
                        <option key={key} value={key}>
                          {val.label}
                        </option>
                      ))}
                    </select>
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
                    <select
                      id="p-unit"
                      value={pUnit}
                      onChange={(e) => setPUnit(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm bg-white"
                    >
                      <option value="sqm">Square Metres (sq. m.)</option>
                      <option value="sqft">Square Feet (sq. ft.)</option>
                    </select>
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
                    <select
                      id="p-thk"
                      value={pThk}
                      onChange={(e) => setPThk(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm bg-white"
                    >
                      <option value="12">12 mm (Internal Wall)</option>
                      <option value="15">15 mm (Rough / External)</option>
                      <option value="20">20 mm (Double Coat External)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="p-ratio" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Mortar Ratio (Cement : Sand)
                    </label>
                    <select
                      id="p-ratio"
                      value={pRatio}
                      onChange={(e) => setPRatio(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm bg-white"
                    >
                      <option value="1:3">1 : 3</option>
                      <option value="1:4">1 : 4</option>
                      <option value="1:5">1 : 5</option>
                      <option value="1:6">1 : 6</option>
                    </select>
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
                      <p className="text-lg font-bold text-[#B02E0C]">{result.cementBags} bags</p>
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
                      <p className="text-lg font-bold text-[#B02E0C]">{result.cementBags} bags</p>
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
