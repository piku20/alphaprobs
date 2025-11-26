import { Card, CardHeader, CardContent } from "@ui/card";
import { motion } from "framer-motion";
import { FC } from "react";
import { fadeInUp } from "../animation";

interface ContactInfoCardProps {
  title: string;
  details: { label: string; value: string }[];
}

const ContactInfoCard: FC<ContactInfoCardProps> = ({ title, details }) => {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 180 }}
    >
      <Card className="relative overflow-hidden backdrop-blur-xl bg-(--card)/70 dark:bg-(--card)/50 border border-border dark:border-border shadow-lg rounded-2xl transition-all duration-300">
        <CardHeader className="text-lg font-semibold text-card-foreground">
          {title}
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          {details.map((d, idx) => (
            <div key={idx}>
              <strong>{d.label}:</strong> {d.value}
            </div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ContactInfoCard;