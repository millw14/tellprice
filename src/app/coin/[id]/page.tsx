import { getCoinDetail, getCoinHistory } from "@/lib/api";
import { Header } from "@/components/layout/header";
import { PriceChart } from "@/components/ui/price-chart";
import {
    ArrowLeft,
    TrendingUp,
    TrendingDown,
    DollarSign,
    BarChart3,
    Activity,
    ArrowUpRight,
    ArrowDownRight,
    Coins,
    Globe
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface CoinPageProps {
    params: Promise<{ id: string }>;
}

export default async function CoinPage({ params }: CoinPageProps) {
    const { id } = await params;

    const [coinDetail, priceHistory] = await Promise.all([
        getCoinDetail(id),
        getCoinHistory(id, 7),
    ]);

    if (!coinDetail) {
        notFound();
    }

    const { market_data } = coinDetail;
    const isPositive = market_data.price_change_percentage_24h >= 0;

    const formatPrice = (price: number) => {
        if (price >= 1000) {
            return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        } else if (price >= 1) {
            return `$${price.toFixed(2)}`;
        } else {
            return `$${price.toPrecision(4)}`;
        }
    };

    const formatLargeNumber = (num: number) => {
        if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
        if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
        if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
        return `$${num.toLocaleString()}`;
    };

    const stats = [
        {
            label: "Market Cap",
            value: formatLargeNumber(market_data.market_cap.usd),
            icon: BarChart3,
            color: "text-blue-400",
            bgColor: "bg-blue-500/10",
        },
        {
            label: "24h Volume",
            value: formatLargeNumber(market_data.total_volume.usd),
            icon: Activity,
            color: "text-emerald-400",
            bgColor: "bg-emerald-500/10",
        },
        {
            label: "24h High",
            value: formatPrice(market_data.high_24h.usd),
            icon: ArrowUpRight,
            color: "text-green-400",
            bgColor: "bg-green-500/10",
        },
        {
            label: "24h Low",
            value: formatPrice(market_data.low_24h.usd),
            icon: ArrowDownRight,
            color: "text-red-400",
            bgColor: "bg-red-500/10",
        },
        {
            label: "Circulating Supply",
            value: `${market_data.circulating_supply.toLocaleString()} ${coinDetail.symbol.toUpperCase()}`,
            icon: Coins,
            color: "text-purple-400",
            bgColor: "bg-purple-500/10",
        },
        {
            label: "All-Time High",
            value: formatPrice(market_data.ath.usd),
            icon: TrendingUp,
            color: "text-[#d4af37]",
            bgColor: "bg-[#d4af37]/10",
        },
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0a]">
            <Header />

            <main className="pt-24 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Back Button */}
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Market
                    </Link>

                    {/* Coin Header */}
                    <div className="flex flex-col md:flex-row md:items-center gap-6 mb-10">
                        <img
                            src={coinDetail.image.large}
                            alt={coinDetail.name}
                            className="w-20 h-20 rounded-2xl ring-4 ring-white/10"
                        />
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                <h1 className="text-3xl md:text-4xl font-bold text-white">
                                    {coinDetail.name}
                                </h1>
                                <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-white/70 uppercase">
                                    {coinDetail.symbol}
                                </span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-3xl md:text-4xl font-bold text-white">
                                    {formatPrice(market_data.current_price.usd)}
                                </span>
                                <div
                                    className={`flex items-center gap-1 px-3 py-1.5 rounded-full ${isPositive
                                            ? "bg-emerald-500/20 text-emerald-400"
                                            : "bg-red-500/20 text-red-400"
                                        }`}
                                >
                                    {isPositive ? (
                                        <TrendingUp className="w-4 h-4" />
                                    ) : (
                                        <TrendingDown className="w-4 h-4" />
                                    )}
                                    <span className="font-medium">
                                        {Math.abs(market_data.price_change_percentage_24h).toFixed(2)}%
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Chart */}
                    <div className="mb-10">
                        <PriceChart
                            data={priceHistory}
                            coinName={coinDetail.name}
                            isPositive={isPositive}
                        />
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 border border-white/10 rounded-xl p-5"
                            >
                                <div className="flex items-center gap-2 mb-3">
                                    <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                                        <stat.icon className={`w-4 h-4 ${stat.color}`} />
                                    </div>
                                    <span className="text-xs text-white/50 uppercase tracking-wider">
                                        {stat.label}
                                    </span>
                                </div>
                                <p className="text-lg font-semibold text-white truncate">
                                    {stat.value}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Price Changes */}
                    <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 border border-white/10 rounded-xl p-6 mb-10">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Globe className="w-5 h-5 text-[#d4af37]" />
                            Price Changes
                        </h3>
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { label: "24h", value: market_data.price_change_percentage_24h },
                                { label: "7d", value: market_data.price_change_percentage_7d },
                                { label: "30d", value: market_data.price_change_percentage_30d },
                            ].map((item) => (
                                <div key={item.label} className="text-center">
                                    <p className="text-xs text-white/50 uppercase tracking-wider mb-1">
                                        {item.label}
                                    </p>
                                    <p
                                        className={`text-xl font-bold ${item.value >= 0 ? "text-emerald-400" : "text-red-400"
                                            }`}
                                    >
                                        {item.value >= 0 ? "+" : ""}
                                        {item.value.toFixed(2)}%
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    {coinDetail.description.en && (
                        <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 border border-white/10 rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">
                                About {coinDetail.name}
                            </h3>
                            <div
                                className="text-white/70 text-sm leading-relaxed prose prose-invert prose-sm max-w-none"
                                dangerouslySetInnerHTML={{
                                    __html: coinDetail.description.en.split(". ").slice(0, 5).join(". ") + ".",
                                }}
                            />
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
