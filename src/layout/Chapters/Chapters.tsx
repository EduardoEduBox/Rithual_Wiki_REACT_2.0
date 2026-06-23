import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import SectionText from "../../shared/utils/SectionText";
import ChapterTooltip from "./ChapterTooltip";
import ChaptersDesktopCarousel from "./ChaptersDesktopCarousel";
import ChaptersMobileCarousel from "./ChaptersMobileCarousel";
import { hydrateChapters, preloadChapterImages } from "./chaptersData";
import "./chapters.css";
import type {
  Chapter,
  ChapterLocaleEntry,
  ChapterTooltipState,
  LanguageCode,
} from "./types";

function resolveLanguageCode(language: string): LanguageCode {
  return language.toLowerCase().startsWith("en") ? "en" : "pt";
}

function parseChapterEntries(value: unknown): ChapterLocaleEntry[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is ChapterLocaleEntry => {
    if (typeof item !== "object" || item === null) {
      return false;
    }

    const chapter = item as Partial<ChapterLocaleEntry>;

    return (
      typeof chapter.id === "number" &&
      typeof chapter.title === "string" &&
      typeof chapter.shortTitle === "string" &&
      typeof chapter.cover === "string" &&
      typeof chapter.description === "string" &&
      typeof chapter.url === "string"
    );
  });
}

