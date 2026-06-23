import { AnimatePresence, motion } from "framer-motion";
import { XIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Chapter } from "./types";
import { Button } from "../../shared/components/ui/button";

type ChaptersMobileCarouselProps = {
  chapters: Chapter[];
  selectedChapterId: number | null;
  onSelectChapter: (chapterId: number) => void;
  onCloseDetails: () => void;
  readNowLabel: string;
  closeDetailsAria: string;
};

export default function ChaptersMobileCarousel({
  chapters,
  selectedChapterId,
  onSelectChapter,
  onCloseDetails,
  readNowLabel,
  closeDetailsAria,
}: ChaptersMobileCarouselProps) {
  const [isClosingDetails, setIsClosingDetails] = useState(false);

  const selectedChapter =
    selectedChapterId === null
      ? null
      : (chapters.find((chapter) => chapter.id === selectedChapterId) ?? null);

  useEffect(() => {
    if (selectedChapterId !== null) {
      setIsClosingDetails(false);
    }
  }, [selectedChapterId]);

  useEffect(() => {
    if (!isClosingDetails) {
      return;
    }

    const closeTimer = window.setTimeout(() => {
      onCloseDetails();
      setIsClosingDetails(false);
    }, 220);

    return () => {
      window.clearTimeout(closeTimer);
    };
  }, [isClosingDetails, onCloseDetails]);

  const handleCloseWithFade = () => {
    setIsClosingDetails(true);
  };

  return (
    <div className="w-full lg:hidden">
      <Swiper
        modules={[Pagination]}
        slidesPerView={1.25}
        centeredSlides
        spaceBetween={14}
        pagination={{ clickable: true }}
        className="chapters-mobile-swiper mt-8"
      >
        {chapters.map((chapter) => (
          <SwiperSlide key={chapter.id} className="overflow-visible! pt-4 pb-1">
            <button
              type="button"
              onClick={() => onSelectChapter(chapter.id)}
              className="mx-auto block"
            >
              <img
                src={chapter.cover}
                alt={chapter.title}
                className={`h-[52vh] w-auto rounded-lg object-cover transition duration-300 ${
                  selectedChapterId === chapter.id ? "-translate-y-4" : ""
                }`}
              />
            </button>
          </SwiperSlide>
        ))}
      </Swiper>

      <AnimatePresence mode="wait" initial={false}>
        {selectedChapter && (
          <motion.div
            key={selectedChapter.id}
            initial={{ opacity: 0, y: 10 }}
            animate={
              isClosingDetails ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }
            }
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="px-5"
          >
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={handleCloseWithFade}
                className="text-white/50"
                aria-label={closeDetailsAria}
              >
                <XIcon size={35} weight="bold" />
              </button>
            </div>

            <div className="flex gap-3">
              <div className="w-[36%] overflow-hidden rounded-md">
                <img
                  src={selectedChapter.preview}
                  alt={selectedChapter.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex w-[64%] flex-col">
                <h3 className="mb-2 text-lg font-bold text-pink-200">
                  {selectedChapter.title}
                </h3>
                <p className="text-sm leading-5 text-white/90">
                  {selectedChapter.description}
                </p>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              {selectedChapter.url && selectedChapter.url !== "#" ? (
                <Button
                  rel="noreferrer"
                  className="w-full"
                  variant={"default"}
                  size={"xl"}
                >
                  <a
                    href={selectedChapter.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block h-full w-full"
                  >
                    {readNowLabel}
                  </a>
                </Button>
              ) : (
                <Button
                  rel="noreferrer"
                  className="w-full cursor-not-allowed opacity-50"
                  variant={"default"}
                  size={"xl"}
                >
                  {readNowLabel}
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
