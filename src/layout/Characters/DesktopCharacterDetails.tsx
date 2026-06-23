import { XIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import type { Character } from "./types";

type DesktopCharacterDetailsProps = {
  character: Character;
  onClose: () => void;
};

export default function DesktopCharacterDetails({
  character,
  onClose,
}: DesktopCharacterDetailsProps) {
  const { t } = useTranslation();

  return (
    <div className="relative h-full w-full px-8">
      <motion.img
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        src={character.profilePath}
        alt={`${character.name} ${t("charactersSection.profileAltSuffix")}`}
        className="absolute left-0 h-auto w-[18vw] rounded-full object-cover"
      />

      <motion.button
        type="button"
        onClick={onClose}
        aria-label={t("charactersSection.closeDetailsAria")}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="absolute right-8 top-6 z-30 text-black"
      >
        <XIcon size={58} weight="bold" />
      </motion.button>

      <div className="relative flex h-full items-end justify-center">
        <motion.img
          key={character.id}
          initial={{ x: 100, opacity: 0, scale: 0.88 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          src={character.withoutTextPath}
          alt={character.name}
          className="h-[80svh] w-auto object-contain"
        />

        <motion.h2
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 0.9 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="absolute left-1/2 top-[41%] -z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[8vw] font-semibold leading-none"
          style={{ color: character.colorTheme }}
        >
          {character.name}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.1 }}
          className="absolute top-[53%] left-1/2 transform -translate-x-1/2 flex items-start w-2/3 px-5 gap-6"
        >
          <h3 className="text-2xl font-semibold text-white">
            {t("charactersSection.ageLabel")}:{" "}
            {character.hasAppeared && character.age !== null ? (
              <span style={{ color: character.colorTheme }}>
                {character.age}
              </span>
            ) : (
              <span className="opacity-60">?</span>
            )}
          </h3>

          <p
            className={`ml-auto max-w-[20vw] font-extralight text-center leading-none text-lg text-white ${character.hasAppeared ? "" : "opacity-50"}`}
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
