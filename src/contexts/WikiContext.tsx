import { createContext, useContext, useState, ReactNode } from "react";

export type WikiSource = "wikipedia" | "namuwiki";

interface WikiContextType {
  wikiSource: WikiSource;
  setWikiSource: (s: WikiSource) => void;
  getWikiUrl: (keyword: string) => string;
}

const WikiContext = createContext<WikiContextType | null>(null);

export function WikiProvider({ children }: { children: ReactNode }) {
  const [wikiSource, setWikiSource] = useState<WikiSource>(() => {
    const saved = localStorage.getItem("wiki-source");
    return (saved as WikiSource) || "wikipedia";
  });

  const handleSetSource = (s: WikiSource) => {
    setWikiSource(s);
    localStorage.setItem("wiki-source", s);
  };

  const getWikiUrl = (keyword: string) => {
    const encoded = encodeURIComponent(keyword);
    if (wikiSource === "namuwiki") {
      return `https://namu.wiki/w/${encoded}`;
    }
    return `https://ko.wikipedia.org/wiki/${encoded}`;
  };

  return (
    <WikiContext.Provider value={{ wikiSource, setWikiSource: handleSetSource, getWikiUrl }}>
      {children}
    </WikiContext.Provider>
  );
}

export function useWiki() {
  const ctx = useContext(WikiContext);
  if (!ctx) throw new Error("useWiki must be used within WikiProvider");
  return ctx;
}
