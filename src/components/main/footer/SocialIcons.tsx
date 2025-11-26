import { motion } from "framer-motion";
import { footerData } from "./footerData";
import { SocialIcon } from "react-social-icons";

const SocialIcons = () => (
  <div className="flex items-center gap-3">
    {footerData.socials.map((item, i) => (
        <SocialIcon 
            key={i}
            url={item.url}
            className="dark:grayscale dark:opacity-80 hover:opacity-100 transition"
            style={{ width: 32, height: 32 }}
        />
    ))}
  </div>
);

export default SocialIcons;