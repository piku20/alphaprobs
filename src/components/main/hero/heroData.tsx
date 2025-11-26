// src/components/main/heroData.ts

import { 
  HeartPulse, 
  GraduationCap, 
  Hammer, 
  Building2 
} from "lucide-react";

export const heroContent = {
  heading: `Transforming businesses with intelligent technology`,

  highlight: `intelligent technology`,

  paragraph: `AlphaPRO delivers cloud, automation, software engineering and digital transformation
              solutions for healthcare, education, construction and hospitality industries.`,

  ctaPrimary: "Schedule Consultation",
  ctaSecondary: "Explore services",
  ctaSecondaryHref: "#services",

  image: "/hero-illustration.svg",

  industries: [
    { icon: <HeartPulse size={18} />, label: "Healthcare" },
    { icon: <GraduationCap size={18} />, label: "Education" },
    { icon: <Hammer size={18} />, label: "Construction" },
    { icon: <Building2 size={18} />, label: "Hospitality" },
  ],
};