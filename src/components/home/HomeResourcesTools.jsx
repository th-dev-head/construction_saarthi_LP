import React from "react";
import Link from "next/link";
import Button from "../common/Button";
import { ARTICLES, RESOURCE_CATEGORIES } from "../../utils/resourcesData";
import { TOOLS_CATALOG } from "../../utils/calculators";

/**
 * Homepage sections connecting the SaaS landing page to Construction Resources & Free Tools
 * while keeping the exact warm ConstructionSaarthi theme.
 */
const HomeResourcesTools = () => {
  const featuredArticles = [...ARTICLES].reverse().slice(0, 6);

  return (
    <>
      {/* Free Construction Calculators Section */}
      <section className="py-12 px-4 lg:px-14 2xl:px-[260px] bg-white">
        <div className="max-w-full mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-4 py-1 bg-[#E9E2D8] rounded-full text-xs font-medium text-[#2D2D2D]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B02E0C]" />
                Free Public Tools
              </div>
              <h2 className="font-semibold text-2xl md:text-3xl text-[#060C12]">
                Free Construction{" "}
                <span className="text-[#B02E0C]">Calculators</span>
              </h2>
              <p className="text-sm text-[#5F5F5F] max-w-2xl">
                Estimate concrete, steel weight, bricks, plaster mortar, and
                indicative project costs directly in your browser.
              </p>
            </div>
            <Link href="/tools">
              <Button variant="secondary" className="text-sm">
                View All Calculators
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {TOOLS_CATALOG.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-5 flex flex-col justify-between hover:border-[#B02E0C] transition-colors"
              >
                <div className="space-y-2">
                  <h3 className="font-bold text-base text-[#060C12]">
                    {tool.title}
                  </h3>
                  <p className="text-xs text-[#5F5F5F] leading-relaxed">
                    {tool.summary}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#B02E0C] mt-4 inline-block">
                  Calculate now →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Resources Section */}
      <section className="py-12 px-4 lg:px-14 2xl:px-[260px] bg-[#F9F6F3] border-y border-[#E9E2D8]">
        <div className="max-w-full mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-4 py-1 bg-[#E9E2D8] rounded-full text-xs font-medium text-[#2D2D2D]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B02E0C]" />
                Construction Knowledge Library
              </div>
              <h2 className="font-semibold text-2xl md:text-3xl text-[#060C12]">
                Learn Construction. Calculate Better.{" "}
                <span className="text-[#B02E0C]">Build Smarter.</span>
              </h2>
              <p className="text-sm text-[#5F5F5F] max-w-2xl">
                Explore practical guides on material estimation, concrete grades,
                BOQs, and site management.
              </p>
            </div>
            <Link href="/resources">
              <Button variant="primary" className="text-sm">
                Explore Resources
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/resources/${article.slug}`}
                className="bg-white rounded-2xl border border-[#E9E2D8] p-5 flex flex-col justify-between hover:border-[#B02E0C] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#B02E0C]">
                      {article.categoryName}
                    </span>
                    <span className="text-[#5F5F5F]">{article.readTime}</span>
                  </div>
                  <h3 className="font-bold text-base text-[#060C12] leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-[#5F5F5F] line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs mt-4 pt-3 border-t border-[#E9E2D8]/70">
                  <span className="text-[#5F5F5F] truncate">{article.author}</span>
                  <span className="font-semibold text-[#2D2D2D] shrink-0">
                    Read guide →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-semibold text-[#5F5F5F] mr-1">
              Categories:
            </span>
            {RESOURCE_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/resources/${cat.slug}`}
                className="px-3 py-1 rounded-full bg-white border border-[#E9E2D8] text-xs font-medium text-[#2D2D2D] hover:border-[#B02E0C] hover:text-[#B02E0C] transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeResourcesTools;
