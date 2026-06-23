import { useEffect, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { Button } from "../../shared/components/ui/button";

export default function Welcome({
  isParasiteVisible,
}: {
  isParasiteVisible: boolean;
}) {
  const { t } = useTranslation();
  const laughBase = "HA";
  const finalLaugh =
    "HAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHA";
  const [laughText, setLaughText] = useState(laughBase);

  useEffect(() => {
    if (!isParasiteVisible) {
      setLaughText(laughBase);
      return;
    }

    setLaughText(laughBase);

    const laughInterval = window.setInterval(() => {
      setLaughText((previous) => {
        if (previous.length >= finalLaugh.length) {
          return previous;
        }

        const next = `${previous}${laughBase}`;
        return next.length > finalLaugh.length ? finalLaugh : next;
      });
    }, 20);

    return () => {
      window.clearInterval(laughInterval);
    };
  }, [finalLaugh, isParasiteVisible, laughBase]);

  const titleText = isParasiteVisible ? (
    t("parasiteTitle")
  ) : (
    <>
      {t("welcomeTitle")} <br />{" "}
      <span className="text-5xl md:text-6xl">(૨¡Ƭષαℓ</span>
    </>
  );
  const parasiteDescription = t("parasiteDescription");

  const ctaText = isParasiteVisible ? t("parasiteButton") : t("welcomeButton");

  return (
    <section className="items-center justify-around flex flex-col md:w-1/2 w-full h-full">
      <h1 className="text-pink-200 text-center md:leading-16 text-4xl md:text-6xl font-semibold">
        {titleText}
      </h1>

      <div className="md:px-20 px-5 text-center text-xl">
        {isParasiteVisible ? (
          <p className="bg-black/50 rounded-2xl p-5 text-base md:text-xl font-dialeto-ancestral text-red-200">
            {parasiteDescription}
          </p>
        ) : (
          <p className="bg-black/50 leading-6 md:leading-7 text-lg md:text-xl rounded-2xl p-5">
            <Trans
              i18nKey="welcomeMainText"
              components={{
                singer: (
                  <span
                    className="text-blue-300 font-semibold"
                    style={{ textShadow: "0 0 10px var(--singer-glow)" }}
                  />
                ),
                aika: (
                  <span
                    className="text-pink-300 font-semibold"
                    style={{ textShadow: "0 0 10px var(--aika-glow)" }}
                  />
                ),
                san: (
                  <span
                    className="text-orange-300 font-semibold"
                    style={{ textShadow: "0 0 10px var(--san-glow)" }}
                  />
                ),
                madger: (
                  <span
                    className="text-green-300 font-semibold"
                    style={{ textShadow: "0 0 10px var(--madger-glow)" }}
                  />
                ),
              }}
            />
          </p>
        )}
      </div>

      <div className="w-full items-center flex flex-col">
        {isParasiteVisible ? (
          <h3 className="text-red-500 text-xl font-semibold tracking-widest text-shadow-lg">
            {laughText}
          </h3>
        ) : (
          <h3 className="text-pink-200 text-xl font-semibold text-shadow-lg">
            {t("welcomeUniverse")}
          </h3>
        )}

        <Button variant="outline" size="xl" className="mt-5 hidden md:block">
          <a href="#chapter-section">{ctaText}</a>
        </Button>

        <Button size="xl" className="mt-5 md:hidden block">
          <a href="#chapter-section">{ctaText}</a>
        </Button>
      </div>
    </section>
  );
}
