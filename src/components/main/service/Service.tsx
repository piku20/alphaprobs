"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "../animation";
import ServiceCard from "./ServiceCard";
import { services } from "./serviceData";
import Glow from "../Glow";

const Service = () => {
  return (
    <section id="services" className="py-16 sm:py-24 relative">

      {/* Background Glow */}
      <Glow/>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Services
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="mt-2 text-slate-600 dark:text-slate-300 max-w-xl"
          >
            Tailored services to match your unique needs — designed with precision, clarity, and modern UI standards.
          </motion.p>

          {/* GRID */}
          <motion.div
            variants={fadeInUp}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((s, i) => (
              <ServiceCard
                key={i}
                title={s.title}
                desc={s.desc}
                text="Detailed explanation, case studies, and deliverables tailored for this service."
              />
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Service;