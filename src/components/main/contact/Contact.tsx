"use client";

import { Card, CardHeader, CardContent } from "@ui/card";
import { Input } from "@ui/input";
import { Textarea } from "@ui/textarea";
import { Button } from "@ui/button";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "../animation";
import { FC } from "react";
import ContactFormCard from "./ContactFormCard";
import ContactInfoCard from "./ContactInfoCard";


const Contact = () => {
  const contactDetails = [
    { label: "Email", value: "hello@alphapro.example" },
    { label: "Phone", value: "+1 (555) 123-4567" },
    { label: "Address", value: "123 Business Rd, Suite 400" },
  ];

  return (
    <section id="contact" className="py-16 sm:py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-20 w-96 h-96 bg-indigo-500/20 dark:bg-indigo-700/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-violet-500/20 dark:bg-violet-700/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-extrabold text-card-foreground tracking-tight"
          >
            Contact Us
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="mt-2 text-muted-foreground"
          >
            Ready to start? Book a consultation or send us a message.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            <ContactInfoCard title="Reach Us" details={contactDetails} />
            <ContactFormCard title="Send a Message" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
