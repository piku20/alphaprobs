"use client";

import { motion } from "framer-motion";
import { 
    fadeInUp, 
    staggerContainer 
} from "../animation";
import Glow from "../Glow";
import { resourceData } from "./resourceData";
import ResourceCard from "./ResourceCard";


const Resource = () => {
  return (
    <section id="resources" className="py-16 sm:py-24 relative overflow-hidden">
      {/* Background Glow */}
      <Glow/>

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-card-foreground"
          >
            Resources
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="mt-3 text-muted-foreground max-w-lg"
          >
            Access valuable materials to learn, implement, and scale modern business solutions.
          </motion.p>

          {/* Resource Cards Grid */}
          <motion.div
            variants={fadeInUp}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {resourceData.map((item, idx) => (
              <ResourceCard
                key={idx}
                title={item.title}
                description={item.description}
                icon={item.icon}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resource;