import Link from "next/link";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: ReactNode;
}

export function CTAButton({ href, children, variant = "primary", size = "md", className, icon }: CTAButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-none transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:pointer-events-none uppercase tracking-widest text-xs";
  
  const variants = {
    primary: "bg-white text-black hover:bg-gray-200 hover:scale-[1.02] active:scale-[0.98]",
    secondary: "bg-[#111] text-white hover:bg-[#222] border border-[#222] hover:border-white transition-colors",
    outline: "border border-[#333] text-white hover:bg-white hover:text-black",
  };

  const sizes = {
    sm: "h-10 px-6",
    md: "h-12 px-8",
    lg: "h-16 px-12 text-sm",
  };

  return (
    <Link href={href} className={cn(baseStyles, variants[variant], sizes[size], className)}>
      {children}
      {icon && <span className="ml-3">{icon}</span>}
    </Link>
  );
}
