import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Welcome from "./Welcome";
import CharacterShowcase from "./CharacterShowcase";

export default function Introduction() {
  type Character = {
    name: string;
    image: string;
    bg: string;
    color: string;
    index: number;
  };

  const characters = [
    {
      name: "Demonio Cap 0",
      image: "layout/header/characters/demonio_cap_0.png",
      bg: "layout/header/bg/0.png",
      color: "#ff0000",
      index: 0,
    },
    {
      name: "Singer Faksumi",
      image: "layout/header/characters/singer_cap_3.png",
      bg: "layout/header/bg/1.png",
      color: "#5aceff",
      index: 1,
    },
    {
      name: "Málanus Faksumi",
      image: "layout/header/characters/málanus_cap_2.png",
      bg: "layout/header/bg/2.png",
      color: "#9400d3",
      index: 2,
    },
  ];

  const parasite: Omit<Character, "index"> = {
    name: "God",
    image: "layout/header/characters/iamgod.png",
    bg: "layout/header/bg/tortura.png",
    color: "#ff0000",
  };

  const [activeCharacterIndex, setActiveCharacterIndex] = useState(0);
  const [isParasiteVisible, setIsParasiteVisible] = useState(false);
  const [isParasiteArmed, setIsParasiteArmed] = useState(false);
  const [skipNextNormalAnimation, setSkipNextNormalAnimation] = useState(false);
  const parasiteArmedRef = useRef(false);
  const parasiteTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeCharacter = useMemo(
    () => characters[activeCharacterIndex],
    [characters, activeCharacterIndex],
  );

  const headerPreloadSources = useMemo(() => {
    const sourceList = [
      ...characters.flatMap((character) => [character.bg, character.image]),
      parasite.bg,
      parasite.image,
    ];

    return Array.from(new Set(sourceList));
  }, [characters, parasite.bg, parasite.image]);

  const triggerParasite = useCallback(() => {
    setSkipNextNormalAnimation(true);
    setIsParasiteVisible(true);

    if (parasiteTimeoutRef.current) {
      clearTimeout(parasiteTimeoutRef.current);
    }

    parasiteTimeoutRef.current = setTimeout(() => {
      setIsParasiteVisible(false);
      setSkipNextNormalAnimation(true);
    }, 500);
  }, []);

  useEffect(() => {
    const armTimeout = setTimeout(() => {
      setIsParasiteArmed(true);
      parasiteArmedRef.current = true;
    }, 30000);

    return () => {
      clearTimeout(armTimeout);
    };
  }, []);

  useEffect(() => {
    parasiteArmedRef.current = isParasiteArmed;
  }, [isParasiteArmed]);

  useEffect(() => {
    const cycleTimer = setInterval(() => {
      setActiveCharacterIndex((previousIndex) => {
        return (previousIndex + 1) % characters.length;
      });
    }, 10000);

    return () => {
      clearInterval(cycleTimer);
    };
  }, [characters.length, triggerParasite]);

  useEffect(() => {
    if (!isParasiteArmed) {
      return;
    }

    const parasiteRandomTimer = setInterval(() => {
      if (Math.random() < 0.02) {
        triggerParasite();
      }
    }, 3000);

    return () => {
      clearInterval(parasiteRandomTimer);
    };
  }, [isParasiteArmed, triggerParasite]);

  useEffect(() => {
    if (!skipNextNormalAnimation || isParasiteVisible) {
      return;
    }

    const resetTimer = window.setTimeout(() => {
      setSkipNextNormalAnimation(false);
    }, 40);

    return () => {
      window.clearTimeout(resetTimer);
    };
  }, [skipNextNormalAnimation, isParasiteVisible]);

  useEffect(() => {
    return () => {
      if (parasiteTimeoutRef.current) {
        clearTimeout(parasiteTimeoutRef.current);
      }
    };
  }, []);

  return (
    <section
      className="relative h-svh w-full pt-20 flex overflow-hidden"
      id="home"
    >
      <div className="hidden" aria-hidden="true">
        {headerPreloadSources.map((src) => (
          <img
            key={`preload-${src}`}
            src={src}
            alt=""
            loading="eager"
            decoding="async"
          />
        ))}
      </div>

      {isParasiteVisible ? (
        <img
          src={parasite.bg}
          alt="background"
          className="absolute top-0 left-0 w-full h-svh object-cover brightness-30 -z-10"
        />
      ) : (
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={activeCharacter.index}
            src={activeCharacter.bg}
            alt="background"
            initial={skipNextNormalAnimation ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={skipNextNormalAnimation ? { opacity: 1 } : { opacity: 0 }}
            transition={
              skipNextNormalAnimation
                ? { duration: 0 }
                : { duration: 0.5, ease: "easeInOut" }
            }
            className="absolute top-0 left-0 w-full h-svh object-cover brightness-25 -z-10"
          />
        </AnimatePresence>
      )}

      <Welcome isParasiteVisible={isParasiteVisible} />

      <CharacterShowcase
        activeCharacter={activeCharacter}
        parasite={parasite}
        isParasiteVisible={isParasiteVisible}
        skipNextNormalAnimation={skipNextNormalAnimation}
      />
    </section>
  );
}
