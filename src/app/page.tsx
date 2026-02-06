import { getCoins, getGlobalData, getCoinHistory } from "@/lib/api";
import { PriceChart } from "@/components/ui/price-chart";
import { ExperienceHero } from "@/components/ui/experience-hero";
import { TrendingUp } from "lucide-react";
import ClientSearch from "@/components/client-search";
import { CoinGrid } from "@/components/coin-grid";

export default async function Home() {
  // Fetch data server-side
  const [coins, globalData, btcHistory] = await Promise.all([
    getCoins(1, 20),
    getGlobalData(),
    getCoinHistory("bitcoin", 7),
  ]);

  const bitcoin = coins.find((c) => c.id === "bitcoin");
  const isPositive = bitcoin ? bitcoin.price_change_percentage_24h >= 0 : true;

  const formatNumber = (num: number) => {
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
    if (num >= 1e9) return `$${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(1)}M`;
    return `$${num.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-[#020202]">
      {/* Hero Section */}
      <ExperienceHero
        marketCap={globalData ? formatNumber(globalData.total_market_cap.usd) : "$2.5T"}
        volume24h={globalData ? formatNumber(globalData.total_volume.usd) : "$120B"}
        btcDominance={globalData ? `${globalData.market_cap_percentage.btc.toFixed(1)}%` : "52%"}
        marketCapChange={globalData?.market_cap_change_percentage_24h_usd || 0}
      />

      {/* Market Section */}
      <section id="market" className="relative z-20 bg-[#020202] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-[#d4af37]" />
              <h2 className="text-2xl font-bold text-white tracking-tight">Pick Your Bag</h2>
            </div>
            <div className="w-full sm:w-64">
              <ClientSearch />
            </div>
          </div>

          {/* Featured Bitcoin Chart */}
          <div className="mb-12">
            <PriceChart
              data={btcHistory}
              coinName="Bitcoin"
              isPositive={isPositive}
            />
          </div>

          {/* Coin Grid with Predictor Modal */}
          <CoinGrid coins={coins} />
        </div>
      </section>

      {/* Subtle Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none bento-mask opacity-5 z-[100]" />
    </div>
  );
}
