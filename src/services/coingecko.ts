export type CoinMarket = {
	id: string;
	symbol: string;
	name: string;
	image: string;
	current_price: number;
	market_cap: number;
	price_change_percentage_24h: number;
};

const BASE = 'https://api.coingecko.com/api/v3';

export async function fetchTrending(): Promise<{ id: string; coin_id: number; name: string; symbol: string; market_cap_rank: number; thumb: string; small: string; }[]> {
	const res = await fetch(`${BASE}/search/trending`);
	if (!res.ok) throw new Error('Failed to fetch trending');
	const json = await res.json();
	return json.coins?.map((c: any) => ({
		id: c.item.id,
		coin_id: c.item.coin_id,
		name: c.item.name,
		symbol: c.item.symbol,
		market_cap_rank: c.item.market_cap_rank,
		thumb: c.item.thumb,
		small: c.item.small,
	})) ?? [];
}

export async function fetchMarkets(vsCurrency: string = 'usd', perPage: number = 50): Promise<CoinMarket[]> {
	const url = new URL(`${BASE}/coins/markets`);
	url.searchParams.set('vs_currency', vsCurrency);
	url.searchParams.set('order', 'market_cap_desc');
	url.searchParams.set('per_page', String(perPage));
	url.searchParams.set('page', '1');
	url.searchParams.set('sparkline', 'false');
	url.searchParams.set('price_change_percentage', '24h');
	const res = await fetch(url);
	if (!res.ok) throw new Error('Failed to fetch markets');
	return res.json();
}

export async function searchCoins(query: string): Promise<{ id: string; name: string; symbol: string; }[]> {
	if (!query) return [];
	const res = await fetch(`${BASE}/search?query=${encodeURIComponent(query)}`);
	if (!res.ok) throw new Error('Failed to search coins');
	const json = await res.json();
	return json.coins?.map((c: any) => ({ id: c.id, name: c.name, symbol: c.symbol })) ?? [];
}
