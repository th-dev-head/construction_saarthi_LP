import React from "react";
import Link from "next/link";

/**
 * Accessible breadcrumb navigation matching the warm ConstructionSaarthi theme.
 */
const Breadcrumbs = ({ items = [] }) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#5F5F5F]">
        <li>
          <Link href="/" className="hover:text-[#B02E0C] transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={item.label}>
              <li aria-hidden="true" className="text-[#9E968B]">
                /
              </li>
              <li>
                {isLast || !item.to ? (
                  <span className="font-medium text-[#2D2D2D]" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.to}
                    className="hover:text-[#B02E0C] transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
