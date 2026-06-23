import { AnimatePresence, motion } from "framer-motion";

type Character = {
  name: string;
  image: string;
  color: string;
  index?: number;
};

type CharacterShowcaseProps = {
  activeCharacter: Character;
  parasite: Character;
  isParasiteVisible: boolean;
  skipNextNormalAnimation: boolean;
};

export default function CharacterShowcase({
  activeCharacter,
  parasite,
  isParasiteVisible,
  skipNextNormalAnimation,
}: CharacterShowcaseProps) {
  const displayCharacter = isParasiteVisible ? parasite : activeCharacter;
  const shouldSkipAnimation = isParasiteVisible || skipNextNormalAnimation;

  return (
    <section className="h-full hidden md:block w-1/2 relative overflow-hidden">
      {isParasiteVisible ? (
        <img
          src={parasite.image}
          alt={parasite.name}
          className="absolute -bottom-2 right-0 w-10/12"
        />
      ) : (
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={activeCharacter.index}
            src={activeCharacter.image}
            alt={activeCharacter.name}
            className="absolute -bottom-2 right-0 w-10/12"
            initial={shouldSkipAnimation ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldSkipAnimation ? { opacity: 1 } : { opacity: 0 }}
            transition={
              shouldSkipAnimation
                ? { duration: 0 }
                : { duration: 0.5, ease: "easeInOut" }
            }
          />
        </AnimatePresence>
      )}

      <div
        className={`border absolute w-[50vw] 
          h-screen rounded-[100vh_0%_0%] -z-10 blur-[1.5vh] opacity-65 overflow-x-hidden top-[30vh] bottom-0 -right-3 ${
            shouldSkipAnimation
              ? "transition-none"
              : "transition-colors duration-1000"
          }`}
        style={{ backgroundColor: displayCharacter.color }}
      />
    </section>
  );
}
