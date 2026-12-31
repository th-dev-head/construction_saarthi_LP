import FeatureDetailView from "../../../views/FeatureDetailView";
import { FEATURES_LIST } from "../../../utils/featuresData";

export function generateStaticParams() {
  return FEATURES_LIST.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const feature = FEATURES_LIST.find((f) => f.slug === slug);
  return {
    title: feature
      ? `${feature.title} | ConstructionSaarthi`
      : "Feature | ConstructionSaarthi",
    description:
      feature?.shortDesc || "ConstructionSaarthi site management feature.",
    alternates: {
      canonical: `https://www.constructionsaarthi.com/features/${slug}/`,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const feature = FEATURES_LIST.find((f) => f.slug === slug);

  const jsonLd = feature
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            url: `https://www.constructionsaarthi.com/features/${slug}/`,
            name: `${feature.title} | ConstructionSaarthi`,
            description: feature.shortDesc,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.constructionsaarthi.com/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Features",
                item: "https://www.constructionsaarthi.com/features/",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: feature.title,
                item: `https://www.constructionsaarthi.com/features/${slug}/`,
              },
            ],
          },
          ...(feature.faqs?.length
            ? [
                {
                  "@type": "FAQPage",
                  mainEntity: feature.faqs.map((faq) => ({
                    "@type": "Question",
                    name: faq.q,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: faq.a,
                    },
                  })),
                },
              ]
            : []),
        ],
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <FeatureDetailView slug={slug} />
    </>
  );
}
