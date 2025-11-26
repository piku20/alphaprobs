import { Card, CardContent } from "@ui/card";
import { motion } from "framer-motion";
import { ReactNode, FC } from "react";
import { fadeInUp } from "../animation";

interface PortfolioCardProps {
  title: string;
  description: string;
  image?: ReactNode; // optional image or placeholder
}

const PortfolioCard: FC<PortfolioCardProps> = ({ title, description, image }) => {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 180 }}
      className="group"
    >
      <Card className="
        relative overflow-hidden
        backdrop-blur-xl bg-[var(--card)] dark:bg-[var(--card)]/80
        border border-[var(--border)] dark:border-[var(--border)]
        shadow-lg hover:shadow-2xl rounded-2xl
        transition-all duration-300
      ">
        {/* Glow on hover */}
        <div className="
          absolute inset-0 opacity-0 group-hover:opacity-50
          transition-opacity duration-500
          bg-gradient-to-br from-white/20 to-transparent
          dark:from-white/10
        " />

        <div className="rounded-t-2xl overflow-hidden">
          {image ?? (
            <div className="aspect-[4/3] bg-gradient-to-br from-indigo-50 to-cyan-50 dark:from-indigo-900 dark:to-cyan-800" />
          )}
        </div>

        <CardContent className="relative z-10">
          <h3 className="text-lg font-semibold text-[var(--card-foreground)]">{title}</h3>
          <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mt-1">
            {description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PortfolioCard;