import { ReactNode, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface HeroProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  backgroundImage?: string;
}

export default function Hero({
  children,
  className,
  backgroundImage,
  ...rest
}: HeroProps) {
  return (
    <div
      {...rest}
      style={
        backgroundImage
          ? {
              backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0)), url(${backgroundImage})`,
            }
          : {}
      }
      className={cn("px-16 pb-4", className)}
    >
      {children}
    </div>
  );
}
