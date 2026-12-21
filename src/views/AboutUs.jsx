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
                About ConstructionSaarthi
              </h1>
              <p className="text-sm md:text-base text-[#5F5F5F] leading-relaxed">
                <strong className="text-[#2D2D2D]">ConstructionSaarthi</strong>{" "}
                is an Indian civil engineering knowledge base, estimation
                toolkit, and digital site-management platform developed by{" "}
                <strong className="text-[#2D2D2D]">TechifyHouse</strong> for
                civil contractors, site engineers, quantity surveyors, builders,
                and homeowners.
              </p>
              <p className="text-sm md:text-base text-[#5F5F5F] leading-relaxed">
                Across residential and commercial construction sites in India,
                projects frequently suffer from three preventable problems:
                inaccurate material estimation, inconsistent site supervision,
                and unexpected budget overruns caused by thumb-rule guesswork.
                We started ConstructionSaarthi to replace rough guesses with
                transparent, IS-code aligned calculations and practical field
                guides.
              </p>
            </div>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#060C12]">
                What We Build & Publish
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#F9F6F3] rounded-xl p-5 border border-[#E9E2D8]">
                  <h3 className="font-semibold text-[#060C12] mb-2">
                    1. Free Engineering & Material Calculators
                  </h3>
                  <p className="text-sm text-[#5F5F5F] leading-relaxed">
                    Our{" "}
                    <Link href="/tools" className="text-[#B02E0C] hover:underline">
                      free calculators
                    </Link>{" "}
                    provide instant, zero-signup estimates for Concrete Volume
                    (M10–M25), TMT Steel Weight (D²/162), Brickwork & Mortar,
                    Wall Plastering, and Residential Costing—accounting for 1.54
                    concrete dry volume, 1.33 mortar dry volume, and 3%–5% site
                    wastage.
                  </p>
                </div>
                <div className="bg-[#F9F6F3] rounded-xl p-5 border border-[#E9E2D8]">
                  <h3 className="font-semibold text-[#060C12] mb-2">
                    2. Practical Civil Engineering Guides
                  </h3>
                  <p className="text-sm text-[#5F5F5F] leading-relaxed">
                    Our{" "}
                    <Link href="/resources" className="text-[#B02E0C] hover:underline">
                      resources library
                    </Link>{" "}
                    covers Construction Basics, Material Estimation,
                    Construction Cost, Civil Engineering, and Site Management—referencing
                    BIS standards including IS 456:2000, IS 269, IS 1489, IS
                    1786, and IS 1200.
                  </p>
                </div>
                <div className="bg-[#F9F6F3] rounded-xl p-5 border border-[#E9E2D8]">
                  <h3 className="font-semibold text-[#060C12] mb-2">
                    3. Digital Site Management Platform
                  </h3>
                  <p className="text-sm text-[#5F5F5F] leading-relaxed">
                    ConstructionSaarthi helps Indian contractors track daily
                    progress reports (DPR), labour attendance, material
                    inward/outward registers, site photos, and multi-site
                    finances from one structured workspace.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#060C12]">
                Our Editorial & Calculation Standards
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-[#5F5F5F] leading-relaxed">
                <li>
                  <strong className="text-[#2D2D2D]">Formula Transparency:</strong>{" "}
                  Every tool explains the exact mathematical formula and
                  assumptions behind the output so site engineers can verify
                  numbers manually.
                </li>
                <li>
                  <strong className="text-[#2D2D2D]">Real Market Context:</strong>{" "}
                  Cost guides reflect realistic material rates (cement, steel,
                  river/M-sand, bricks/AAC blocks) and labour structures across
                  Gujarat and India.
                </li>
                <li>
                  <strong className="text-[#2D2D2D]">IS-Code Alignment:</strong>{" "}
                  Articles and calculations align with standard Indian civil
                  engineering practices (IS 456:2000, IS 1200, and IS 1786) and
                  include clear caveats that outputs are for preliminary
                  estimation rather than structural design approval.
                </li>
              </ul>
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
