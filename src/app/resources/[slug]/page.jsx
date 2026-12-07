import ResourceResolver from "../../../views/ResourceResolver";
import { RESOURCE_CATEGORIES, ARTICLES } from "../../../utils/resourcesData";

export function generateStaticParams() {
  const categoryParams = RESOURCE_CATEGORIES.map((c) => ({ slug: c.slug }));
  const articleParams = ARTICLES.map((a) => ({ slug: a.slug }));
  return [...categoryParams, ...articleParams];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = RESOURCE_CATEGORIES.find((c) => c.slug === slug);
  if (category) {
    return {
      title: `${category.name} Guides | ConstructionSaarthi`,
      description: category.description,
      alternates: {
        canonical: `https://www.constructionsaarthi.com/resources/${slug}/`,
      },
    };
  }
  const article = ARTICLES.find((a) => a.slug === slug);
  if (article) {
    return {
      title: `${article.title} | ConstructionSaarthi`,
      description: article.excerpt,
      alternates: {
        canonical: `https://www.constructionsaarthi.com/resources/${slug}/`,
      },
    };
  }
  return {
    title: "Construction Resources | ConstructionSaarthi",
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <ResourceResolver slug={slug} />;
}
