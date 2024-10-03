import { ReactNode } from "react";

interface HeroProps {
  children: ReactNode;
}

export default function Hero({ children }: HeroProps) {
  return (
    <div className="bg-gray-100 p-8 rounded-lg shadow-lg mb-6">{children}</div>
  );
}
