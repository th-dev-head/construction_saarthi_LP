import CalculatorPage from "../../../views/CalculatorPage";
import { TOOLS_CATALOG } from "../../../utils/calculators";

export function generateStaticParams() {
  return TOOLS_CATALOG.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = TOOLS_CATALOG.find((t) => t.slug === slug);
  return {
    title: tool ? `${tool.title} | ConstructionSaarthi` : "Calculator | ConstructionSaarthi",
    description: tool?.summary || "Free construction calculator on ConstructionSaarthi.",
    alternates: {
      canonical: `https://www.constructionsaarthi.com/tools/${slug}/`,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <CalculatorPage slug={slug} />;
}
