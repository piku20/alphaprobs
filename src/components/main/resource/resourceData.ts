import { ReactNode } from "react";

interface ResourceItem {
  title: string;
  description: string;
  icon?: ReactNode;
}

export const resourceData: ResourceItem[] = [
  { title: "Whitepapers", description: "Guides and industry insights for digital transformation." },
  { title: "Case Studies", description: "Success stories from healthcare, education and more." },
  { title: "Guides", description: "Step-by-step guides to implement modern business solutions." },
  { title: "Templates", description: "Ready-to-use templates for reporting, automation and analytics." },
];