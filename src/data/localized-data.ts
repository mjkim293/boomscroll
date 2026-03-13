import type { Language } from "@/contexts/LanguageContext";
import { facts, categoryLabels, categoryEmojis, type Fact, type Category } from "./facts";
import { factsEn, categoryLabelsEn } from "./facts-en";
import { allMixedContent, type MixedContent } from "./mixed-content";
import { quizzesEn, quotesEn, realOrFakesEn, vocabsEn, thoughtsEn, darkHumorsEn, mysticalsEn, gamesEn } from "./mixed-content-en";
import { allMinorContent, deductions } from "./minor-knowledge";
import { allMinorContentEn, deductionsEn, fieldLabelsEn } from "./minor-knowledge-en";
import { paintingQuizzes, novelQuizzes } from "./art-literature";
import { paintingQuizzesEn, novelQuizzesEn } from "./art-literature-en";
import { hieroglyphLessons, hieroglyphQuizzes } from "./hieroglyphs";
import { hieroglyphLessonsEn, hieroglyphQuizzesEn } from "./hieroglyphs-en";
import { fieldLabels } from "./minor-fields";

export function getLocalizedFacts(lang: Language): Fact[] {
  return lang === "en" ? factsEn : facts;
}

export function getLocalizedCategoryLabels(lang: Language): Record<Category, string> {
  return lang === "en" ? categoryLabelsEn as Record<Category, string> : categoryLabels;
}

export function getLocalizedMixedContent(lang: Language): MixedContent[] {
  if (lang === "en") {
    return [
      ...quizzesEn, ...quotesEn, ...realOrFakesEn, ...vocabsEn,
      ...thoughtsEn, ...darkHumorsEn, ...mysticalsEn, ...gamesEn,
      ...allMinorContentEn, ...deductionsEn,
      ...paintingQuizzesEn, ...novelQuizzesEn,
      ...hieroglyphLessonsEn, ...hieroglyphQuizzesEn,
    ] as MixedContent[];
  }
  return allMixedContent;
}

export function getLocalizedFieldLabels(lang: Language): Record<string, string> {
  return lang === "en" ? fieldLabelsEn : fieldLabels;
}

export { categoryEmojis };
