import type { Chapter, ChapterTranslation, LanguageCode } from "./types";

const imageAvailabilityCache = new Map<string, Promise<boolean>>();

function getCoverPath(chapterId: number, language: LanguageCode) {
  const fileName = language === "en" ? "prePaginaEN.png" : "prePagina.png";
  return `/layout/chapters/${chapterId}/${fileName}`;
}

function getFallbackCoverPath(chapterId: number) {
  return `/layout/chapters/${chapterId}/prePagina.png`;
}

function getPreviewCandidates(chapterId: number) {
  return [
    `/layout/chapters/${chapterId}/preview.webp`,
    `/layout/chapters/${chapterId}/preview.png`,
  ];
}

function checkImageAvailability(src: string) {
  const cached = imageAvailabilityCache.get(src);
  if (cached) {
    return cached;
  }

  const availabilityPromise = new Promise<boolean>((resolve) => {
    const img = new Image();

    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });

  imageAvailabilityCache.set(src, availabilityPromise);
  return availabilityPromise;
}

export async function hydrateChapters(
  chapterTranslations: ChapterTranslation[],
  language: LanguageCode,
): Promise<Chapter[]> {
  const hydrated = await Promise.all(
    chapterTranslations.map(async (chapter): Promise<Chapter | null> => {
      const localeCover = chapter.cover;
      const primaryCover = localeCover || getCoverPath(chapter.id, language);
      const fallbackCover = getFallbackCoverPath(chapter.id);
      const previewCandidates = getPreviewCandidates(chapter.id);

      const hasPrimaryCover = await checkImageAvailability(primaryCover);

      if (!hasPrimaryCover && language === "en") {
        return null;
      }

      const hasFallbackCover = hasPrimaryCover
        ? true
        : await checkImageAvailability(fallbackCover);

      if (!hasFallbackCover) {
        return null;
      }

      let resolvedPreview: string | null = null;
      for (const candidate of previewCandidates) {
        const hasPreviewCandidate = await checkImageAvailability(candidate);
        if (hasPreviewCandidate) {
          resolvedPreview = candidate;
          break;
        }
      }

      return {
        ...chapter,
        cover: hasPrimaryCover ? primaryCover : fallbackCover,
        preview:
          resolvedPreview || (hasPrimaryCover ? primaryCover : fallbackCover),
      };
    }),
  );

  return hydrated.filter((chapter): chapter is Chapter => chapter !== null);
}

export function preloadChapterImages(chapters: Chapter[]) {
  chapters.forEach((chapter) => {
    const coverImage = new Image();
    coverImage.decoding = "async";
    coverImage.src = chapter.cover;

    const previewImage = new Image();
    previewImage.decoding = "async";
    previewImage.src = chapter.preview;
  });
}
