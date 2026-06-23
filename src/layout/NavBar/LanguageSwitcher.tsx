import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { languagesType } from "../../shared/types/languagesType";
import { cn } from "../../lib/utils";

type LanguageSwitcherProps = {
  className?: string;
};

export default function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { i18n } = useTranslation();

  const languages = {
    en: {
      icon: "/icons/languages/usIcon.png",
      label: "English",
    },
    pt: {
      icon: "/icons/languages/brazilIcon.png",
      label: "Português",
    },
  };

  const [current, setCurrent] = useState(
    (i18n.resolvedLanguage || i18n.language || "pt").split("-")[0],
  );

  useEffect(() => {
    const onChanged = (lng: string) => setCurrent(lng.split("-")[0]);
    i18n.on("languageChanged", onChanged);
    return () => i18n.off("languageChanged", onChanged);
  }, [i18n]);

  const handleChange = (lang: languagesType) => {
    if (lang !== current) {
      // feedback imediato
      setCurrent(lang);
      i18n.changeLanguage(lang);
    }
  };

  return (
    <div
      className={cn(
        "flex py-2 px-6 bg-pink-800/80 rounded-full gap-4",
        className,
      )}
    >
      {Object.entries(languages).map(([code, { icon, label }]) => (
        <button
          key={code}
          onClick={() => handleChange(code as languagesType)}
          aria-label={`Switch to ${label}`}
          className={`rounded-full transition-transform duration-200 hover:scale-110 ${
            current === code && "ring-3 ring-special-light-pink/80"
          }`}
        >
          <img
            src={icon}
            alt={`${label} flag`}
            className="h-7 w-7 rounded-full"
          />
        </button>
      ))}
    </div>
  );
}
