"use client";
import { useEffect } from "react";

const BASE_URL = "https://www.constructionsaarthi.com";

/**
 * Updates document title, meta description, canonical URL, and optional JSON-LD structured data.
 */
const SEOHead = ({
  title,
  description,
  canonicalPath = "/",
  structuredData = null,
}) => {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement("meta");
        metaDesc.name = "description";
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = description;
    }

    const normalizedPath = canonicalPath.startsWith("/")
      ? canonicalPath
      : `/${canonicalPath}`;
    const canonicalUrl = `${BASE_URL}${normalizedPath}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    const existingScript = document.getElementById("cs-structured-data");
    if (existingScript) {
      existingScript.remove();
    }

    if (structuredData) {
      const script = document.createElement("script");
      script.id = "cs-structured-data";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const scriptToClean = document.getElementById("cs-structured-data");
      if (scriptToClean) {
        scriptToClean.remove();
      }
    };
  }, [title, description, canonicalPath, structuredData]);

  return null;
};

export default SEOHead;
