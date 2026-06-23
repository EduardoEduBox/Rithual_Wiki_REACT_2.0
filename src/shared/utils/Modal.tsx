import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
};

export default function Modal({
  open,
  onClose,
  children,
  className,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    // bloqueia scroll do body
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-1000 flex items-center justify-center"
      aria-modal="true"
      role="dialog"
      onMouseDown={onClose} // clique fora fecha
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" />
      {/* Card (stopPropagation p/ não fechar ao clicar dentro) */}
      <div
        onMouseDown={(e) => e.stopPropagation()}
        className={`relative w-[min(30vw,720px)] mx-auto rounded-lg p-6 sm:p-8
             bg-black/80 backdrop-blur-xl
             shadow-[0_20px_60px_rgba(0,0,0,.45)]
             animate-in fade-in zoom-in duration-200 ${className || ""}`}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
