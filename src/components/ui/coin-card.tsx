"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { Line, LineChart, ResponsiveContainer } from "recharts";

interface CoinCardProps {
    id: string;
    name: string;
    symbol: string;
    image: string;
    currentPrice: number;
    priceChangePercentage24h: number;
    sparklineData?: number[];
    onClick?: () => void;
}

export function CoinCard({
    id,
    name,
    symbol,
    image,
    currentPrice,
    priceChangePercentage24h,
    sparklineData = [],
    onClick,
}: CoinCardProps) {
    const isPositive = priceChangePercentage24h >= 0;

    const chartData = sparklineData.map((price, index) => ({
        value: price,
        index,
    }));

    const formatPrice = (price: number) => {
        if (price >= 1000) {
            return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        } else if (price >= 1) {
            return `$${price.toFixed(2)}`;
        } else {
            return `$${price.toPrecision(4)}`;
        }
    };

    return (
        <div
            onClick={onClick}
            className="group relative glass-panel p-5 cursor-pointer transition-all duration-300 hover:border-white/20 hover:scale-[1.02]"
        >
            {/* Glow effect on hover */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10">
                {/* Header: Icon, Name, Symbol */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="relative">
                        <img
                            src={image}
                            alt={name}
                            className="w-10 h-10 rounded-full ring-2 ring-white/10 group-hover:ring-white/30 transition-all duration-300"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="text-white font-semibold truncate">{name}</h3>
                        <span className="text-xs text-white/50 uppercase tracking-wider">{symbol}</span>
                    </div>
                    {/* Change indicator */}
                    <div
                        className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${isPositive
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-red-500/20 text-red-400"
                            }`}
                    >
                        {isPositive ? (
                            <TrendingUp className="w-3 h-3" />
                        ) : (
                            <TrendingDown className="w-3 h-3" />
                        )}
                        <span>{Math.abs(priceChangePercentage24h).toFixed(2)}%</span>
                    </div>
                </div>

                {/* Sparkline Chart */}
                {chartData.length > 0 && (
                    <div className="h-16 mb-4 -mx-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke={isPositive ? "#22c55e" : "#ef4444"}
                                    strokeWidth={1.5}
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                )}

                {/* Price */}
                <div className="flex items-end justify-between">
                    <span className="text-2xl font-bold text-white tracking-tight">
                        {formatPrice(currentPrice)}
                    </span>
                    <span className="text-xs text-white/40 uppercase tracking-wider">
                        USD
                    </span>
                </div>
            </div>
        </div>
    );
}
