"use client";

import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import { ThemeToggle } from "../theme-toggle";
import { Button } from "../ui/button";
import useMediaQuery from "@hooks/use-media-query";

const Nav = () => {
  
  const isPhone = useMediaQuery("(max-width: 768px)");
  
  return (
    <nav
      className="
        flex items-center justify-between h-16
        px-4 md:px-8
        border-b border-black/5 dark:border-white/10
        shadow-sm dark:shadow-[0_4px_20px_rgba(255,255,255,0.05)]
        bg-white/70 dark:bg-slate-900/40
        backdrop-blur-xl
        sticky top-0 z-50
      "
    >
      <Logo />
      <DesktopNav />

      <div className="flex items-center gap-3">
        <div className="hidden sm:block">
          <ThemeToggle />
        </div>
        <a href="#contact" className="hidden sm:block">
          <Button size="sm">Get in touch</Button>
        </a>

        {isPhone && (
          <MobileNav />
        )}
      </div>
    </nav>
  );
};

export default Nav;