"use client";
import React from "react";
import Link from "next/link";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import SEOHead from "../components/common/SEOHead";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Button from "../components/common/Button";
import NotFound from "./NotFound";
import { RESOURCE_CATEGORIES, ARTICLES } from "../utils/resourcesData";

const CategoryView = ({ category }) => {
  const categoryArticles = ARTICLES.filter(
    (a) => a.categorySlug === category.slug
  );

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <SEOHead
        title={`${category.name} Guides | ConstructionSaarthi`}
        description={category.description}
        canonicalPath={`/resources/${category.slug}`}
      />
      <Header />

      <main className="flex-grow py-10 px-4 lg:px-14 2xl:px-[260px]">
        <div className="max-w-6xl mx-auto space-y-8">
          <Breadcrumbs
            items={[
              { label: "Construction Resources", to: "/resources" },
              { label: category.name },
            ]}
          />

          <div className="space-y-3">
            <h1 className="text-3xl md:text-4xl font-bold text-[#060C12]">
              {category.name}
            </h1>
            <p className="text-sm md:text-base text-[#5F5F5F] max-w-3xl leading-relaxed">
              {category.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryArticles.map((article) => (
              <article
                key={article.slug}
                className="bg-white rounded-2xl border border-[#E9E2D8] p-6 flex flex-col justify-between shadow-sm"
              >
                <div className="space-y-3">
                  <span className="text-xs text-[#5F5F5F]">
                    {article.readTime} • Updated {article.updatedAt}
                  </span>
                  <h2 className="text-lg font-bold text-[#060C12]">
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
                <div className="pt-4 mt-4 border-t border-[#E9E2D8]">
                  <Link
                    href={`/resources/${article.slug}`}
                    className="text-xs font-semibold text-[#B02E0C] hover:underline"
                  >
                    Read article →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[#5F5F5F]">
              Looking for quick calculations? Try our free construction
              calculators.
            </p>
            <Link href="/tools">
              <Button variant="secondary">Open Calculators</Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

const ArticleView = ({ article }) => {
  const relatedArticles = ARTICLES.filter(
    (a) =>
      a.slug !== article.slug &&
      (a.categorySlug === article.categorySlug || true)
  ).slice(0, 3);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "ConstructionSaarthi",
      url: "https://www.constructionsaarthi.com/",
    },
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <SEOHead
        title={`${article.title} | ConstructionSaarthi`}
        description={article.excerpt}
        canonicalPath={`/resources/${article.slug}`}
        structuredData={structuredData}
      />
      <Header />

      <main className="flex-grow py-10 px-4 lg:px-14 2xl:px-[260px]">
        <div className="max-w-4xl mx-auto space-y-8">
          <Breadcrumbs
            items={[
              { label: "Construction Resources", to: "/resources" },
              {
                label: article.categoryName,
                to: `/resources/${article.categorySlug}`,
              },
              { label: article.title },
            ]}
          />

          <article className="bg-white rounded-2xl border border-[#E9E2D8] p-6 sm:p-8 md:p-12 shadow-sm space-y-8">
            <header className="space-y-4 border-b border-[#E9E2D8] pb-6">
              <Link
                href={`/resources/${article.categorySlug}`}
                className="inline-block px-3 py-1 rounded-full bg-[#F9F6F3] text-xs font-semibold text-[#B02E0C]"
              >
                {article.categoryName}
              </Link>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#060C12] leading-tight">
                {article.title}
              </h1>
              <p className="text-sm md:text-base text-[#5F5F5F] leading-relaxed">
                {article.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#5F5F5F]">
                <span>By {article.author}</span>
                <span>•</span>
                <span>Published: {article.publishedAt}</span>
                <span>•</span>
                <span>Updated: {article.updatedAt}</span>
                <span>•</span>
                <span>{article.readTime}</span>
              </div>
            </header>

            {/* Table of Contents */}
            <nav
              aria-label="Table of contents"
              className="bg-[#F9F6F3] rounded-xl border border-[#E9E2D8] p-4 space-y-2"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#060C12]">
                In This Guide
              </p>
              <ul className="space-y-1 text-sm text-[#5F5F5F]">
                {article.sections.map((sec, idx) => (
                  <li key={sec.heading}>
                    <a
                      href={`#section-${idx}`}
                      className="hover:text-[#B02E0C] transition-colors"
                    >
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Article Sections */}
            <div className="space-y-8">
              {article.sections.map((sec, idx) => (
                <section key={sec.heading} id={`section-${idx}`} className="space-y-3">
                  <h2 className="text-xl md:text-2xl font-bold text-[#060C12]">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm md:text-base text-[#2D2D2D] leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                  {sec.table && (
                    <div className="overflow-x-auto rounded-xl border border-[#E9E2D8] mt-3">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#F9F6F3] text-[#060C12] font-semibold">
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h} className="px-4 py-3 border-b border-[#E9E2D8]">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E9E2D8]">
                          {sec.table.rows.map((row, rIdx) => (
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
                  )}
                </section>
              ))}
            </div>

            {/* Related Tool CTA */}
            {article.relatedToolSlug && (
              <div className="bg-[#F9F6F3] rounded-xl border border-[#E9E2D8] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B02E0C]">
                    Try Interactive Tool
                  </p>
                  <p className="text-base font-bold text-[#060C12]">
                    {article.relatedToolTitle}
                  </p>
                </div>
                <Link href={article.relatedToolSlug}>
                  <Button variant="primary">Open Tool</Button>
                </Link>
              </div>
            )}

            {/* FAQs */}
            {article.faqs?.length > 0 && (
              <section className="space-y-4 pt-4 border-t border-[#E9E2D8]">
                <h2 className="text-xl font-bold text-[#060C12]">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq) => (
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

            {/* Technical Disclaimer */}
            <p className="text-xs text-[#5F5F5F] border-t border-[#E9E2D8] pt-4 leading-relaxed">
              <strong>Disclaimer:</strong> Figures and worked examples in this
              guide are for educational and preliminary estimation purposes only.
              Verify all material quantities and structural specifications with
              approved project drawings and a qualified civil engineer. See our{" "}
              <Link href="/disclaimer" className="text-[#B02E0C] hover:underline">
                full disclaimer
              </Link>
              .
            </p>
          </article>

          {/* Related Articles */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#060C12]">
              Related Construction Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/resources/${rel.slug}`}
                  className="bg-white rounded-xl border border-[#E9E2D8] p-4 hover:border-[#B02E0C] transition-colors"
                >
                  <p className="text-xs font-medium text-[#B02E0C] mb-1">
                    {rel.categoryName}
                  </p>
                  <p className="text-sm font-bold text-[#060C12] line-clamp-2">
                    {rel.title}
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

const ResourceResolver = ({ slug }) => {
  const category = RESOURCE_CATEGORIES.find((c) => c.slug === slug);
  if (category) {
    return <CategoryView category={category} />;
  }

  const article = ARTICLES.find((a) => a.slug === slug);
  if (article) {
    return <ArticleView article={article} />;
  }

  return <NotFound />;
};

export default ResourceResolver;
