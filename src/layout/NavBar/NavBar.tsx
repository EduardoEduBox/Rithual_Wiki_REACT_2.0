import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import { useCallback, useState } from "react";
import { ReaderModal } from "./ReaderModal";

import MobileNav from "./MobileNav";

export default function NavBar() {
  const { t } = useTranslation();
  const [openReader, setOpenReader] = useState(false);

  const readerInProduction = useCallback(() => setOpenReader(true), []);
  const closeReader = useCallback(() => setOpenReader(false), []);

  return (
    <>
      <nav className="w-full h-16 fixed z-50 top-0 left-0 flex items-center justify-between px-6 bg-special-dark-pink opacity-90 backdrop:blur-sm">
        <div className="flex md:pl-32 items-center gap-3 md:w-1/2">
          <img
            src="/icons/Logo.png"
            alt="Rithual logo"
            className="h-12 w-auto rounded-lg border border-special-light-pink"
          />
        </div>

        <h1 className="md:text-4xl text-3xl relative bottom-1 font-bold tracking-wide text-white drop-shadow-md">
          (૨¡Ƭષαℓ
        </h1>

        {/* Only Desktop version */}
        <div className="md:w-1/2 flex">
          <div className="md:flex hidden gap-8 items-center text-lg ml-auto">
            {[
              { key: "home", href: "#home" },
              { key: "characters", href: "#character-section" },
              { key: "chapters", href: "#chapter-section" },
              { key: "readNow", onClick: () => readerInProduction() },
            ].map((item) =>
              "href" in item ? (
                <a
                  key={item.key}
                  href={item.href}
                  className="relative transition-transform hover:scale-110 group"
                >
                  {t(item.key)}
                  <div className="absolute bottom-0 left-0 w-0 h-1 transition-all duration-300 ease-in-out bg-white rounded-full opacity-70 group-hover:w-full"></div>
                </a>
              ) : (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  className="relative transition-transform hover:scale-110 group"
                >
                  {t(item.key)}
                  <div className="absolute bottom-0 left-0 w-0 h-1 transition-all duration-300 ease-in-out bg-white rounded-full opacity-70 group-hover:w-full"></div>
                </button>
              ),
            )}
          </div>
          <div className="ml-6 hidden md:block">
            <LanguageSwitcher />
          </div>
          {/* ----------------- */}

          <div className="md:hidden">
            <MobileNav onReadNowClick={readerInProduction} />
          </div>
        </div>

        {/* Glow at the bottom */}
        <div className="absolute -bottom-[1.4rem] left-0 right-0 h-6 bg-linear-to-b from-[#622c47] to-transparent"></div>
      </nav>

      {/* Modal */}
      <ReaderModal open={openReader} onClose={closeReader} />
    </>
  );
}
