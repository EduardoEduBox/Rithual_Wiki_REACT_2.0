import Modal from "../../shared/utils/Modal";
import { useTranslation } from "react-i18next";

export function ReaderModal({
  open,
  onClose,
  imageSrc = "/bg/modal/singerBg.png",
}: {
  open: boolean;
  onClose: () => void;
  imageSrc?: string;
}) {
  const { t } = useTranslation();

  return (
    <Modal open={open} onClose={onClose}>
      {/* Avatar circular com aro pink e leve brilho */}
      <div className="flex w-full justify-center -mt-4 mb-6">
        <div className="relative">
          <div className="w-full from-zinc-800 to-zinc-900 p-[3px]">
            <div className="relative h-full w-full bg-zinc-900/60 backdrop-blur overflow-hidden">
              <img
                src={imageSrc}
                alt="Preview"
                className="block h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_45%,rgba(0,0,0,0.8)_75%,rgba(0,0,0,1)_100%)]" />
            </div>
          </div>
        </div>
      </div>

      {/* Título + texto (frosted card já dá o vidro) */}
      <div className="space-y-3 text-center px-1 sm:px-2">
        <h2 className="text-2xl sm:text-3xl font-semibold text-special-light-pink drop-shadow">
          {t("readerTitle")}
        </h2>

        <p className="text-base sm:text-lg text-white/90 leading-relaxed">
          {t("readerText")}
        </p>
      </div>

      {/* Ações centralizadas */}
      <div className="mt-7 flex items-center justify-center gap-3">
        <a
          href={t("readerLinkText")}
          target="_blank"
          rel="noreferrer"
          className="px-5 py-2.5 rounded-lg
                     bg-special-dark-pink/90 hover:bg-special-dark-pink
                     text-neutral-50 font-medium
                     ring-1 ring-white/10 shadow-sm
                     transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-special-light-pink/70"
        >
          Tapas.io
        </a>

        <button
          onClick={onClose}
          className="px-5 py-2.5 rounded-lg
                     bg-white/10 hover:bg-white/15
                     text-white/90 font-medium
                     ring-1 ring-white/15 shadow-sm
                     transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          Ok
        </button>
      </div>
    </Modal>
  );
}
