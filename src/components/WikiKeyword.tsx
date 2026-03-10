import { useWiki } from "@/contexts/WikiContext";
import { InAppBrowser } from "@/components/InAppBrowser";
import { useState } from "react";

interface WikiKeywordProps {
  keyword: string;
  label?: string;
}

export function WikiKeyword({ keyword, label }: WikiKeywordProps) {
  const { getWikiUrl, wikiSource } = useWiki();
  const [browserUrl, setBrowserUrl] = useState<string | null>(null);

  const displayLabel = label || keyword;
  const sourceName = wikiSource === "namuwiki" ? "나무위키" : "위키피디아";

  return (
    <>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setBrowserUrl(getWikiUrl(keyword));
        }}
        className="inline-flex items-center gap-0.5 text-primary/80 active:text-primary underline underline-offset-2 decoration-primary/30 decoration-dotted"
        title={`${sourceName}에서 보기`}
      >
        {displayLabel}
      </button>
      {browserUrl && (
        <InAppBrowser
          url={browserUrl}
          title={`${keyword} - ${sourceName}`}
          onClose={() => setBrowserUrl(null)}
        />
      )}
    </>
  );
}
