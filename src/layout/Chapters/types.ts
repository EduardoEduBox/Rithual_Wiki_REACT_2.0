export type LanguageCode = "pt" | "en";

export type ChapterLocaleEntry = {
  id: number;
  title: string;
  shortTitle: string;
  cover: string;
  description: string;
  url: string;
};

export type Chapter = ChapterLocaleEntry & {
  preview: string;
};

export type ChapterTooltipState = {
  chapter: Chapter;
  x: number;
  y: number;
};

export type ChapterTranslation = ChapterLocaleEntry;
