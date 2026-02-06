"use client";

import { useState, useEffect, useRef } from "react";
import { X, TrendingUp, TrendingDown, Sparkles } from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import gsap from "gsap";

interface PricePredictorModalProps {
    isOpen: boolean;
    onClose: () => void;
    coin: {
        id: string;
        name: string;
        symbol: string;
        image: string;
        currentPrice: number;
        sparklineData?: number[];
    } | null;
}

export function PricePredictorModal({ isOpen, onClose, coin }: PricePredictorModalProps) {
    const [targetPrice, setTargetPrice] = useState("");
    const [isAnimating, setIsAnimating] = useState(false);
    const [chartData, setChartData] = useState<{ time: string; price: number }[]>([]);
    const [animatedData, setAnimatedData] = useState<{ time: string; price: number }[]>([]);
    const modalRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef({ value: 0 });

    // Initialize chart data from sparkline
    useEffect(() => {
        if (coin?.sparklineData && coin.sparklineData.length > 0) {
            const data = coin.sparklineData.map((price, i) => ({
                time: `${i}h`,
                price,
            }));
            setChartData(data);
            setAnimatedData(data);
            setTargetPrice("");
            setIsAnimating(false);
            progressRef.current.value = 0;
        }
    }, [coin]);

    // Modal animation
    useEffect(() => {
        if (isOpen && modalRef.current) {
            gsap.fromTo(
                modalRef.current,
                { opacity: 0, scale: 0.95, y: 20 },
                { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "power3.out" }
            );
        }
    }, [isOpen]);

    const animateToTarget = () => {
        const target = parseFloat(targetPrice);
        if (isNaN(target) || target <= 0 || !coin) return;

        setIsAnimating(true);
        progressRef.current.value = 0;

        const currentPrice = coin.currentPrice;
        const originalData = [...chartData];
        const dataLength = originalData.length;

        // Create animation target data - price moves towards target
        const generateTargetData = (progress: number) => {
            return originalData.map((point, index) => {
                // Later points move more towards target (creates a nice curve effect)
                const indexFactor = index / (dataLength - 1);
                const moveAmount = progress * indexFactor;
                const newPrice = point.price + (target - currentPrice) * moveAmount;
                return { ...point, price: newPrice };
            });
        };

        // Animate using GSAP
        gsap.to(progressRef.current, {
            value: 1,
            duration: 2.5,
            ease: "power2.inOut",
            onUpdate: () => {
                setAnimatedData(generateTargetData(progressRef.current.value));
            },
            onComplete: () => {
                setIsAnimating(false);
            },
        });
    };

    const resetChart = () => {
        progressRef.current.value = 0;
        gsap.to(progressRef.current, {
            value: 0,
            duration: 0.8,
            ease: "power2.out",
            onUpdate: () => {
                // Animate back to original
                const originalData = chartData;
                const currentData = animatedData;
                const blendedData = originalData.map((orig, i) => ({
                    ...orig,
                    price: currentData[i].price + (orig.price - currentData[i].price) * (1 - progressRef.current.value),
                }));
                setAnimatedData(blendedData);
            },
            onComplete: () => {
                setAnimatedData([...chartData]);
            },
        });
    };

    if (!isOpen || !coin) return null;

    const currentPrice = coin.currentPrice;
    const target = parseFloat(targetPrice);
    const isPositive = !isNaN(target) && target >= currentPrice;
    const percentChange = !isNaN(target) ? ((target - currentPrice) / currentPrice) * 100 : 0;

    const formatPrice = (value: number) => {
        if (value >= 1000) return `$${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
        if (value >= 1) return `$${value.toFixed(2)}`;
        return `$${value.toPrecision(4)}`;
    };

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="glass-panel px-3 py-2 shadow-xl">
                    <p className="text-white font-semibold">{formatPrice(payload[0].value)}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div
                ref={modalRef}
                className="relative w-full max-w-2xl glass-panel p-8"
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                    <X className="w-5 h-5 text-white/60" />
                </button>

                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                    <img
                        src={coin.image}
                        alt={coin.name}
                        className="w-12 h-12 rounded-full ring-2 ring-white/10"
                    />
                    <div>
                        <h2 className="text-2xl font-bold text-white">{coin.name}</h2>
                        <p className="text-white/50 uppercase text-sm tracking-wider">{coin.symbol}</p>
                    </div>
                    <div className="ml-auto text-right">
                        <p className="text-white/50 text-xs uppercase tracking-wider">Current Price</p>
                        <p className="text-xl font-bold text-white">{formatPrice(currentPrice)}</p>
                    </div>
                </div>

                {/* Chart */}
                <div className="h-64 mb-6">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={animatedData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                            <defs>
                                <linearGradient id="predictorGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={isPositive ? "#22c55e" : "#ef4444"} stopOpacity={0.3} />
                                    <stop offset="95%" stopColor={isPositive ? "#22c55e" : "#ef4444"} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey="time"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                            />
                            <YAxis
                                domain={["auto", "auto"]}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                                tickFormatter={formatPrice}
                                width={60}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                type="monotone"
                                dataKey="price"
                                stroke={isPositive ? "#22c55e" : "#ef4444"}
                                strokeWidth={2}
                                fill="url(#predictorGradient)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Target Price Input */}
                <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-end">
                    <div className="flex-1">
                        <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">
                            <Sparkles className="w-3 h-3 inline mr-1" />
                            At what price will your mind be happy sir?
                        </label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">$</span>
                            <input
                                type="number"
                                value={targetPrice}
                                onChange={(e) => setTargetPrice(e.target.value)}
                                placeholder={`e.g. ${(currentPrice * 1.5).toFixed(2)}`}
                                className="w-full glass-panel pl-8 pr-4 py-3 text-white placeholder-white/30 outline-none focus:border-white/30 transition-colors"
                                disabled={isAnimating}
                            />
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={animateToTarget}
                            disabled={!targetPrice || isAnimating}
                            className="px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {isAnimating ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                    Coping...
                                </>
                            ) : (
                                <>
                                    {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                                    Make it so
                                </>
                            )}
                        </button>

                        {animatedData !== chartData && !isAnimating && (
                            <button
                                onClick={resetChart}
                                className="px-4 py-3 border border-white/20 text-white/70 font-medium rounded-xl hover:bg-white/5 transition-colors"
                            >
                                Reset
                            </button>
                        )}
                    </div>
                </div>

                {/* Prediction Result */}
                {targetPrice && !isNaN(target) && (
                    <div className="mt-4 flex items-center gap-3">
                        <div
                            className={`px-3 py-1.5 rounded-full text-sm font-medium ${isPositive ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"
                                }`}
                        >
                            {isPositive ? "+" : ""}{percentChange.toFixed(2)}%
                        </div>
                        <span className="text-white/50 text-sm">
                            {isPositive ? "hopium levels: maximum" : "the cope is strong"}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}
