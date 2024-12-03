import { ReactNode, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import "./hero.css";

interface HeroProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * The content of the hero.
   */
  children: ReactNode;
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
          ? ({
              "--hero-bg-image": `url(${backgroundImage})`, // Set variable in hero.css
            } as React.CSSProperties)
          : undefined
      }
      className={cn(
        "px-6 pb-4",
        backgroundImage && "hero-gradient", // Add gradient class if backgroundImage is set
        className,
      )}
    >
      {children}
    </div>
  );
}
