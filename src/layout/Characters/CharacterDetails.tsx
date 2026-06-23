import { XIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import type { Character } from "./types";

type CharacterDetailsProps = {
  character: Character;
  onClose: () => void;
};

export default function CharacterDetails({
  character,
  onClose,
}: CharacterDetailsProps) {
  const { t } = useTranslation();

  return (
    <div className="relative h-full w-full px-4 pb-5 md:px-8 md:pb-8">
      <div className="relative z-10 h-full flex flex-col">
        <div className="relative flex-1 flex items-center justify-center pt-4">
          <motion.h2
            initial={{ x: -28, opacity: 0 }}
            animate={{ x: 0, opacity: 0.85 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute -left-2 top-1/2 transform -translate-y-1/2 whitespace-nowrap text-7xl font-semibold leading-none -z-10"
            style={{
              color: character.colorTheme,
              writingMode: "vertical-rl",
              textOrientation: "mixed",
            }}
          >
            {character.name}
          </motion.h2>
          <motion.img
            key={character.id}
            initial={{ x: 30, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            src={character.withoutTextPath}
            alt={character.name}
            className="h-full max-h-[75svh] w-auto object-contain"
          />

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.25 }}
            className="absolute right-1 top-2 flex flex-col items-end gap-2"
          >
            <button
              type="button"
              onClick={onClose}
              className="text-white transition"
              aria-label={t("charactersSection.closeDetailsAria")}
            >
              <XIcon size={30} weight="bold" className="text-black" />
            </button>
            <strong className="text-base font-semibold text-white md:text-lg">
              {t("charactersSection.ageLabel")}:{" "}
              {character.hasAppeared && character.age !== null ? (
                <span style={{ color: character.colorTheme }}>
                  {character.age}
                </span>
              ) : (
                <span className="opacity-60">?</span>
              )}
            </strong>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.3 }}
          className="relative flex z-10 mt-2 items-center gap-3"
        >
          <img
            src={character.profilePath}
            alt={`${character.name} ${t("charactersSection.profileAltSuffix")}`}
            className="h-auto w-1/3 rounded-full object-cover scale-105"
            loading="lazy"
          />
          <p
            className={`text-center w-2/3 text-sm leading-relaxed ${
              character.hasAppeared ? "opacity-100" : "opacity-60"
            }`}
          >
            {character.hasAppeared
              ? character.description
              : t("charactersSection.noRecords")}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
