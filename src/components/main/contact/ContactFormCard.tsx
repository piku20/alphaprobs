import { Button } from "@ui/button";
import { Card, CardHeader, CardContent } from "@ui/card";
import { Input } from "@ui/input";
import { Textarea } from "@ui/textarea";
import { motion } from "framer-motion";
import { FC } from "react";
import { fadeInUp } from "../animation";

interface ContactFormCardProps {
  title: string;
  onSubmit?: () => void;
}

const ContactFormCard: FC<ContactFormCardProps> = ({ title, onSubmit }) => {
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
        <CardContent>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (onSubmit) onSubmit();
              else alert("Form submitted (stub)");
            }}
          >
            <Input placeholder="Your name" className="bg-input text-foreground" />
            <Input placeholder="Your email" className="bg-input text-foreground" />
            <Textarea placeholder="How can we help?" className="bg-input text-foreground" />
            <div className="flex flex-wrap gap-3">
              <Button type="submit">Send Message</Button>
              <Button variant="ghost">Schedule Call</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ContactFormCard;