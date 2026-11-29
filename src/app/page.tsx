import { HomeExplorer } from "@/components/ui/HomeExplorer";
import { CURATED_TERMS } from "@/data/terms";

export default function HomePage() {
  return <HomeExplorer terms={CURATED_TERMS} />;
}
