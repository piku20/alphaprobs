import { ReactNode } from "react";

interface PortfolioItem {
  title: string;
  description: string;
  image?: ReactNode;
}

const portfolioData: PortfolioItem[] = [
  { title: "Project 1", description: "Short summary of scope and impact." },
  { title: "Project 2", description: "Short summary of scope and impact." },
  { title: "Project 3", description: "Short summary of scope and impact." },
  { title: "Project 4", description: "Short summary of scope and impact." },
  { title: "Project 5", description: "Short summary of scope and impact." },
  { title: "Project 6", description: "Short summary of scope and impact." },
];

export default portfolioData;