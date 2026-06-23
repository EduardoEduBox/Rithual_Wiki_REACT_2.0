import { useTranslation } from "react-i18next";

export default function BottomText() {
  const { t } = useTranslation();

  return (
    <footer className="fixed bottom-0 z-50 flex items-center justify-center w-full h-8 pb-3 text-lg lg:text-2xl text-shadow-darker bg-gradient-to-b from-transparent to-gray-950">
      <p>
        <strong className="text-pink-300 text-glow-pink">(૨¡Ƭષαℓ</strong>,{" "}
        {t("bottomText")}
        <a href="https://www.instagram.com/eduardobarbosacad/"> EduBox</a>.
      </p>
    </footer>
  );
}
