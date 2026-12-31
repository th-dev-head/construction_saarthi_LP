"use client";
import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Button from "../common/Button";
import logo from "../../assets/icon/Cslogo.svg";
import appleLogo from "../../assets/icon/Apple.webp";
import playStoreLogo from "../../assets/icon/Playstore.webp";
import { trackEvent } from "../../utils/pixel";

const Header = () => {
  const [activeItem, setActiveItem] = useState("Home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [deviceType, setDeviceType] = useState("android");

  // OS detection for mobile download link
  React.useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
      setDeviceType("ios");
    } else {
      setDeviceType("android");
    }
  }, []);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Features", path: "/features" },
    { label: "Resources", path: "/resources" },
    { label: "Free Tools", path: "/tools" },
    { label: "About Us", path: "/about-us" },
    { label: "Contact Us", path: "/contact-us" },
  ];

  // Sync active item with current route
  React.useEffect(() => {
    if (pathname === "/") {
      setActiveItem("Home");
    } else if (pathname.startsWith("/features")) {
      setActiveItem("Features");
    } else if (pathname.startsWith("/resources")) {
      setActiveItem("Resources");
    } else if (pathname.startsWith("/tools")) {
      setActiveItem("Free Tools");
    } else if (pathname.startsWith("/about-us")) {
      setActiveItem("About Us");
    } else if (pathname.startsWith("/contact-us")) {
      setActiveItem("Contact Us");
    } else {
      setActiveItem("");
    }
  }, [pathname]);

  const handleNavigation = (e, item) => {
    e.preventDefault();
    setActiveItem(item.label);
    if (item.path === "/" && isHomePage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push(item.path);
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md">
      <div className="max-w-full mx-auto px-4 lg:px-14 2xl:px-[260px] py-3 lg:py-4">
        <div className="relative flex items-center justify-between bg-[#F3EFEC] rounded-full px-3 py-2 lg:bg-transparent lg:rounded-none lg:p-0">
          {/* Mobile/Tablet Menu Toggle (Left) */}
          <button
            className="lg:hidden p-1 text-[#2D2D2D] order-first"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>



          {/* Logo & Brand */}
          <div
            className="flex items-center gap-2 cursor-pointer lg:order-none"
            onClick={(e) => handleNavigation(e, navItems[0])}
          >
            <img
              src={logo}
              alt="Construction Saarthi Logo"
              width={32}
              height={32}
              className="h-6 w-auto lg:h-8"
            />
            <span className="hidden min-[330px]:inline-block font-bold text-[#060C12] text-xs sm:text-sm lg:text-md whitespace-nowrap">
              ConstructionSaarthi
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = activeItem === item.label;

              return (
                <a
                  key={item.label}
                  href={item.path}
                  onClick={(e) => handleNavigation(e, item)}
                  className={`
                    flex items-center gap-2 px-3 xl:px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap
                    transition-all duration-200
                    ${isActive ? "bg-[#F9F6F3] text-black" : "text-[#5F5F5F] hover:text-black"}
                  `}
                >
                  <span
                    className={`
                      w-1.5 h-1.5 rounded-full bg-[#C4431B]
                      transition-opacity duration-200
                      ${isActive ? "opacity-100" : "opacity-0"}
                    `}
                  />
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="flex items-center gap-2">
            {/* Download App Button (Mobile Only) */}
            <a
              href={
                deviceType === "ios"
                  ? "https://apps.apple.com/app/construction-saarthi/id6760541467"
                  : "https://play.google.com/store/apps/details?id=com.constructionsaarthi.com&hl=en_IN"
              }
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("Lead")}
              className="lg:hidden flex items-center gap-2 bg-black text-white px-4 py-1.5 rounded-full transition-all active:scale-[0.98] w-fit"
            >
              <img
                src={deviceType === "ios" ? appleLogo : playStoreLogo}
                alt={deviceType === "ios" ? "App Store" : "Play Store"}
                width={20}
                height={20}
                className="w-5 h-5 object-contain"
              />
              <div className="flex flex-col items-start leading-[1.0]">
                <span className="text-[8px] font-normal opacity-60">
                  Download on the
                </span>
                <span className="text-[14px] font-semibold">
                  {deviceType === "ios" ? "App Store" : "Play Store"}
                </span>
              </div>
            </a>

            {/* Login Button (Desktop Only) */}
            <a
              href="https://platform.constructionsaarthi.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("InitiateCheckout")}
              className="hidden lg:block"
            >
              <Button
                variant="outline"
                className="text-xs lg:text-sm lg:px-6 lg:py-2"
              >
                Login
              </Button>
            </a>

            {/* Register Button (Desktop Only) */}
            <a
              href="https://platform.constructionsaarthi.com/register"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("Lead")}
              className="hidden lg:block"
            >
              <Button
                variant="primary"
                className="text-xs lg:text-sm lg:px-6 lg:py-2"
              >
                Register
              </Button>
            </a>
          </div>

          {/* Mobile/Tablet Dropdown Menu */}
          {isMenuOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden lg:hidden z-50">
              <div className="flex flex-col p-2">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.path}
                    onClick={(e) => handleNavigation(e, item)}
                    className={`
                      px-4 py-3 rounded-xl text-sm font-medium transition-colors
                      ${
                        activeItem === item.label
                          ? "bg-[#F9F6F3] text-black"
                          : "text-[#5F5F5F] hover:bg-gray-50"
                      }
                    `}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
