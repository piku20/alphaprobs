"use client";

import { motion } from "framer-motion";
import { navLinks } from "./nav-links";

const DesktopNav = () => {
  return (
    <div className="hidden md:flex items-center gap-6">
      {navLinks.map(({ label, href }) => (
        <motion.a
          key={label}
          href={href}
          whileHover={{ opacity: 1, y: -2 }}
          className="text-sm text-foreground/80 hover:text-primary transition"
        >
          {label}
        </motion.a>
      ))}
    </div>
  );
};

export default DesktopNav;