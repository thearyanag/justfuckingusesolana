"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "./Button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
                scrolled ? "bg-black/80 backdrop-blur-md border-white/5 py-3" : "bg-transparent py-6"
            )}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="group flex items-center gap-2">
                    <div className="font-bold text-xl tracking-tighter uppercase text-white group-hover:text-solana-green transition-colors">
                        Solana
                    </div>
                </Link>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
                    <Link href="https://solana.com/learn" className="hover:text-white transition-colors">Learn</Link>
                    <Link href="https://solana.com/developers" className="hover:text-white transition-colors">Developers</Link>
                    <Link href="https://solana.com/solutions" className="hover:text-white transition-colors">Solutions</Link>
                    <Link href="https://solana.com/network" className="hover:text-white transition-colors">Network</Link>
                    <Link href="https://solana.com/community" className="hover:text-white transition-colors">Community</Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Button href="https://solana.com/docs" variant="secondary" className="hidden sm:inline-flex px-4 py-2 text-xs !bg-white/5 !border-white/10 hover:!bg-white/10">
                        Documentation
                    </Button>
                    <Button href="https://solana.com/ecosystem" variant="primary" className="px-5 py-2 text-xs uppercase tracking-wider">
                        Build
                    </Button>
                </div>
            </div>
        </motion.header>
    );
};
