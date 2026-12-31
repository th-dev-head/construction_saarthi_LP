import React from "react";
import Link from "next/link";
import logo from "../../assets/icon/Cslogo.svg";
import CallIcon from "../../assets/icon/Call.svg";
import EmailIcon from "../../assets/icon/Email.svg";

const Footer = () => {
  return (
    <footer className="w-full bg-[#E9E2D8] px-4 lg:px-14 2xl:px-[260px] pt-8 md:pt-12 pb-6">
      <div className="max-w-full mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 border-b border-[#D8D0C5] pb-8">
          {/* Logo & Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Construction Saarthi" width={28} height={28} className="h-7 w-auto" />
              <span className="font-bold text-lg 2xl:text-2xl text-[#2D2D2D]">
                ConstructionSaarthi
              </span>
            </div>

            <p className="text-sm text-[#5F5F5F] max-w-xs">
              Manage Every Construction Site Smarter
            </p>

            <p className="text-sm font-medium">
              Product By{" "}
              <a
                href="http://www.techifyhouse.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B02E0C] font-bold hover:underline"
              >
                TechifyHouse
              </a>
            </p>

            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-3">
                <img src={CallIcon} alt="Call" className="w-4 h-4" />
                <a
                  href="tel:+919737321120"
                  className="text-sm font-medium text-[#2D2D2D] hover:text-[#B02E0C]"
                >
                  +91 9737321120
                </a>
              </div>

              <div className="flex items-center gap-3">
                <img src={EmailIcon} alt="Email" className="w-4 h-4" />
                <a
                  href="mailto:contact@constructionsaarthi.com"
                  className="text-sm font-medium text-[#2D2D2D] hover:text-[#B02E0C]"
                >
                  contact@constructionsaarthi.com
                </a>
              </div>
            </div>
          </div>

          {/* Company */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#060C12] uppercase tracking-wider">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-[#5F5F5F]">
              <li>
                <Link href="/features" className="hover:text-[#B02E0C] transition">
                  Platform Features
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-[#B02E0C] transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-[#B02E0C] transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="https://platform.constructionsaarthi.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B02E0C] transition"
                >
                  Web Platform
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#060C12] uppercase tracking-wider">
              Resources
            </h3>
            <ul className="space-y-2 text-sm text-[#5F5F5F]">
              <li>
                <Link href="/resources" className="hover:text-[#B02E0C] transition">
                  All Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/resources/construction-basics"
                  className="hover:text-[#B02E0C] transition"
                >
                  Construction Basics
                </Link>
              </li>
              <li>
                <Link
                  href="/resources/material-estimation"
                  className="hover:text-[#B02E0C] transition"
                >
                  Material Estimation
                </Link>
              </li>
              <li>
                <Link
                  href="/resources/construction-cost"
                  className="hover:text-[#B02E0C] transition"
                >
                  Construction Cost
                </Link>
              </li>
              <li>
                <Link
                  href="/resources/civil-engineering"
                  className="hover:text-[#B02E0C] transition"
                >
                  Civil Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/resources/site-management"
                  className="hover:text-[#B02E0C] transition"
                >
                  Site Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Free Tools */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#060C12] uppercase tracking-wider">
              Free Tools
            </h3>
            <ul className="space-y-2 text-sm text-[#5F5F5F]">
              <li>
                <Link href="/tools" className="hover:text-[#B02E0C] transition">
                  All Calculators
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/concrete-calculator"
                  className="hover:text-[#B02E0C] transition"
                >
                  Concrete Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/steel-weight-calculator"
                  className="hover:text-[#B02E0C] transition"
                >
                  Steel Weight Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/brick-calculator"
                  className="hover:text-[#B02E0C] transition"
                >
                  Brick Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/construction-cost-calculator"
                  className="hover:text-[#B02E0C] transition"
                >
                  Cost Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/plaster-calculator"
                  className="hover:text-[#B02E0C] transition"
                >
                  Plaster Calculator
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 pt-5 text-center md:text-left">
          <p className="text-xs font-medium text-[#2D2D2D]">
            © {new Date().getFullYear()} ConstructionSaarthi. All rights reserved by{" "}
            <a
              href="http://www.techifyhouse.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B02E0C] font-medium hover:underline"
            >
              TechifyHouse.
            </a>
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-xs text-[#2D2D2D]">
            <Link href="/privacy-policy" className="hover:text-[#B02E0C] transition">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[#B02E0C] transition"
            >
              Terms & Conditions
            </Link>
            <Link href="/disclaimer" className="hover:text-[#B02E0C] transition">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
