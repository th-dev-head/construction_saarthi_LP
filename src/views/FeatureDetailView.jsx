"use client";
import React from "react";
import Link from "next/link";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Button from "../components/common/Button";
import NotFound from "./NotFound";
import { FEATURES_LIST } from "../utils/featuresData";

const FeatureDetailView = ({ slug }) => {
  const feature = FEATURES_LIST.find((f) => f.slug === slug);
  if (!feature) {
    return <NotFound />;
  }

  const otherFeatures = FEATURES_LIST.filter((f) => f.slug !== slug).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow py-10 px-4 lg:px-14 2xl:px-[260px]">
        <div className="max-w-5xl mx-auto space-y-8">
          <Breadcrumbs
            items={[
              { label: "Features", to: "/features" },
              { label: feature.title },
            ]}
          />

          <div className="bg-white rounded-2xl border border-[#E9E2D8] p-6 sm:p-8 md:p-10 shadow-sm space-y-6">
            <div className="space-y-3 border-b border-[#E9E2D8] pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E9E2D8] rounded-full text-xs font-medium text-[#2D2D2D]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B02E0C]" />
                {feature.category} • {feature.heroTagline}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#060C12]">
                {feature.title}
              </h1>
              <p className="text-sm md:text-base text-[#5F5F5F] leading-relaxed">
                {feature.overview}
              </p>
            </div>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#060C12]">
                Key Capabilities
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {feature.highlights.map((item) => (
                  <li
                    key={item}
                    className="bg-[#F9F6F3] rounded-xl p-4 border border-[#E9E2D8] text-sm text-[#2D2D2D] flex items-start gap-2.5"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#B02E0C] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#060C12]">
                How It Works on Site
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {feature.workflowSteps.map((s, idx) => (
                  <div
                    key={s.step}
                    className="bg-white rounded-xl border border-[#E9E2D8] p-5 space-y-2"
                  >
                    <span className="text-xs font-bold text-[#B02E0C]">
                      STEP {idx + 1}
                    </span>
                    <h3 className="font-bold text-base text-[#060C12]">
                      {s.step}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5F5F5F] leading-relaxed">
                      {s.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <div className="bg-[#F9F6F3] rounded-xl border border-[#E9E2D8] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B02E0C]">
                  Related Free Tool & Guide
                </p>
                <p className="text-sm font-medium text-[#2D2D2D]">
                  <Link
                    href={feature.relatedGuideSlug}
                    className="text-[#B02E0C] hover:underline"
                  >
                    {feature.relatedGuideTitle}
                  </Link>
                </p>
              </div>
              <Link href={feature.relatedToolSlug}>
                <Button variant="primary">Open {feature.relatedToolTitle}</Button>
              </Link>
            </div>

            {feature.faqs?.length > 0 && (
              <section className="space-y-3 pt-4 border-t border-[#E9E2D8]">
                <h2 className="text-xl font-bold text-[#060C12]">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {feature.faqs.map((faq) => (
                    <div key={faq.q} className="bg-[#F9F6F3] rounded-xl p-4">
                      <h3 className="font-semibold text-sm text-[#060C12] mb-1">
                        {faq.q}
                      </h3>
                      <p className="text-sm text-[#5F5F5F] leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#060C12]">
              More Platform Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherFeatures.map((item) => (
                <Link
                  key={item.slug}
                  href={`/features/${item.slug}`}
                  className="bg-white rounded-xl border border-[#E9E2D8] p-4 hover:border-[#B02E0C] transition-colors"
                >
                  <p className="text-[11px] font-semibold text-[#B02E0C] mb-1">
                    {item.category}
                  </p>
                  <p className="font-bold text-sm text-[#060C12] mb-1">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#5F5F5F] line-clamp-2">
                    {item.shortDesc}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FeatureDetailView;
