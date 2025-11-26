"use client";

import { Button } from "@ui/button";
import { motion } from "framer-motion";
import HeroIndustryCard from "./HeroIndustryCard";
import HeroVisual from "./HeroVisual";

import { heroContent } from "./heroData";

// Animation objects
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
};
const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0 }
};

const Hero = () => {
  const {
    heading,
    highlight,
    paragraph,
    ctaPrimary,
    ctaSecondary,
    ctaSecondaryHref,
    industries,
    image
  } = heroContent;

  return (
    <section className="relative overflow-hidden">

      {/* Background glows */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-indigo-500/20 dark:bg-indigo-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500/20 dark:bg-violet-700/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT */}
          <motion.div
            initial="hidden"
            whileInView="show"
            variants={container}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >

            <motion.h1
              variants={item}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight 
                         text-slate-900 dark:text-white"
            >
              {heading.replace(highlight, "")}
              <span className="text-indigo-600 dark:text-indigo-400">{highlight}</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 text-slate-600 dark:text-slate-300 max-w-xl text-lg"
            >
              {paragraph}
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" className="px-6">{ctaPrimary}</Button>

              <a
                href={ctaSecondaryHref}
                className="text-sm font-medium underline underline-offset-4 
                           text-slate-700 dark:text-slate-300 
                           hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                {ctaSecondary}
              </a>
            </motion.div>

            {/* INDUSTRY CARDS */}
            <motion.div
              variants={item}
              className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {industries.map((item, i) => (
                <HeroIndustryCard 
                  key={i} 
                  icon={item.icon} 
                  label={item.label} 
                />
              ))}
            </motion.div>

          </motion.div>

          {/* RIGHT VISUAL */}
          <div className="lg:col-span-5">
            <HeroVisual src={image} />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;