"use client";
import React from "react";
import Link from "next/link";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import SEOHead from "../components/common/SEOHead";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Button from "../components/common/Button";
import { TOOLS_CATALOG } from "../utils/calculators";

const ToolsHub = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <SEOHead
        title="Free Construction Calculators | ConstructionSaarthi"
        description="Free, deterministic construction calculators for concrete, steel weight, bricks, plaster, and building cost estimation with clear formulas and assumptions."
        canonicalPath="/tools"
      />
      <Header />

      <main className="flex-grow py-10 px-4 lg:px-14 2xl:px-[260px]">
        <div className="max-w-6xl mx-auto">
          <Breadcrumbs items={[{ label: "Free Tools" }]} />

          <div className="space-y-4 mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1 bg-[#E9E2D8] rounded-full text-xs font-medium text-[#2D2D2D]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B02E0C]" />
              Public Estimation Tools
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#060C12]">
              Free Construction Calculators
            </h1>
            <p className="text-sm md:text-base text-[#5F5F5F] max-w-3xl leading-relaxed">
              Use our free, browser-based calculators to estimate concrete, steel
              weight, brick counts, plaster mortar, and indicative construction
              costs. No registration is required. All outputs are estimates based
              on your inputs and disclosed engineering assumptions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {TOOLS_CATALOG.map((tool) => (
              <div
                key={tool.slug}
                className="bg-white rounded-2xl border border-[#E9E2D8] p-6 flex flex-col justify-between shadow-sm hover:border-[#C4431B]/50 transition-colors"
              >
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-[#060C12]">
                    {tool.title}
                  </h2>
                  <p className="text-sm text-[#5F5F5F] leading-relaxed">
                    {tool.summary}
                  </p>
                  <div className="bg-[#F9F6F3] rounded-xl p-3 border border-[#E9E2D8]/80">
                    <p className="text-xs font-semibold text-[#2D2D2D] mb-1">
                      Inputs used:
                    </p>
                    <p className="text-xs text-[#5F5F5F]">{tool.inputs}</p>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-[#E9E2D8] flex flex-col gap-2">
                  <Link href={`/tools/${tool.slug}`}>
                    <Button variant="primary" className="w-full text-sm">
                      Open Calculator
                    </Button>
                  </Link>
                  <Link
                    href={tool.guideSlug}
                    className="text-xs text-center text-[#B02E0C] hover:underline py-1"
                  >
                    Read guide: {tool.guideTitle}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-6 text-sm text-[#5F5F5F] leading-relaxed">
            <strong className="text-[#060C12]">Important Note:</strong>{" "}
            Calculator results are indicative planning estimates and depend on
            your entered dimensions, mix ratios, and site conditions. They do
            not replace approved structural drawings or professional civil
            engineering advice. Read our{" "}
            <Link href="/disclaimer" className="text-[#B02E0C] hover:underline">
              full disclaimer
            </Link>
            .
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ToolsHub;
