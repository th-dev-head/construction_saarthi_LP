"use client";
import React, { useState, useRef, useEffect } from "react";

/**
 * Custom accessible dropdown matching the warm ConstructionSaarthi theme.
 */
const CustomSelect = ({
  id,
  value,
  onChange,
  options = [],
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption =
    options.find((opt) => String(opt.value) === String(value)) || options[0];

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSelect = (optValue) => {
    onChange({ target: { value: String(optValue) } });
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm text-left bg-white transition-colors cursor-pointer ${
          isOpen
            ? "border-[#B02E0C] ring-2 ring-[#B02E0C]/10"
            : "border-[#D8D0C5] hover:border-[#B02E0C]/60"
        }`}
      >
        <span className="truncate text-[#060C12] font-medium">
          {selectedOption?.label}
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`shrink-0 text-[#5F5F5F] transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#B02E0C]" : ""
          }`}
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="absolute z-40 mt-1.5 w-full max-h-60 overflow-auto rounded-xl border border-[#E9E2D8] bg-white p-1.5 shadow-lg"
        >
          {options.map((opt) => {
            const isSelected = String(opt.value) === String(value);
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelect(opt.value)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#F9F6F3] text-[#B02E0C] font-semibold"
                      : "text-[#2D2D2D] hover:bg-[#F9F6F3]/70"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B02E0C] shrink-0" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default CustomSelect;
