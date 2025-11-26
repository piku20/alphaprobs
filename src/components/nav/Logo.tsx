"use client";

import { motion } from "framer-motion";
import { logoData } from "./logoData";


const Logo = () => {
  return (
    <a
      href={logoData.href}
      className="flex items-center gap-3 group select-none"
    >
      {/* Logo Icon */}
      <motion.div
        whileHover={{ rotate: 8, scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`
          w-10 h-10 rounded-xl
          bg-linear-to-br ${logoData.gradient} 
          shadow-lg flex items-center justify-center 
          text-white font-bold 
          transition-all duration-300
        `}
      >
        {logoData.short}
      </motion.div>

      {/* Logo Text */}
      <div className="hidden sm:block leading-tight">
        <motion.div
          layout
          className="font-semibold text-foreground group-hover:text-primary transition-colors"
        >
          {logoData.name}
        </motion.div>

        <div className="text-xs text-muted-foreground">
          {logoData.tagline}
        </div>
      </div>
    </a>
  );
};

export default Logo;