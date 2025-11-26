"use client";

import { motion } from "framer-motion";
import { Input } from "@ui/input";
import { Button } from "@ui/button";
import { footerData } from "./footerData";
import FooterSection from "./FooterSection";
import SocialIcons from "./SocialIcons";


const Footer = () => {
  return (
    <footer className="relative border-t border-border bg-background/60 backdrop-blur-xl mt-20">
      {/* Glow Orbs */}
      <div className="absolute -top-32 left-10 w-60 h-60 bg-linear-to-br from-primary/20 to-purple-500/20 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-72 h-72 bg-linear-to-br from-blue-500/10 to-primary/20 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Top Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        >
          {/* logo & text */}
          <div className="max-w-lg">
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.08 }}
                className="w-12 h-12 rounded-2xl bg-linear-to-br from-primary to-purple-500 text-white flex items-center justify-center font-bold text-lg shadow-md"
              >
                {footerData.company.logoText}
              </motion.div>

              <div>
                <div className="font-semibold text-foreground">
                  {footerData.company.name}
                </div>
                <div className="text-xs text-muted-foreground">
                  {footerData.company.tagline}
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              {footerData.company.description}
            </p>
          </div>

          {/* socials + copyright */}
          <div className="flex flex-col items-start lg:items-end gap-3">
            <SocialIcons />
            <div className="text-xs text-muted-foreground">
              {footerData.copyright}
            </div>
          </div>
        </motion.div>

        {/* Footer Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm"
        >
          {/* Dynamic link sections */}
          {footerData.links.map((col, idx) => (
            <FooterSection key={idx} title={col.title}>
              <ul className="space-y-1">
                {col.items.map((item, i) => (
                  <li key={i}>
                    <a
                      href={item.href}
                      className="hover:text-foreground transition"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </FooterSection>
          ))}

          {/* Subscribe Section */}
          <FooterSection title={footerData.subscribe.title}>
            <p className="text-muted-foreground text-sm">
              {footerData.subscribe.desc}
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-3 flex max-w-md gap-2"
            >
              <Input
                placeholder="Email address"
                className="bg-input text-foreground"
              />
              <Button>Subscribe</Button>
            </form>
          </FooterSection>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;