import { useEffect, useMemo, useState } from 'react';
import { fetchTrending, searchCoins } from '../services/coingecko';
import { useApp } from '../utils/AppContext';

export default function HomePage() {
	const { favorites, setFavorites } = useApp();
	const [trending, setTrending] = useState<any[]>([]);
	const [query, setQuery] = useState('');
	const [results, setResults] = useState<{ id: string; name: string; symbol: string }[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		setLoading(true);
		fetchTrending()
			.then(setTrending)
			.catch((e) => setError(String(e)))
			.finally(() => setLoading(false));
	}, []);

	useEffect(() => {
		let active = true;
		const timer = setTimeout(() => {
			if (!query) {
				setResults([]);
				return;
			}
			searchCoins(query).then((r) => {
				if (active) setResults(r);
			});
		}, 350);
		return () => {
			active = false;
			clearTimeout(timer);
		};
	}, [query]);

	const recommended = useMemo(() => trending.slice(0, 5), [trending]);

	const toggleFavorite = (id: string) => {
		setFavorites(
			favorites.includes(id)
				? favorites.filter((f) => f !== id)
				: [...favorites, id]
		);
	};

	return (
		<div className="space-y-6">
			<section>
				<h2 className="text-xl font-semibold mb-3">Search Coins</h2>
				<input
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder="Search cryptocurrencies..."
					className="w-full md:w-1/2 bg-gray-900 border border-gray-800 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-purple-600"
				/>
				{results.length > 0 && (
					<ul className="mt-3 grid gap-2 md:max-w-xl">
						{results.slice(0, 8).map((c) => (
							<li key={c.id} className="flex items-center justify-between bg-gray-900 rounded border border-gray-800 px-3 py-2">
								<span className="text-sm">{c.name} <span className="text-gray-400">({c.symbol.toUpperCase()})</span></span>
								<button onClick={() => toggleFavorite(c.id)} className="text-xs px-2 py-1 rounded bg-purple-600 hover:bg-purple-500">
									{favorites.includes(c.id) ? 'Unfavorite' : 'Favorite'}
								</button>
							</li>
						))}
					</ul>
				)}
			</section>

			<section>
				<h2 className="text-xl font-semibold mb-3">Trending</h2>
				{loading && <p className="text-gray-400">Loading...</p>}
				{error && <p className="text-red-400">{error}</p>}
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
					{trending.map((c) => (
						<div key={c.id} className="bg-gray-900 border border-gray-800 rounded p-4 flex items-center gap-3">
							<img src={c.thumb} alt={c.name} className="h-8 w-8" />
							<div className="flex-1">
								<p className="font-medium">{c.name} <span className="text-gray-400">({c.symbol})</span></p>
								<p className="text-xs text-gray-400">Rank #{c.market_cap_rank}</p>
							</div>
							<button onClick={() => toggleFavorite(c.id)} className="text-xs px-2 py-1 rounded bg-purple-600 hover:bg-purple-500">
								{favorites.includes(c.id) ? 'Unfavorite' : 'Favorite'}
							</button>
						</div>
					))}
				</div>
			</section>

			<section>
				<h2 className="text-xl font-semibold mb-3">For You</h2>
				{recommended.length === 0 ? (
					<p className="text-gray-400">No recommendations yet.</p>
				) : (
					<ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
						{recommended.map((c) => (
							<li key={c.id} className="bg-gray-900 border border-gray-800 rounded p-4">
								<p className="font-medium">{c.name}</p>
								<p className="text-sm text-gray-400">Keep an eye on {c.symbol.toUpperCase()} today.</p>
							</li>
						))}
					</ul>
				)}
			</section>
		</div>
	);
}
