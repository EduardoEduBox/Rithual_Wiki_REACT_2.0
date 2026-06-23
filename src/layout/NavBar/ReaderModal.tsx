import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "../../shared/components/ui/button";
import Modal from "../../shared/utils/Modal";
import { useTranslation } from "react-i18next";

export function ReaderModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (open) {
      setIsClosing(false);
    }
  }, [open]);

  const handleCloseWithAnimation = () => {
    setIsClosing(true);
    window.setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 220);
  };
  const previewImages = [
    "/layout/navBar/readerPreview/preview1.png",
    "/layout/navBar/readerPreview/preview2.png",
    "/layout/navBar/readerPreview/preview3.png",
    "/layout/navBar/readerPreview/preview4.png",
  ];

  const floatingCards = [
    {
      src: previewImages[0],
      alt: "Reader preview 1",
      wrapperClass:
        "absolute left-0 top-4 z-20 -rotate-8 transition-transform duration-300 hover:-translate-y-1 hover:-rotate-12 md:-left-8 md:top-2 md:-rotate-12 md:hover:-rotate-16",
      frameClass: "w-22 sm:w-28",
    },
    {
      src: previewImages[1],
      alt: "Reader preview 2",
      wrapperClass:
        "absolute left-[23%] -top-1 z-30 -rotate-4 transition-transform duration-300 hover:-translate-y-1 hover:-rotate-8 md:left-[20%] md:-top-8 md:-rotate-6 md:hover:-rotate-10",
      frameClass: "w-24 sm:w-30",
    },
    {
      src: previewImages[2],
      alt: "Reader preview 3",
      wrapperClass:
        "absolute right-[23%] -top-1 z-30 rotate-4 transition-transform duration-300 hover:-translate-y-1 hover:rotate-8 md:right-[20%] md:-top-8 md:rotate-6 md:hover:rotate-10",
      frameClass: "w-24 sm:w-30",
    },
    {
      src: previewImages[3],
      alt: "Reader preview 4",
      wrapperClass:
        "absolute right-0 top-4 z-20 rotate-8 transition-transform duration-300 hover:-translate-y-1 hover:rotate-12 md:-right-8 md:top-2 md:rotate-12 md:hover:rotate-16",
      frameClass: "w-22 sm:w-28",
    },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      className="w-[94vw]! max-w-[94vw]! rounded-3xl p-4! pt-5! md:w-[min(30vw,720px)]! md:max-w-none rounded-t-[50rem] md:rounded-b-lg md:p-6! md:pt-8!"
    >
      <motion.div
        initial={{ opacity: 1, y: 0, scale: 1 }}
        animate={
          isClosing
            ? { opacity: 0, y: 8, scale: 0.98 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <div className="relative -mt-2 mb-8 h-52 w-full overflow-visible sm:h-60">
          {floatingCards.map((card) => (
            <div key={card.src} className={card.wrapperClass}>
              <div
                className={`${card.frameClass} overflow-hidden rounded-md shadow-[0_16px_36px_rgba(0,0,0,2.5)]`}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Título + texto */}
        <div className="space-y-3 px-1 text-center sm:px-2">
          <h2 className="text-2xl font-semibold text-special-light-pink drop-shadow md:text-3xl">
            {t("readerTitle")}
          </h2>

          <p className="text-base leading-relaxed text-white/90 sm:text-lg">
            {t("readerText")}
          </p>
        </div>

        {/* Ações centralizadas */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 md:mt-7 md:gap-3">
          <Button size={"lg"}>
            <a
              href={t("readerLinkText")}
              target="_blank"
              rel="noreferrer"
              className="h-full w-full"
            >
              Tapas.io
            </a>
          </Button>

          <Button
            onClick={handleCloseWithAnimation}
            variant={"secondary"}
            className="bg-zinc-800 text-white"
            size={"lg"}
          >
            Ok
          </Button>
        </div>
      </motion.div>
    </Modal>
  );
}
