import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn("bg-[#0a0a0a] border border-[#222] p-8 md:p-12 transition-colors duration-500 hover:border-white/30 hover:bg-[#111]", className)}>
      {children}
    </div>
  );
}
