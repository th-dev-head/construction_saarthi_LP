"use client";
import React, { useState } from "react";
import Link from "next/link";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import SEOHead from "../components/common/SEOHead";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Button from "../components/common/Button";
import { RESOURCE_CATEGORIES, ARTICLES } from "../utils/resourcesData";

const ResourcesHub = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredArticles = ARTICLES.filter((article) => {
    const matchesCat =
      selectedCategory === "all" || article.categorySlug === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.categoryName.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <SEOHead
        title="Construction Resources & Guides | ConstructionSaarthi"
        description="Practical construction guides on material estimation, concrete mix ratios, steel weight, brickwork, budgeting, and site management."
        canonicalPath="/resources"
      />
      <Header />

      <main className="flex-grow py-10 px-4 lg:px-14 2xl:px-[260px]">
        <div className="max-w-6xl mx-auto space-y-10">
          <div>
            <Breadcrumbs items={[{ label: "Construction Resources" }]} />
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-4 py-1 bg-[#E9E2D8] rounded-full text-xs font-medium text-[#2D2D2D]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B02E0C]" />
                Knowledge Library
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#060C12]">
                Construction Resources
              </h1>
              <p className="text-sm md:text-base text-[#5F5F5F] max-w-3xl leading-relaxed">
                Practical, step-by-step guides written for contractors,
                builders, civil engineers, and site supervisors. Learn material
                estimation methods, concrete mix calculations, cost factors, and
                site reporting practices.
              </p>
            </div>
          </div>

          {/* Category Cards */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#060C12]">
              Browse by Category
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {RESOURCE_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/resources/${cat.slug}`}
                  className="bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-4 hover:border-[#B02E0C] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-bold text-sm text-[#060C12] mb-1.5">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#5F5F5F] leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#B02E0C] mt-3 inline-block">
                    Explore guides →
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Search & Filter */}
          <section className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-2xl border border-[#E9E2D8] p-4">
              <input
                type="search"
                aria-label="Search construction guides"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides (e.g., cement, M20, steel, plaster, BOQ)..."
                className="w-full md:max-w-md rounded-xl border border-[#D8D0C5] px-4 py-2 text-sm text-[#060C12] focus:outline-none focus:border-[#B02E0C]"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                    selectedCategory === "all"
                      ? "bg-[#B02E0C] text-white"
                      : "bg-[#F9F6F3] text-[#5F5F5F] hover:text-black"
                  }`}
                >
                  All ({ARTICLES.length})
                </button>
                {RESOURCE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                      selectedCategory === cat.slug
                        ? "bg-[#B02E0C] text-white"
                        : "bg-[#F9F6F3] text-[#5F5F5F] hover:text-black"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="bg-white rounded-2xl border border-[#E9E2D8] p-6 flex flex-col justify-between shadow-sm hover:border-[#C4431B]/50 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <Link
                        href={`/resources/${article.categorySlug}`}
                        className="px-2.5 py-1 rounded-full bg-[#F9F6F3] text-[#B02E0C] font-medium"
                      >
                        {article.categoryName}
                      </Link>
                      <span className="text-[#5F5F5F]">{article.readTime}</span>
                    </div>
                    <h2 className="text-lg font-bold text-[#060C12] leading-snug">
                      <Link
                        href={`/resources/${article.slug}`}
                        className="hover:text-[#B02E0C] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#5F5F5F] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#E9E2D8] flex items-center justify-between text-xs text-[#5F5F5F]">
                    <span>Updated {article.updatedAt}</span>
                    <Link
                      href={`/resources/${article.slug}`}
                      className="font-semibold text-[#B02E0C] hover:underline"
                    >
                      Read article →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Free Tools Banner */}
          <section className="bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[#060C12]">
                Need Instant Quantity Estimates?
              </h2>
              <p className="text-sm text-[#5F5F5F]">
                Try our free concrete, steel weight, brick, plaster, and cost
                calculators.
              </p>
            </div>
            <Link href="/tools">
              <Button variant="primary">Explore Free Tools</Button>
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ResourcesHub;
