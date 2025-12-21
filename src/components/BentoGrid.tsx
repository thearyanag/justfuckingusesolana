"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Zap, Shield, Globe, Box } from "lucide-react";

export const BentoGrid = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto px-6">
            <BentoCard
                title="Fast"
                subtitle="400ms Block Times"
                className="md:col-span-2 bg-gradient-to-br from-solana-purple/20 to-transparent"
                icon={<Zap className="w-6 h-6 text-solana-green" />}
            >
                <div className="text-gray-400 text-sm mt-4 leading-relaxed">
                    The network is modeled after a global clock. Transactions are timestamped and confirmed in sub-second times, making it the fastest blockchain in the world.
                </div>
            </BentoCard>

            <BentoCard
                title="Scalable"
                subtitle="65,000+ TPS"
                className="bg-solana-card"
                icon={<ArrowUpRight className="w-6 h-6 text-solana-purple" />}
            >
                <div className="text-gray-400 text-sm mt-4">
                    Turbine block propagation protocol allows the network to scale with Moore's Law.
                </div>
            </BentoCard>

            <BentoCard
                title="Decentralized"
                subtitle="3,000+ Validators"
                className="bg-solana-card"
                icon={<Globe className="w-6 h-6 text-blue-400" />}
            >
                <div className="text-gray-400 text-sm mt-4">
                    Nakamoto coefficient of 30+. One of the most censorship-resistant networks.
                </div>
            </BentoCard>

            <BentoCard
                title="Secure"
                subtitle="Rust & Sealevel"
                className="md:col-span-2 bg-gradient-to-tl from-solana-green/10 to-transparent"
                icon={<Shield className="w-6 h-6 text-white" />}
            >
                <div className="text-gray-400 text-sm mt-4 leading-relaxed">
                    Memory-safe programs written in Rust/C/C++. Parallel smart contract execution via the Sealevel runtime ensures safety without sacrificing speed.
                </div>
            </BentoCard>
        </div>
    );
};

const BentoCard = ({ title, subtitle, className, children, icon }: any) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className={cn("p-8 rounded-3xl border border-white/5 glass-card flex flex-col justify-between h-full min-h-[240px]", className)}
        >
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-3xl font-bold text-white tracking-tight">{title}</h3>
                    <p className="text-solana-green font-mono text-sm uppercase mt-1 tracking-wider">{subtitle}</p>
                </div>
                <div className="p-3 rounded-full bg-white/5 border border-white/5">{icon}</div>
            </div>
            {children}
        </motion.div>
    )
}
