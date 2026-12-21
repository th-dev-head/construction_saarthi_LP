"use client";
import React from "react";
import Link from "next/link";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import SEOHead from "../components/common/SEOHead";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Button from "../components/common/Button";

const AboutUs = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <SEOHead
        title="About Us | ConstructionSaarthi"
        description="Learn about ConstructionSaarthi, our construction management software by TechifyHouse, and our free public construction resources and calculators."
        canonicalPath="/about-us"
      />
      <Header />

      <main className="flex-grow py-10 px-4 lg:px-14 2xl:px-[260px]">
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs items={[{ label: "About Us" }]} />

          <div className="bg-white rounded-2xl border border-[#E9E2D8] p-6 sm:p-8 md:p-12 shadow-sm space-y-8">
            <div className="space-y-3 border-b border-[#E9E2D8] pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E9E2D8] rounded-full text-xs font-medium text-[#2D2D2D]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B02E0C]" />
                About ConstructionSaarthi
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#060C12]">
                Built for Real Construction Site Workflows
              </h1>
              <p className="text-sm md:text-base text-[#5F5F5F] leading-relaxed">
                ConstructionSaarthi is a construction-management platform and
                public knowledge resource developed by{" "}
                <strong className="text-[#2D2D2D]">TechifyHouse</strong> to help
                contractors, builders, civil engineers, and site supervisors
                organize daily site work and estimate material quantities.
              </p>
            </div>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#060C12]">
                The Problem We Aim to Solve
              </h2>
              <p className="text-[#5F5F5F] leading-relaxed">
                On many active construction sites, project updates, material
                logs, labour attendance, expenses, and quantity calculations are
                scattered across paper registers, messaging apps, and
                disconnected spreadsheets. ConstructionSaarthi brings site
                tracking into a single structured workspace while offering free
                educational guides and estimation calculators that anyone can use
                without signing up.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#060C12]">
                What We Offer
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#F9F6F3] rounded-xl p-5 border border-[#E9E2D8]">
                  <h3 className="font-semibold text-[#060C12] mb-2">
                    ConstructionSaarthi App & Platform
                  </h3>
                  <p className="text-sm text-[#5F5F5F] leading-relaxed">
                    Tools for project tracking, daily progress reports, site
                    photos, labour attendance, finance entries, and vendor
                    records for construction teams.
                  </p>
                </div>
                <div className="bg-[#F9F6F3] rounded-xl p-5 border border-[#E9E2D8]">
                  <h3 className="font-semibold text-[#060C12] mb-2">
                    Public Resources & Calculators
                  </h3>
                  <p className="text-sm text-[#5F5F5F] leading-relaxed">
                    Free, deterministic calculators for concrete, steel weight,
                    bricks, plaster, and cost estimation, paired with practical
                    step-by-step construction guides.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#060C12]">
                Our Editorial & Calculation Standards
              </h2>
              <p className="text-[#5F5F5F] leading-relaxed">
                Every guide and calculator methodology published in our{" "}
                <Link
                  href="/resources"
                  className="text-[#B02E0C] font-medium hover:underline"
                >
                  Construction Resources
                </Link>{" "}
                section explains its exact formulas, unit conversions, and
                standard Indian civil engineering assumptions (aligned with IS
                456:2000, IS 1200, and IS 1786 practices). All calculations are
                intended for planning and indicative estimation purposes and
                should be verified against approved structural drawings and local
                site conditions.
              </p>
            </section>

            <section className="space-y-3 bg-[#F9F6F3] rounded-xl p-6 border border-[#E9E2D8]">
              <h2 className="text-xl font-bold text-[#060C12]">
                Company & Contact Information
              </h2>
              <ul className="space-y-2 text-sm text-[#2D2D2D]">
                <li>
                  <strong>Operator:</strong> TechifyHouse
                </li>
                <li>
                  <strong>Address:</strong> 241, Royal Square, VIP Circle,
                  Uttran, Surat, Gujarat 394105, India
                </li>
                <li>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:contact@constructionsaarthi.com"
                    className="text-[#B02E0C] hover:underline"
                  >
                    contact@constructionsaarthi.com
                  </a>
                </li>
                <li>
                  <strong>Phone:</strong>{" "}
                  <a
                    href="tel:+919737321120"
                    className="text-[#B02E0C] hover:underline"
                  >
                    +91 9737321120
                  </a>
                </li>
              </ul>
              <div className="pt-3 flex flex-wrap gap-3">
                <Link href="/contact-us">
                  <Button variant="primary">Contact Us</Button>
                </Link>
                <Link href="/tools">
                  <Button variant="secondary">Explore Free Tools</Button>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutUs;
