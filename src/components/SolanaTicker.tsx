"use client";

import { motion } from "framer-motion";

const STATS = [
    { label: "TPS", value: "4,329" },
    { label: "BLOCK S", value: "400ms" },
    { label: "TX COST", value: "$0.00025" },
    { label: "VALIDATORS", value: "2,938" },
    { label: "EPOCH", value: "542" },
];

export const SolanaTicker = () => {
    return (
        <div className="w-full bg-solana-green/10 border-y border-solana-green/20 py-3 overflow-hidden">
            <div className="flex whitespace-nowrap gap-16 animate-marquee">
                {[...STATS, ...STATS, ...STATS, ...STATS].map((stat, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm font-mono">
                        <span className="text-solana-green opacity-70">{stat.label}:</span>
                        <span className="text-white font-bold">{stat.value}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