export default function Chapters() {
  const { t, i18n } = useTranslation();
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [selectedMobileChapterId, setSelectedMobileChapterId] = useState<
    number | null
  >(null);
  const [hoveredDesktopChapter, setHoveredDesktopChapter] =
    useState<Chapter | null>(null);
  const [desktopTooltipState, setDesktopTooltipState] =
    useState<ChapterTooltipState | null>(null);
  const hoverDelayTimerRef = useRef<number | null>(null);
  const pendingHoverRef = useRef<{
    chapter: Chapter;
    x: number;
    y: number;
  } | null>(null);

  const currentLanguage = resolveLanguageCode(
    i18n.resolvedLanguage || i18n.language || "pt",
  );

  const localizedChapters = useMemo(
    () =>
      parseChapterEntries(
        t("chapterSection.chapters", { returnObjects: true }),
      ),
    [t, i18n.resolvedLanguage, i18n.language],
  );

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      const hydratedChapters = await hydrateChapters(
        localizedChapters,
        currentLanguage,
      );

      if (!cancelled) {
        setChapters(hydratedChapters);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [localizedChapters, currentLanguage]);

  useEffect(() => {
    preloadChapterImages(chapters);
  }, [chapters]);

  useEffect(() => {
    setSelectedMobileChapterId(null);
    setHoveredDesktopChapter(null);
    setDesktopTooltipState(null);
  }, [currentLanguage]);

  useEffect(() => {
    return () => {
      if (hoverDelayTimerRef.current !== null) {
        window.clearTimeout(hoverDelayTimerRef.current);
      }
    };
  }, []);

  const desktopTitle =
    hoveredDesktopChapter?.title || t("chapterSection.title");

  const desktopShortTitle =
    hoveredDesktopChapter?.shortTitle || t("chapterSection.title");

  const updateTooltipPosition = (chapter: Chapter, x: number, y: number) => {
    const tooltipWidth = 520;
    const tooltipHeight = 320;
    const gap = 28;
    const leftCandidate = x + gap;
    const rightEdge = leftCandidate + tooltipWidth;
    const shouldFlipToLeft = rightEdge > window.innerWidth - 12;
    const horizontalCandidate = shouldFlipToLeft
      ? x - tooltipWidth - gap
      : leftCandidate;
    const verticalCandidate = y - tooltipHeight / 2;

    const safeX = Math.min(
      horizontalCandidate,
      window.innerWidth - tooltipWidth - 12,
    );
    const safeY = Math.min(
      verticalCandidate,
      window.innerHeight - tooltipHeight - 12,
    );

    setDesktopTooltipState({
      chapter,
      x: Math.max(12, safeX),
      y: Math.max(12, safeY),
    });
  };

  const handleDesktopHoverStart = (chapter: Chapter, x: number, y: number) => {
    if (hoverDelayTimerRef.current !== null) {
      window.clearTimeout(hoverDelayTimerRef.current);
      hoverDelayTimerRef.current = null;
    }

    setHoveredDesktopChapter(chapter);
    pendingHoverRef.current = { chapter, x, y };
    setDesktopTooltipState(null);

    hoverDelayTimerRef.current = window.setTimeout(() => {
      const pendingHover = pendingHoverRef.current;
      if (!pendingHover || pendingHover.chapter.id !== chapter.id) {
        return;
      }

      updateTooltipPosition(
        pendingHover.chapter,
        pendingHover.x,
        pendingHover.y,
      );
      hoverDelayTimerRef.current = null;
    }, 1000);
  };

  const handleDesktopHoverMove = (x: number, y: number) => {
    if (!desktopTooltipState && pendingHoverRef.current) {
      pendingHoverRef.current = { ...pendingHoverRef.current, x, y };
      return;
    }

    setDesktopTooltipState((current) => {
      if (!current) {
        return null;
      }

      const tooltipWidth = 520;
      const tooltipHeight = 320;
      const gap = 28;
      const leftCandidate = x + gap;
      const rightEdge = leftCandidate + tooltipWidth;
      const shouldFlipToLeft = rightEdge > window.innerWidth - 12;
      const horizontalCandidate = shouldFlipToLeft
        ? x - tooltipWidth - gap
        : leftCandidate;
      const verticalCandidate = y - tooltipHeight / 2;

      const safeX = Math.min(
        horizontalCandidate,
        window.innerWidth - tooltipWidth - 12,
      );
      const safeY = Math.min(
        verticalCandidate,
        window.innerHeight - tooltipHeight - 12,
      );

      return {
        ...current,
        x: Math.max(12, safeX),
        y: Math.max(12, safeY),
      };
    });
  };

  const handleDesktopHoverEnd = () => {
    if (hoverDelayTimerRef.current !== null) {
      window.clearTimeout(hoverDelayTimerRef.current);
      hoverDelayTimerRef.current = null;
    }

    pendingHoverRef.current = null;
    setHoveredDesktopChapter(null);
    setDesktopTooltipState(null);
  };

  return (
    <section
      id="chapter-section"
      className="flex w-full flex-col overflow-hidden pb-10 md:pt-6"
    >
      <div className="w-full md:items-end items-center pb-3 justify-center md:justify-start md:pl-25 flex md:h-45 md:pb-10">
        <SectionText
          text={desktopTitle}
          className=""
          backgroundClassName="-left-1/2! md:-left-10! translate-x-0! text-left"
          bgText={desktopShortTitle}
        />
      </div>

      {chapters.length === 0 ? (
        <div className="flex min-h-[40vh] items-center justify-center px-6 text-center text-white/65">
          {t("chapterSection.emptyState")}
        </div>
      ) : (
        <>
          <div className="hidden lg:block">
            <ChaptersDesktopCarousel
              chapters={chapters}
              onHoverStart={handleDesktopHoverStart}
              onHoverMove={handleDesktopHoverMove}
              onHoverEnd={handleDesktopHoverEnd}
            />
          </div>

          <ChaptersMobileCarousel
            chapters={chapters}
            selectedChapterId={selectedMobileChapterId}
            onSelectChapter={setSelectedMobileChapterId}
            onCloseDetails={() => setSelectedMobileChapterId(null)}
            readNowLabel={t("readNow")}
            closeDetailsAria={t("chapterSection.closeDetailsAria")}
          />
        </>
      )}

      <div className="hidden lg:block">
        <ChapterTooltip
          chapter={desktopTooltipState?.chapter || null}
          x={desktopTooltipState?.x || 0}
          y={desktopTooltipState?.y || 0}
        />
      </div>
    </section>
  );
}
