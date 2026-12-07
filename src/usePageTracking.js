"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const usePageTracking = () => {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "PageView");
    }
  }, [pathname]);
};

export default usePageTracking;
