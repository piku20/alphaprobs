"use client";

import { motion } from "framer-motion";
import AboutCard from "./AboutCard";
import { 
    ABOUT_HEADING, 
    ABOUT_TEXT, 
    ABOUT_CARDS 
} from "./aboutData";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 }
};

const About = () => {
  return (
    <section id="about" className="relative py-20 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-20 w-96 h-96 bg-indigo-500/20 dark:bg-indigo-700/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-violet-500/20 dark:bg-violet-700/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={container}
          className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center"
        >
          {/* LEFT - TEXT */}
          <motion.div variants={container}>
            <motion.h2
              variants={item}
              className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              {ABOUT_HEADING}
            </motion.h2>

            <motion.p
              variants={item}
              className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed"
            >
              {ABOUT_TEXT}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {ABOUT_CARDS.map((card, i) => (
                <AboutCard key={i} title={card.title} text={card.text} />
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT - IMAGE */}
          <motion.div
            variants={item}
            className="relative flex justify-center"
          >
            <motion.img
              src="/about-illustration.jpg"
              alt="About illustration"
              className="w-full max-w-md rounded-2xl shadow-xl dark:shadow-indigo-800/10"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />

            {/* Small floating glow */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-indigo-500/20 dark:bg-indigo-400/20 rounded-full blur-xl" />
            <div className="absolute -bottom-6 -right-4 w-28 h-28 bg-violet-500/20 dark:bg-violet-400/20 rounded-full blur-xl" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;