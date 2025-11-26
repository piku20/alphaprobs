"use client";

import { 
    Card, 
    CardHeader, 
    CardContent 
} from "@ui/card";
import { FC } from "react";

interface Props{
    title:string;
    text:string;
}

const AboutCard:FC<Props> = ({ 
    title, 
    text 
}) => {
  return (
    <Card 
        className="
        bg-white dark:bg-black 
        border border-slate-200 dark:border-slate-800
        shadow-[0px_4px_20px_rgba(0,0,0,0.04)] 
        dark:shadow-[0px_4px_20px_rgba(0,0,0,0.25)]
        hover:shadow-lg transition-all duration-300
        rounded-2xl
    ">
    <CardHeader className="text-base font-semibold text-black dark:text-white">
        {title}
    </CardHeader>
    <CardContent className="text-slate-600 dark:text-slate-300 text-sm">
        {text}
    </CardContent>
    </Card>

  );
};

export default AboutCard;