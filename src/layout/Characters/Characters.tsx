import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import SectionText from "../../shared/utils/SectionText";
import CharacterCarousel from "./CharacterCarousel";
import CharacterDetails from "./CharacterDetails";
import DesktopCharacterCarousel from "./DesktopCharacterCarousel.tsx";
import DesktopCharacterDetails from "./DesktopCharacterDetails.tsx";
import { getCharactersData } from "./charactersData";
import { preloadCharacterImages } from "./imagePreload";
import "./characters.css";

const OPEN_DELAY_CAP_MS = 180;

export default function Characters() {
  const { t, i18n } = useTranslation();

  const [mobileCarouselIndex, setMobileCarouselIndex] = useState(0);
  const [activeCharacterIndex, setActiveCharacterIndex] = useState<
    number | null
  >(null);
  const [activeDesktopCharacterIndex, setActiveDesktopCharacterIndex] =
    useState<number | null>(null);

  const charactersData = useMemo(
    () => getCharactersData(t),
    [t, i18n.resolvedLanguage],
  );

  const activeCharacter = useMemo(() => {
    if (activeCharacterIndex === null) {
      return null;
    }

    return charactersData[activeCharacterIndex] ?? null;
  }, [activeCharacterIndex, charactersData]);

  const activeDesktopCharacter = useMemo(() => {
    if (activeDesktopCharacterIndex === null) {
      return null;
    }

    return charactersData[activeDesktopCharacterIndex] ?? null;
  }, [activeDesktopCharacterIndex, charactersData]);

  const isAnyCharacterOpen =
    activeCharacterIndex !== null || activeDesktopCharacterIndex !== null;

  const preloadCharacterByIndex = (index: number) => {
    const character = charactersData[index];

    if (!character) {
      return Promise.resolve();
    }

    return preloadCharacterImages(character);
  };

  const preloadCharacterNeighbors = (index: number) => {
    const neighborIndexes = [index - 1, index, index + 1].filter(
      (neighborIndex) =>
        neighborIndex >= 0 && neighborIndex < charactersData.length,
    );

    for (const neighborIndex of neighborIndexes) {
      void preloadCharacterByIndex(neighborIndex);
    }
  };

  const handleSelectMobileCharacter = async (index: number) => {
    setMobileCarouselIndex(index);

    await Promise.race([
      preloadCharacterByIndex(index),
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, OPEN_DELAY_CAP_MS);
      }),
    ]);

    setActiveCharacterIndex(index);
  };

  const handleSelectDesktopCharacter = async (index: number) => {
    await Promise.race([
      preloadCharacterByIndex(index),
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, OPEN_DELAY_CAP_MS);
      }),
    ]);

    setActiveDesktopCharacterIndex(index);
  };

  const handleMobileActiveIndexChange = (index: number) => {
    setMobileCarouselIndex(index);
    preloadCharacterNeighbors(index);
  };

  useEffect(() => {
    // Keep first interactions smooth by warming the first visible character early.
    if (charactersData.length > 0) {
      void preloadCharacterByIndex(0);
    }
  }, [charactersData]);

  useEffect(() => {
    // Staggered preloading avoids flooding network while still warming remaining assets.
    const timeoutIds = charactersData.map((_, index) =>
      window.setTimeout(() => {
        void preloadCharacterByIndex(index);
      }, index * 120),
    );

    return () => {
      timeoutIds.forEach((timeoutId) => {
        window.clearTimeout(timeoutId);
      });
    };
  }, [charactersData]);

  const handleCloseMobileCharacterDetails = () => {
    setActiveCharacterIndex(null);
  };

  return (
    <section
      className="min-h-svh md:h-fit w-full flex flex-col"
      id="character-section"
    >
      <div className="w-full md:items-end items-end pb-3 justify-center flex md:h-60 h-35 md:pb-10">
        <SectionText text={t("charactersSection.title")} />
      </div>

      <section className="relative overflow-hidden h-full md:h-[80svh] w-full pb-6 md:pb-0">
        {/* essa div abaixo aqui! */}
        <div
          aria-hidden
          className={`character-backdrop-shape hidden md:block ${
            isAnyCharacterOpen ? "character-backdrop-shape--active" : ""
          }`}
        ></div>

        <div className="h-full lg:hidden">
          <AnimatePresence mode="wait">
            {activeCharacter ? (
              <motion.div
                key="character-details"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className="h-full"
              >
                <CharacterDetails
                  character={activeCharacter}
                  onClose={handleCloseMobileCharacterDetails}
                />
              </motion.div>
            ) : (
              <motion.div
                key="character-carousel"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className="h-full"
              >
                <CharacterCarousel
                  characters={charactersData}
                  initialIndex={mobileCarouselIndex}
                  onActiveIndexChange={handleMobileActiveIndexChange}
                  onSelect={handleSelectMobileCharacter}
                  onPreview={preloadCharacterByIndex}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="hidden h-full lg:block">
          <AnimatePresence mode="wait">
            {activeDesktopCharacter ? (
              <motion.div
                key="desktop-character-details"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className="h-full"
              >
                <DesktopCharacterDetails
                  character={activeDesktopCharacter}
                  onClose={() => setActiveDesktopCharacterIndex(null)}
                />
              </motion.div>
            ) : (
              <motion.div
                key="desktop-character-carousel"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className="h-full"
              >
                <DesktopCharacterCarousel
                  characters={charactersData}
                  onSelect={handleSelectDesktopCharacter}
                  onPreview={preloadCharacterByIndex}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </section>
  );
}
