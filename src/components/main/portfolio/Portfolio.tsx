"use client";

import { Card, CardContent } from "@ui/card";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../animation";
import { FC, ReactNode } from "react";
import portfolioData from "./portfolioData";
import PortfolioCard from "./PortfolioCard";


const Portfolio = () => {
  return (
    <section id="portfolio" className="py-16 sm:py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-20 w-96 h-96 bg-indigo-500/20 dark:bg-indigo-700/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-violet-500/20 dark:bg-violet-700/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-[var(--card-foreground)]"
          >
            Portfolio
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="mt-3 text-[var(--muted-foreground)] max-w-xl"
          >
            Selected projects showcasing our work across industries.
          </motion.p>

          {/* Grid */}
          <motion.div
            variants={fadeInUp}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {portfolioData.map((item, idx) => (
              <PortfolioCard
                key={idx}
                title={item.title}
                description={item.description}
                image={item.image}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;