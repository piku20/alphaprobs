"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative"
    >
      {/* Sun icon – show in light mode */}
      <Sun
        className="h-5 w-5 text-yellow-500 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"
      />

      {/* Moon icon – show in dark mode */}
      <Moon
        className="h-5 w-5 text-white absolute rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"
      />

      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}