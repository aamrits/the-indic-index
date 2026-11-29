import { HomeExplorer, type EnrichedTerm } from "@/components/ui/HomeExplorer";
import { CURATED_TERMS } from "@/data/terms";
import { getAllArticles } from "@/lib/content";

export default async function HomePage() {
  const articles = await getAllArticles();
  const descriptionsBySlug = new Map(
    articles.map((article) => [article.slug, article.description]),
  );

  const enrichedTerms: EnrichedTerm[] = CURATED_TERMS.map((term) => ({
    ...term,
    description: descriptionsBySlug.get(term.id),
  }));

  return <HomeExplorer terms={enrichedTerms} />;
}
