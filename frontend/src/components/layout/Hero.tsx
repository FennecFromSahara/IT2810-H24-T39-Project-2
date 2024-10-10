import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HeroProps {
  children: ReactNode;
  className?: string;
  backgroundImage?: string;
}

export default function Hero({ children, className }: HeroProps) {
  return <div className={cn("px-16 pb-4", className)}>{children}</div>;
}
