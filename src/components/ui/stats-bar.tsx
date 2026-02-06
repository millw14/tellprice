"use client";

import { TrendingUp, Activity, PieChart } from "lucide-react";

interface StatsBarProps {
    marketCap: number;
    volume24h: number;
    btcDominance: number;
    marketCapChange?: number;
}

export function StatsBar({
    marketCap,
    volume24h,
    btcDominance,
    marketCapChange = 0,
}: StatsBarProps) {
    const formatNumber = (num: number) => {
        if (num >= 1e12) {
            return `$${(num / 1e12).toFixed(2)}T`;
        } else if (num >= 1e9) {
            return `$${(num / 1e9).toFixed(2)}B`;
        } else if (num >= 1e6) {
            return `$${(num / 1e6).toFixed(2)}M`;
        }
        return `$${num.toLocaleString()}`;
    };

    const isPositive = marketCapChange >= 0;

    return (
        <div className="flex flex-wrap items-center gap-6 bg-gradient-to-r from-slate-900/80 via-slate-800/50 to-slate-900/80 border border-white/10 rounded-2xl px-6 py-4">
            {/* Market Cap */}
            <div className="flex items-center gap-3">
                <div className="p-2 bg-[#d4af37]/10 rounded-lg">
                    <TrendingUp className="w-4 h-4 text-[#d4af37]" />
                </div>
                <div>
                    <p className="text-xs text-white/50 uppercase tracking-wider">Market Cap</p>
                    <div className="flex items-center gap-2">
                        <span className="text-white font-semibold">{formatNumber(marketCap)}</span>
                        <span
                            className={`text-xs ${isPositive ? "text-emerald-400" : "text-red-400"
                                }`}
                        >
                            {isPositive ? "+" : ""}
                            {marketCapChange.toFixed(2)}%
                        </span>
                    </div>
                </div>
            </div>

            <div className="w-px h-10 bg-white/10" />

            {/* 24h Volume */}
            <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500/10 rounded-lg">
                    <Activity className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                    <p className="text-xs text-white/50 uppercase tracking-wider">24h Volume</p>
                    <span className="text-white font-semibold">{formatNumber(volume24h)}</span>
                </div>
            </div>

            <div className="w-px h-10 bg-white/10" />

            {/* BTC Dominance */}
            <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-500/10 rounded-lg">
                    <PieChart className="w-4 h-4 text-orange-400" />
                </div>
                <div>
                    <p className="text-xs text-white/50 uppercase tracking-wider">BTC Dominance</p>
                    <span className="text-white font-semibold">{btcDominance.toFixed(1)}%</span>
                </div>
            </div>
        </div>
    );
}
