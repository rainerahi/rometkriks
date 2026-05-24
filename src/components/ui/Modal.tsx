"use client";

import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import Portal from "@/components/ui/Portal";
import { cls } from "@/lib/utils";

interface ModalProps {
  trigger: ReactNode;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

const Modal = ({ trigger, title, description, children, className = "" }: ModalProps) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  return (
    <>
      <div onClick={() => setIsOpen(true)} className="contents">{trigger}</div>
      <AnimatePresence>
        {isOpen && (
          <Portal>
            <div className="fixed inset-0 z-9999 flex items-center justify-center">
              <motion.div
                className="absolute inset-0 bg-background/30 backdrop-blur-[1px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
              />
              <motion.div
                className={cls("relative w-content-width md:max-w-xl card rounded p-3 xl:p-4 2xl:p-5", className)}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              >
                <div className="flex items-center justify-between gap-3 xl:gap-4 2xl:gap-5 mb-3 xl:mb-4 2xl:mb-5">
                  <div className="min-w-0">
                    <h2 className="text-lg font-medium text-foreground truncate">{title}</h2>
                    {description && <p className="text-sm text-foreground truncate">{description}</p>}
                  </div>
                  <button onClick={() => setIsOpen(false)} className="cursor-pointer">
                    <X className="h-(--text-lg)" />
                  </button>
                </div>
                <div className="w-full h-px bg-foreground/10 mb-3 xl:mb-4 2xl:mb-5" />
                {children}
              </motion.div>
            </div>
          </Portal>
        )}
      </AnimatePresence>
    </>
  );
};

export default Modal;
