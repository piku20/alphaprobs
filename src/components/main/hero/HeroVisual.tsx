"use client";

import { motion } from "framer-motion";
import { FC } from "react";

interface Props{
    src: string;
}

const HeroVisual:FC<Props> = ({ 
    src 
}) =>  {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7 }}
      className="relative"
    >
      {/* Soft glow */}
      <div className="
        absolute inset-0 
        bg-gradient-to-br from-indigo-400/20 to-violet-500/20 
        blur-2xl rounded-3xl
        dark:from-indigo-700/10 dark:to-violet-700/10
      " />

      {/* Image container */}
      <div className="
        relative rounded-3xl 
        border border-slate-200 dark:border-slate-700 
        shadow-2xl p-6 
        bg-white dark:bg-slate-900
      ">
        <img src={src} alt="Hero Visual" className="rounded-xl w-full" />
      </div>
    </motion.div>
  );
}

export default HeroVisual;