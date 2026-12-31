"use client";
import React from "react";
import Link from "next/link";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Button from "../components/common/Button";
import { FEATURES_LIST } from "../utils/featuresData";

import cpIcon from "../assets/icon/Cp.svg";
import tdIcon from "../assets/icon/Td.svg";
import ccIcon from "../assets/icon/Cc.svg";
import ggIcon from "../assets/icon/Gg.svg";
import ttIcon from "../assets/icon/Tt.svg";
import msIcon from "../assets/icon/Ms.svg";
import mfIcon from "../assets/icon/Mf.svg";
import ddIcon from "../assets/icon/Dd.svg";

const FEATURE_ICONS = {
  "project-management": cpIcon,
  "daily-progress-reports": tdIcon,
  "ai-construction-calculator": ccIcon,
  "ai-document-generator": ggIcon,
  "labour-attendance-payroll": ttIcon,
  "site-inventory-management": msIcon,
  "finance-expense-management": mfIcon,
  "contractor-profile-business-card": ddIcon,
};

const FeaturesHub = () => {
  const categories = [...new Set(FEATURES_LIST.map((f) => f.category))];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow py-10 px-4 lg:px-14 2xl:px-[260px]">
        <div className="max-w-6xl mx-auto space-y-10">
          <div>
            <Breadcrumbs items={[{ label: "Features" }]} />
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-4 py-1 bg-[#E9E2D8] rounded-full text-xs font-medium text-[#2D2D2D]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B02E0C]" />
                Platform Capabilities
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#060C12]">
                ConstructionSaarthi Platform Features
              </h1>
              <p className="text-sm md:text-base text-[#5F5F5F] max-w-3xl leading-relaxed">
                Explore the modules built inside ConstructionSaarthi for Indian
                contractors, builders, and site engineers—from Daily Progress
                Reports and labour attendance to site inventory, finance
                tracking, and AI-assisted calculations.
              </p>
            </div>
          </div>

          {categories.map((cat) => (
            <section key={cat} className="space-y-4">
              <h2 className="text-xl font-bold text-[#060C12]">{cat}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {FEATURES_LIST.filter((f) => f.category === cat).map((feat) => {
                  const iconSrc = FEATURE_ICONS[feat.slug] || ddIcon;
                  return (
                    <div
                      key={feat.slug}
                      className="bg-white rounded-2xl border border-[#E9E2D8] p-6 flex flex-col justify-between shadow-sm hover:border-[#C4431B]/50 transition-colors"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#F9F6F3] border border-[#E9E2D8] flex items-center justify-center shrink-0">
                            <img
                              src={iconSrc}
                              alt={feat.title}
                              width={22}
                              height={22}
                              className="w-5 h-5 object-contain"
                            />
                          </div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B02E0C]">
                            {feat.heroTagline}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-[#060C12]">
                          {feat.title}
                        </h3>
                        <p className="text-sm text-[#5F5F5F] leading-relaxed">
                          {feat.shortDesc}
                        </p>
                      </div>
                      <div className="pt-5 mt-5 border-t border-[#E9E2D8] flex items-center justify-between">
                        <Link
                          href={`/features/${feat.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B02E0C] hover:underline"
                        >
                          <span>Explore module</span>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                          </svg>
                        </Link>
                        <Link
                          href={feat.relatedToolSlug}
                          className="text-xs text-[#5F5F5F] hover:text-[#060C12]"
                        >
                          Try {feat.relatedToolTitle}
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          <section className="bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[#060C12]">
                Try Our Free Public Construction Calculators
              </h2>
              <p className="text-sm text-[#5F5F5F]">
                Use concrete, steel weight, brick, plaster, and cost calculators
                directly in your browser with no signup required.
              </p>
            </div>
            <Link href="/tools">
              <Button variant="primary">Open Free Tools</Button>
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FeaturesHub;
