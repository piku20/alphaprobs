"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import { navLinks } from "./nav-links";
import { Button } from "../ui/button";
import { ThemeToggle } from "../theme-toggle";

interface Props {
  open: boolean;
  setOpen: (v: boolean) => void;
}

const MobileMenu = ({ open, setOpen }: Props) => {
  return (
    <motion.div
      key="overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="
        fixed inset-0 z-50 
        bg-black/60 dark:bg-black/70
        backdrop-blur-md
        flex justify-end
      "
      onClick={() => setOpen(false)} // click outside closes the menu
    >
      <motion.div
        key="panel"
        initial={{ x: 300 }}
        animate={{ x: 0 }}
        exit={{ x: 300 }}
        transition={{ type: "spring", stiffness: 140, damping: 20 }}
        className="
          w-72 h-full 
          bg-white dark:bg-slate-900 
          shadow-xl 
          p-6 
          overflow-y-auto
          border-l border-white/20 dark:border-white/10
          flex flex-col gap-6
        "
        onClick={(e) => e.stopPropagation()} // prevents closing when clicking inside
      >
        {/* Close button */}
        <button
          onClick={() => setOpen(false)}
          className="self-end p-2 hover:bg-black/10 dark:hover:bg-white/10 rounded-lg transition"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Navigation items */}
        <div className="space-y-4">
          {navLinks.map(({ label, href, icon: Icon }) => (
            <motion.a
              key={label}
              href={href}
              whileHover={{ x: 4 }}
              onClick={() => setOpen(false)}
              className="
                flex items-center gap-3 
                p-3 rounded-lg 
                bg-slate-100 dark:bg-slate-800 
                hover:bg-slate-200 dark:hover:bg-slate-700
                text-foreground transition
              "
            >
              <Icon size={18} />
              {label}
            </motion.a>
          ))}
        </div>

        {/* Bottom buttons */}
        <div className="mt-auto space-y-3 pb-10">
          <ThemeToggle />
          <Button className="w-full">Get in touch</Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MobileMenu;