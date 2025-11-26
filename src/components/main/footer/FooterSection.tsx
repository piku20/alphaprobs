import { 
    FC, 
    ReactNode 
} from "react";

interface Props{ 
    title: string; 
    children: ReactNode;
}

const FooterSection: FC<Props> = ({
  title,
  children,
}) => (
  <div>
    <div className="font-semibold text-foreground">{title}</div>
    <div className="mt-2 text-sm text-muted-foreground">{children}</div>
  </div>
);

export default FooterSection;