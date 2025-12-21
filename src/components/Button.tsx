import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export const Button = ({ href, children, variant = "primary", className = "" }: ButtonProps) => {
  const baseStyles = "px-8 py-4 rounded-full font-bold transition-all duration-300 text-center inline-block tracking-wide relative overflow-hidden group";

  const variants = {
    primary: "bg-white text-black hover:scale-105 shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)] hover:shadow-[0_0_50px_-10px_rgba(20,241,149,0.5)]",
    secondary: "glass-card text-white hover:text-white hover:border-solana-green/50 hover:bg-white/5",
  };

  return (
    <Link href={href} className={`${baseStyles} ${variants[variant]} ${className}`}>
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-gradient-to-r from-solana-green to-solana-purple opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
      )}
    </Link>
  );
};
