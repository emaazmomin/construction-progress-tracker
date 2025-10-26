import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface CollapsibleProps {
  isOpen: boolean;
  children: ReactNode;
  duration?: number;
}
export default function DropDown({
  isOpen,
  children,
  duration = 0.3,
}: CollapsibleProps) {
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0, y: -10 }}
          animate={{ height: "auto", opacity: 1, y: 0 }}
          exit={{ height: 0, opacity: 0, y: -10 }}
          transition={{ duration, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
