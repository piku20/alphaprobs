"use client";

import { Card, CardHeader, CardContent } from "@ui/card";
import { Button } from "@ui/button";
import { motion } from "framer-motion";
import { fadeInUp } from "../animation";
import { ArrowRight } from "lucide-react";
import { FC } from "react";

interface Props {
  title: string;
  desc: string;
  text: string;
}

const ServiceCard: FC<Props> = ({ title, desc, text }) => {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      transition={{
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Card className="
        relative overflow-hidden group
        backdrop-blur-xl
        bg-[var(--card)] dark:bg-[var(--card)]
        border border-[var(--border)]
        shadow-xl rounded-2xl
        transition-all duration-300
      ">
        {/* Soft Glow Hover Effect */}
        <div className="
          absolute inset-0 opacity-0 group-hover:opacity-100 
          transition-opacity duration-300 
          bg-gradient-to-br from-white/30 to-transparent dark:from-white/10
        " />

        <CardHeader className="relative z-10">
          <h3 className="text-lg font-semibold text-[var(--card-foreground)]">
            {title}
          </h3>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">
            {desc}
          </p>
        </CardHeader>

        <CardContent className="relative z-10">
          <p className="text-sm text-[var(--card-foreground)] leading-relaxed">
            {text}
          </p>

          <Button className="
            mt-4 w-full px-4 py-2
            bg-card-foreground 
            text-card
            hover:bg-popover dark:hover:bg-popover
            shadow-md hover:shadow-xl transition-all duration-300
            flex items-center justify-center
          ">
            Learn More 
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ServiceCard;