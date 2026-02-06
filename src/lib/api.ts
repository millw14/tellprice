// CoinGecko API Client
// Free API - no key required (rate limit ~30 calls/min)

const BASE_URL = "https://api.coingecko.com/api/v3";

export interface Coin {
    id: string;
    symbol: string;
    name: string;
    image: string;
    current_price: number;
    market_cap: number;
    market_cap_rank: number;
    price_change_percentage_24h: number;
    sparkline_in_7d?: {
        price: number[];
    };
}

export interface GlobalData {
    total_market_cap: { usd: number };
    total_volume: { usd: number };
    market_cap_percentage: { btc: number };
    market_cap_change_percentage_24h_usd: number;
}

export interface CoinDetail {
    id: string;
    symbol: string;
    name: string;
    image: { large: string };
    market_data: {
        current_price: { usd: number };
        price_change_percentage_24h: number;
        price_change_percentage_7d: number;
        price_change_percentage_30d: number;
        market_cap: { usd: number };
        total_volume: { usd: number };
        high_24h: { usd: number };
        low_24h: { usd: number };
        circulating_supply: number;
        total_supply: number;
        ath: { usd: number };
        atl: { usd: number };
    };
    description: { en: string };
}

export interface PriceHistory {
    prices: [number, number][];
}

// Fetch top coins by market cap
export async function getCoins(
    page: number = 1,
    perPage: number = 50
): Promise<Coin[]> {
    try {
        const response = await fetch(
            `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=true&price_change_percentage=24h`,
            { next: { revalidate: 60 } } // Cache for 60 seconds
        );

        if (!response.ok) {
            throw new Error("Failed to fetch coins");
        }

        return response.json();
    } catch (error) {
        console.error("Error fetching coins:", error);
        return [];
    }
}

// Fetch global market data
export async function getGlobalData(): Promise<GlobalData | null> {
    try {
        const response = await fetch(`${BASE_URL}/global`, {
            next: { revalidate: 60 },
        });

        if (!response.ok) {
            throw new Error("Failed to fetch global data");
        }

        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error("Error fetching global data:", error);
        return null;
    }
}

// Fetch coin details
export async function getCoinDetail(id: string): Promise<CoinDetail | null> {
    try {
        const response = await fetch(
            `${BASE_URL}/coins/${id}?localization=false&tickers=false&community_data=false&developer_data=false`,
            { next: { revalidate: 60 } }
        );

        if (!response.ok) {
            throw new Error("Failed to fetch coin detail");
        }

        return response.json();
    } catch (error) {
        console.error("Error fetching coin detail:", error);
        return null;
    }
}

// Fetch price history for charts
export async function getCoinHistory(
    id: string,
    days: number = 7
): Promise<{ time: string; price: number }[]> {
    try {
        const response = await fetch(
            `${BASE_URL}/coins/${id}/market_chart?vs_currency=usd&days=${days}`,
            { next: { revalidate: 300 } } // Cache for 5 minutes
        );

        if (!response.ok) {
            throw new Error("Failed to fetch price history");
        }

        const data: PriceHistory = await response.json();

        // Transform data for charts
        return data.prices.map(([timestamp, price]) => ({
            time: new Date(timestamp).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                hour: days <= 1 ? "numeric" : undefined,
            }),
            price,
        }));
    } catch (error) {
        console.error("Error fetching price history:", error);
        return [];
    }
}

// Search for coins
export async function searchCoins(query: string): Promise<
    {
        id: string;
        name: string;
        symbol: string;
        thumb: string;
        market_cap_rank: number;
    }[]
> {
    if (!query.trim()) return [];

    try {
        const response = await fetch(`${BASE_URL}/search?query=${encodeURIComponent(query)}`);

        if (!response.ok) {
            throw new Error("Failed to search coins");
        }

        const data = await response.json();
        return data.coins.slice(0, 10); // Return top 10 results
    } catch (error) {
        console.error("Error searching coins:", error);
        return [];
    }
}
