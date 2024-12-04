import { ReactNode, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface HeroProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * The content of the hero.
   */
  children?: ReactNode;
  /**
   * Additional classes to apply to the hero.
   */
  className?: string;
  /**
   * The background image of the hero.
   */
  backgroundImage?: string;
}

/**
 * Hero component to display a hero section.
 */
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
          ? { backgroundImage: `url(${backgroundImage})` }
          : undefined
      }
      className={cn("px-6 pb-4", className)}
    >
      {children}
    </div>
  );
}
