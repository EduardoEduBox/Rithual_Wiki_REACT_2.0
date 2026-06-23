import { AnimatePresence, motion } from "framer-motion";
import type { Chapter } from "./types";

type ChapterTooltipProps = {
  chapter: Chapter | null;
  x: number;
  y: number;
};

export default function ChapterTooltip({ chapter, x, y }: ChapterTooltipProps) {
  return (
    <AnimatePresence>
      {chapter && (
        <motion.div
          key={chapter.id}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="pointer-events-none fixed z-120 w-130 overflow-hidden rounded-2xl border border-white/15 bg-black/95 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
          style={{
            left: x,
            top: y,
          }}
        >
          <div className="flex h-80">
            <div className="w-[45%] overflow-hidden">
              <img
                src={chapter.preview}
                alt={chapter.title}
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="flex w-[55%] flex-col px-5 py-4 text-center text-white/90">
              <h3 className="mb-3 text-2xl font-bold text-pink-200">
                {chapter.title}
              </h3>
              <div className="mb-3 h-px w-full bg-white/20" />
              <p className="line-clamp-8 text-base leading-6">
                {chapter.description}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
