"use client";

import { useState } from "react";
import { CoinCard } from "@/components/ui/coin-card";
import { PricePredictorModal } from "@/components/ui/price-predictor-modal";
import Link from "next/link";

interface Coin {
    id: string;
    name: string;
    symbol: string;
    image: string;
    current_price: number;
    price_change_percentage_24h: number;
    sparkline_in_7d?: { price: number[] };
}

interface CoinGridProps {
    coins: Coin[];
}

export function CoinGrid({ coins }: CoinGridProps) {
    const [selectedCoin, setSelectedCoin] = useState<{
        id: string;
        name: string;
        symbol: string;
        image: string;
        currentPrice: number;
        sparklineData?: number[];
    } | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleCoinClick = (coin: Coin) => {
        setSelectedCoin({
            id: coin.id,
            name: coin.name,
            symbol: coin.symbol,
            image: coin.image,
            currentPrice: coin.current_price,
            sparklineData: coin.sparkline_in_7d?.price,
        });
        setIsModalOpen(true);
    };

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {coins.map((coin) => (
                    <div key={coin.id} onClick={() => handleCoinClick(coin)}>
                        <CoinCard
                            id={coin.id}
                            name={coin.name}
                            symbol={coin.symbol}
                            image={coin.image}
                            currentPrice={coin.current_price}
                            priceChangePercentage24h={coin.price_change_percentage_24h}
                            sparklineData={coin.sparkline_in_7d?.price.slice(-24)}
                        />
                    </div>
                ))}
            </div>

            <PricePredictorModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                coin={selectedCoin}
            />
        </>
    );
}
