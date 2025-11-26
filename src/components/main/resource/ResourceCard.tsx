import { 
    Card, 
    CardHeader, 
    CardContent 
} from "@ui/card";
import { motion } from "framer-motion";
import { 
    ReactNode, 
    FC 
} from "react";
import { fadeInUp } from "../animation";

interface ResourceCardProps {
  title: string;
  description: string;
  icon?: ReactNode; // optional icon
}

const ResourceCard: FC<ResourceCardProps> = ({ 
    title, 
    description, 
    icon 
}) => {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 180 }}
      className="group"
    >
      <Card className="
        relative overflow-hidden 
        backdrop-blur-xl bg-card dark:bg-(--card)/80
        border border-border dark:border-border
        shadow-lg hover:shadow-2xl rounded-2xl
        transition-all duration-300
      ">
        {/* Glow on hover */}
        <div className="
          absolute inset-0 opacity-0 group-hover:opacity-50
          transition-opacity duration-500
          bg-linear-to-br from-white/20 to-transparent
          dark:from-white/10
        " />

        <CardHeader className="relative z-10 flex items-center gap-3">
          {icon && <div className="text-indigo-500 dark:text-indigo-400">{icon}</div>}
          <h3 className="text-lg font-semibold text-card-foreground">{title}</h3>
        </CardHeader>

        <CardContent className="relative z-10 text-muted-foreground text-sm leading-relaxed">
          {description}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ResourceCard;