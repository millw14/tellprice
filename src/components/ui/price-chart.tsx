"use client";

import { useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Area,
    AreaChart,
} from "recharts";

interface PriceChartProps {
    data: { time: string; price: number }[];
    coinName?: string;
    isPositive?: boolean;
}

const timeRanges = ["1H", "24H", "7D", "30D", "1Y"] as const;
type TimeRange = (typeof timeRanges)[number];

export function PriceChart({ data, coinName = "Price", isPositive = true }: PriceChartProps) {
    const [activeRange, setActiveRange] = useState<TimeRange>("24H");

    const formatPrice = (value: number) => {
        if (value >= 1000) {
            return `$${value.toLocaleString()}`;
        } else if (value >= 1) {
            return `$${value.toFixed(2)}`;
        } else {
            return `$${value.toPrecision(4)}`;
        }
    };

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="glass-panel px-3 py-2 shadow-xl">
                    <p className="text-white font-semibold">{formatPrice(payload[0].value)}</p>
                    <p className="text-xs text-white/50">{payload[0].payload.time}</p>
                </div>
            );
        }
        return null;
    };

    const gradientId = `priceGradient-${isPositive ? "positive" : "negative"}`;

    return (
        <div className="glass-panel p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">{coinName} Price Chart</h3>

                {/* Time Range Selector */}
                <div className="flex gap-1 bg-white/5 rounded-lg p-1">
                    {timeRanges.map((range) => (
                        <button
                            key={range}
                            onClick={() => setActiveRange(range)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${activeRange === range
                                ? "bg-[#d4af37] text-black"
                                : "text-white/60 hover:text-white hover:bg-white/5"
                                }`}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            {/* Chart */}
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                        <defs>
                            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                <stop
                                    offset="5%"
                                    stopColor={isPositive ? "#22c55e" : "#ef4444"}
                                    stopOpacity={0.3}
                                />
                                <stop
                                    offset="95%"
                                    stopColor={isPositive ? "#22c55e" : "#ef4444"}
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>
                        <XAxis
                            dataKey="time"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }}
                            dy={10}
                        />
                        <YAxis
                            domain={["auto", "auto"]}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }}
                            tickFormatter={formatPrice}
                            width={70}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                            type="monotone"
                            dataKey="price"
                            stroke={isPositive ? "#22c55e" : "#ef4444"}
                            strokeWidth={2}
                            fill={`url(#${gradientId})`}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
