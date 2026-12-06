import React from "react";
import { cn } from "@/lib/utils";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  overlayClassName?: string;
  ariaLabelledBy?: string;
}

export function Modal({
  isOpen,
  onClose,
  children,
  className,
  overlayClassName,
  ariaLabelledBy,
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150",
        overlayClassName
      )}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={ariaLabelledBy}
        className={cn(
          "bg-white rounded-2xl w-full shadow-xl border border-slate-200 overflow-hidden",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}

export default Modal;
