import { useEffect, useMemo, useState } from 'react';
import { fetchMarkets, CoinMarket } from '../services/coingecko';

export default function MarketsPage() {
	const [coins, setCoins] = useState<CoinMarket[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [sortKey, setSortKey] = useState<'market_cap' | 'current_price' | 'price_change_percentage_24h'>('market_cap');

	useEffect(() => {
		setLoading(true);
		fetchMarkets('usd', 100)
			.then(setCoins)
			.catch((e) => setError(String(e)))
			.finally(() => setLoading(false));
	}, []);

	const sorted = useMemo(() => {
		return [...coins].sort((a, b) => (b[sortKey] as number) - (a[sortKey] as number));
	}, [coins, sortKey]);

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<h2 className="text-xl font-semibold">Markets</h2>
				<select value={sortKey} onChange={(e) => setSortKey(e.target.value as any)} className="bg-gray-900 border border-gray-800 rounded px-3 py-2">
					<option value="market_cap">Sort by Market Cap</option>
					<option value="current_price">Sort by Price</option>
					<option value="price_change_percentage_24h">Sort by 24h Change</option>
				</select>
			</div>

			{loading && <p className="text-gray-400">Loading...</p>}
			{error && <p className="text-red-400">{error}</p>}

			<div className="overflow-x-auto">
				<table className="min-w-full text-sm">
					<thead>
						<tr className="text-left text-gray-400">
							<th className="py-2 pr-3">Coin</th>
							<th className="py-2 pr-3">Price</th>
							<th className="py-2 pr-3">Market Cap</th>
							<th className="py-2 pr-3">24h</th>
						</tr>
					</thead>
					<tbody>
						{sorted.map((c) => (
							<tr key={c.id} className="border-t border-gray-800">
								<td className="py-3 pr-3 flex items-center gap-2">
									<img src={c.image} alt={c.name} className="h-5 w-5" />
									<span className="font-medium">{c.name}</span>
									<span className="text-gray-400">({c.symbol.toUpperCase()})</span>
								</td>
								<td className="py-3 pr-3">${c.current_price.toLocaleString()}</td>
								<td className="py-3 pr-3">${c.market_cap.toLocaleString()}</td>
								<td className={`py-3 pr-3 ${c.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
									{c.price_change_percentage_24h?.toFixed(2)}%
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
