// navData.ts
import { 
  Home, 
  Layers, 
  Book, 
  FolderKanban, 
  Phone, 
  Building 
} from "lucide-react";

export const navLinks = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About Us", href: "#about", icon: Building },
  { label: "Services", href: "#services", icon: Layers },
  { label: "Resources", href: "#resources", icon: Book },
  { label: "Portfolio", href: "#portfolio", icon: FolderKanban },
  { label: "Contact", href: "#contact", icon: Phone },
];
