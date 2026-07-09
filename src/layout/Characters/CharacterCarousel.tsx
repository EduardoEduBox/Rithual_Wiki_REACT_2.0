import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { useTranslation } from "react-i18next";
import "swiper/css";
import "swiper/css/pagination";
import type { Character } from "./types";

type CharacterCarouselProps = {
  characters: Character[];
  initialIndex: number;
  onActiveIndexChange: (index: number) => void;
  onSelect: (index: number) => void;
  onPreview: (index: number) => Promise<unknown> | void;
};

export default function CharacterCarousel({
  characters,
  initialIndex,
  onActiveIndexChange,
  onSelect,
  onPreview,
}: CharacterCarouselProps) {
  const { t } = useTranslation();

  return (
    <div className="flex h-full min-h-0 flex-col">
      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        slidesPerView={1}
        loop
        initialSlide={initialIndex}
        onSlideChange={(swiper) => {
          onActiveIndexChange(swiper.realIndex);
          void onPreview(swiper.realIndex);
        }}
        className="character-swiper h-full min-h-[62svh] w-full"
      >
        {characters.map((character, index) => (
          <SwiperSlide
            key={character.id}
            className="flex! h-full items-center justify-center"
          >
            <div className="flex h-full w-full items-center justify-center pt-2">
              <button
                type="button"
                onClick={() => onSelect(index)}
                onTouchStart={() => {
                  void onPreview(index);
                }}
                onMouseEnter={() => {
                  void onPreview(index);
                }}
                onFocus={() => {
                  void onPreview(index);
                }}
                className="w-full h-full flex items-center justify-center"
                aria-label={t("charactersSection.openDetailsAria", {
                  name: character.name,
                })}
              >
                <img
                  src={character.withTextPath}
                  alt={character.name}
                  className="h-auto w-full max-w-105 object-cover pb-5"
                  loading="lazy"
                />
              </button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
