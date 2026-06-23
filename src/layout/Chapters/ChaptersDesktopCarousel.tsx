import { useCallback, useRef } from "react";
import { FreeMode, Scrollbar } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper/types";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Chapter } from "./types";

type ChaptersDesktopCarouselProps = {
  chapters: Chapter[];
  onHoverStart: (chapter: Chapter, x: number, y: number) => void;
  onHoverMove: (x: number, y: number) => void;
  onHoverEnd: () => void;
};

export default function ChaptersDesktopCarousel({
  chapters,
  onHoverStart,
  onHoverMove,
  onHoverEnd,
}: ChaptersDesktopCarouselProps) {
  const swiperRef = useRef<SwiperType | null>(null);

  const handleModifiedWheel = useCallback(
    (event: React.WheelEvent<HTMLDivElement>) => {
      const swiper = swiperRef.current;
      if (!swiper || !(event.ctrlKey && event.shiftKey)) {
        return;
      }

      event.preventDefault();

      const delta = event.deltaY !== 0 ? event.deltaY : event.deltaX;
      const speedFactor = 1.25;
      const targetTranslate = swiper.translate - delta * speedFactor;
      const clampedTranslate = Math.min(
        swiper.maxTranslate(),
        Math.max(swiper.minTranslate(), targetTranslate),
      );

      swiper.setTranslate(clampedTranslate);
      swiper.updateProgress();
      swiper.updateSlidesClasses();
    },
    [],
  );

  return (
    <div className="relative mt-8 w-full" onWheelCapture={handleModifiedWheel}>
      <Swiper
        modules={[Scrollbar, FreeMode]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        slidesPerView="auto"
        spaceBetween={50}
        freeMode={{
          enabled: true,
          sticky: false,
          momentum: true,
          momentumBounce: false,
        }}
        resistanceRatio={0}
        scrollbar={{
          draggable: true,
          dragSize: 160,
          snapOnRelease: false,
        }}
        className="chapters-desktop-swiper"
      >
        {chapters.map((chapter, index) => (
          <SwiperSlide
            key={chapter.id}
            className={`w-auto! ${index === 0 ? "pl-10!" : "pl-0!"} ${index === chapters.length - 1 ? "pr-10!" : "pr-0!"}`}
          >
            <a
              href={chapter.url || "#"}
              target="_blank"
              rel="noreferrer"
              className="group block"
              onMouseEnter={(event) =>
                onHoverStart(chapter, event.clientX, event.clientY)
              }
              onMouseMove={(event) => onHoverMove(event.clientX, event.clientY)}
              onMouseLeave={onHoverEnd}
            >
              <img
                src={chapter.cover}
                alt={chapter.title}
                className="h-[66vh] w-auto rounded-md object-cover shadow-[0_18px_44px_rgba(0,0,0,0.45)] transition duration-300 group-hover:-translate-y-5"
              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
