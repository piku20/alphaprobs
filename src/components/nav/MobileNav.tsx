"use client";

import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import MobileMenu from "./MobileMenu";
import useMediaQuery from "@hooks/use-media-query";

const MobileNav = () => {

  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="md:hidden p-2 rounded-lg hover:bg-foreground/10 dark:hover:bg-white/10 transition"
      >
        <Menu className="h-6 w-6" />
      </button>

      {open && (
        <MobileMenu 
          open={open} 
          setOpen={setOpen}
        />
      )}
    </>
  );
};

export default MobileNav;