"use client";

import { useMemo, useState } from "react";
import type { CuratedTerm } from "@/data/terms";
import type { FilterOption } from "@/components/ui/CategoryFilter";
import { DesktopLayout } from "@/components/ui/DesktopLayout";
import { MobileLayout } from "@/components/ui/MobileLayout";
import { ShlokaLoader } from "@/components/ui/ShlokaLoader";
import { isIntroHandled } from "@/lib/intro-state";

export interface EnrichedTerm extends CuratedTerm {
  description?: string;
}

interface HomeExplorerProps {
  terms: EnrichedTerm[];
}

export function HomeExplorer({ terms }: HomeExplorerProps) {
  const [filter, setFilter] = useState<FilterOption>("all");
  const [introDone, setIntroDone] = useState(() => isIntroHandled());

  const filteredTerms = useMemo(() => {
    if (filter === "all") return terms;
    return terms.filter((term) => term.category === filter);
  }, [terms, filter]);

  return (
    <>
      <ShlokaLoader onDismiss={() => setIntroDone(true)} />

      <div className="flex w-full flex-1 flex-col md:hidden">
        <MobileLayout
          terms={terms}
          filter={filter}
          onFilterChange={setFilter}
        />
      </div>

      <div className="hidden min-h-0 w-full flex-1 flex-col md:flex">
        <DesktopLayout
          terms={filteredTerms}
          filter={filter}
          onFilterChange={setFilter}
          ready={introDone}
        />
      </div>
    </>
  );
}
