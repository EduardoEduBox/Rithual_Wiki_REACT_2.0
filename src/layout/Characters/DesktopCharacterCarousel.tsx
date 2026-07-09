import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useTranslation } from "react-i18next";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import type { Character } from "./types";

type DesktopCharacterCarouselProps = {
  characters: Character[];
  onSelect: (index: number) => void;
  onPreview: (index: number) => Promise<unknown> | void;
};

function buildDesktopSlides(characters: Character[]) {
  const remainder = characters.length % 4;
  const fillCount = remainder === 0 ? 0 : 4 - remainder;

  return [
    ...characters.map((character, index) => ({ character, index })),
    ...Array.from({ length: fillCount }, () => ({
      character: null,
      index: -1,
    })),
  ];
}

export default function DesktopCharacterCarousel({
  characters,
  onSelect,
  onPreview,
}: DesktopCharacterCarouselProps) {
  const { t } = useTranslation();
  const slides = buildDesktopSlides(characters);

  return (
    <div className="desktop-character-swiper-wrap h-[80svh] px-8 pb-6">
      <Swiper
        modules={[Navigation, Pagination]}
        slidesPerView={4}
        slidesPerGroup={4}
        spaceBetween={8}
        allowTouchMove
        loop={false}
        navigation
        pagination={{ clickable: true }}
        className="desktop-character-swiper"
      >
        {slides.map((item, slideIndex) => (
          <SwiperSlide
            key={item.character ? item.character.id : `empty-${slideIndex}`}
            className="desktop-character-slide"
          >
            {item.character ? (
              <button
                type="button"
                onClick={() => onSelect(item.index)}
                onMouseEnter={() => {
                  void onPreview(item.index);
                }}
                onFocus={() => {
                  void onPreview(item.index);
                }}
                onTouchStart={() => {
                  void onPreview(item.index);
                }}
                className="desktop-character-card"
                aria-label={t("charactersSection.openDetailsAria", {
                  name: item.character.name,
                })}
              >
                <img
                  src={item.character.withTextPath}
                  alt={item.character.name}
                  className="desktop-character-image relative"
                  loading="lazy"
                />
              </button>
            ) : (
              <div aria-hidden className="desktop-character-empty" />
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
