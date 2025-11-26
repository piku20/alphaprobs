"use client";

import { 
    Card, 
    CardHeader 
} from "@ui/card";
import { FC, ReactNode } from "react";

interface Props{
    icon: ReactNode;
    label: string;
};

const HeroIndustryCard:FC<Props> = ({ 
    icon, 
    label 
}) => {
  return (
    <Card className="
        bg-white dark:bg-slate-900/60 
        border border-slate-200 dark:border-slate-700 
        backdrop-blur-sm rounded-xl 
        shadow-sm hover:shadow-md transition
    ">
      <CardHeader className="text-sm font-medium flex items-center gap-2 text-slate-700 dark:text-slate-200">
        {icon}
        {label}
      </CardHeader>
    </Card>
  );
}

export default HeroIndustryCard;