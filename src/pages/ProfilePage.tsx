import { useMemo, useState } from 'react';
import { useApp, UserProfile } from '../utils/AppContext';

function getInitials(name: string) {
	const parts = name.trim().split(/\s+/);
	const initials = parts.slice(0, 2).map((p) => p[0]?.toUpperCase()).join('');
	return initials || 'U';
}

function toHandle(name: string) {
	const base = name.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 15);
	return base ? `@${base}` : '@user';
}

export default function ProfilePage() {
	const { user, setUser } = useApp();
	const safeUser: UserProfile = useMemo(() => {
		return user ?? { name: 'Ada Lovelace', email: 'ada@example.com', bio: 'Computing pioneer and crypto enthusiast.' };
	}, [user]);

	const [editing, setEditing] = useState(false);
	const [form, setForm] = useState<UserProfile>(safeUser);

	const handle = useMemo(() => toHandle(safeUser.name), [safeUser.name]);
	const initials = useMemo(() => getInitials(safeUser.name), [safeUser.name]);

	const onSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setUser(form);
		setEditing(false);
	};

	const onCancel = () => {
		setForm(safeUser);
		setEditing(false);
	};

	return (
		<div className="max-w-2xl mx-auto">
			<div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
				{/* Header / Avatar */}
				<div className="h-24 bg-gradient-to-r from-purple-700/40 to-fuchsia-600/30" />
				<div className="px-6 -mt-10">
					<div className="flex items-end gap-4">
						<div className="h-20 w-20 rounded-full bg-purple-700 flex items-center justify-center text-xl font-semibold ring-4 ring-gray-900 select-none">
							{initials}
						</div>
						<div className="pb-1">
							<h1 className="text-xl font-semibold leading-tight">{safeUser.name}</h1>
							<p className="text-sm text-gray-400">{handle}</p>
						</div>
						<div className="ml-auto pb-1">
							{editing ? (
								<div className="flex gap-2">
									<button onClick={onCancel} className="px-3 py-1 rounded-md bg-gray-800 hover:bg-gray-700 text-sm">Cancel</button>
									<button form="profile-edit" type="submit" className="px-3 py-1 rounded-md bg-purple-600 hover:bg-purple-500 text-sm">Save</button>
								</div>
							) : (
								<button onClick={() => setEditing(true)} className="px-3 py-1 rounded-md bg-gray-800 hover:bg-gray-700 text-sm">Edit</button>
							)}
						</div>
					</div>
				</div>

				{/* Content */}
				<div className="px-6 py-6 grid gap-8 md:grid-cols-3">
					{/* About */}
					<section className="md:col-span-2">
						<h2 className="text-base font-medium mb-3">About</h2>
						{editing ? (
							<form id="profile-edit" onSubmit={onSubmit} className="space-y-4">
								<label className="block">
									<span className="block text-sm text-gray-400 mb-1">Display name</span>
									<input
										value={form.name}
										onChange={(e) => setForm({ ...form, name: e.target.value })}
										className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-purple-600"
									/>
								</label>
								<label className="block">
									<span className="block text-sm text-gray-400 mb-1">Bio</span>
									<textarea
										value={form.bio ?? ''}
										onChange={(e) => setForm({ ...form, bio: e.target.value })}
										className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 min-h-[120px] outline-none focus:ring-2 focus:ring-purple-600"
									/>
								</label>
							</form>
						) : (
							<div className="space-y-2">
								<p className="text-sm text-gray-400">Display name</p>
								<p className="font-medium">{safeUser.name}</p>
								<p className="text-sm text-gray-400 mt-4">Bio</p>
								<p className="text-gray-200 whitespace-pre-wrap">{safeUser.bio || 'No bio yet.'}</p>
							</div>
						)}
					</section>

					{/* Connected Accounts */}
					<aside>
						<h2 className="text-base font-medium mb-3">Connected Accounts</h2>
						<ul className="space-y-3">
							<li className="flex items-center justify-between bg-gray-950 border border-gray-800 rounded px-3 py-2">
								<div className="flex items-center gap-2">
									{/* Twitter icon */}
									<svg className="h-5 w-5 text-sky-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
										<path d="M22 5.92c-.77.35-1.6.58-2.47.69a4.28 4.28 0 0 0 1.88-2.36 8.59 8.59 0 0 1-2.72 1.04 4.27 4.27 0 0 0-7.28 3.89A12.11 12.11 0 0 1 3.15 4.6a4.26 4.26 0 0 0 1.32 5.69 4.25 4.25 0 0 1-1.93-.53v.05a4.27 4.27 0 0 0 3.42 4.18 4.28 4.28 0 0 1-1.92.07 4.27 4.27 0 0 0 3.98 2.96A8.56 8.56 0 0 1 2 19.54a12.07 12.07 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2v-.56c.84-.6 1.57-1.35 2.14-2.2z" />
									</svg>
									<span className="text-sm">Twitter</span>
								</div>
								<button className="text-xs px-2 py-1 rounded bg-gray-800 hover:bg-gray-700">Connect</button>
							</li>
							<li className="flex items-center justify-between bg-gray-950 border border-gray-800 rounded px-3 py-2">
								<div className="flex items-center gap-2">
									{/* GitHub icon */}
									<svg className="h-5 w-5 text-gray-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
										<path fillRule="evenodd" d="M12 1.5C6.2 1.5 1.75 5.94 1.75 11.72c0 4.5 2.92 8.3 6.98 9.64.51.1.69-.22.69-.49 0-.24-.01-.87-.01-1.71-2.55.55-3.09-1.23-3.09-1.23-.47-1.19-1.15-1.51-1.15-1.51-.94-.64.07-.63.07-.63 1.04.07 1.58 1.07 1.58 1.07.92 1.57 2.41 1.12 3 .85.09-.66.36-1.11.65-1.37-2.04-.23-4.19-1.02-4.19-4.53 0-1 .36-1.82.95-2.46-.1-.23-.41-1.17.09-2.45 0 0 .77-.25 2.52.94.73-.2 1.51-.3 2.29-.3.78 0 1.56.1 2.29.3 1.75-1.19 2.52-.94 2.52-.94.5 1.28.19 2.22.09 2.45.59.64.95 1.46.95 2.46 0 3.52-2.15 4.3-4.2 4.53.37.32.7.95.7 1.92 0 1.39-.01 2.51-.01 2.85 0 .27.18.59.69.49 4.06-1.34 6.98-5.14 6.98-9.64C22.25 5.94 17.8 1.5 12 1.5Z" clipRule="evenodd" />
									</svg>
									<span className="text-sm">GitHub</span>
								</div>
								<button className="text-xs px-2 py-1 rounded bg-gray-800 hover:bg-gray-700">Connect</button>
							</li>
							<li className="flex items-center justify-between bg-gray-950 border border-gray-800 rounded px-3 py-2">
								<div className="flex items-center gap-2">
									{/* LinkedIn icon */}
									<svg className="h-5 w-5 text-sky-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
										<path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zm7.5 0h3.8v2.1h.1c.5-1 1.8-2.1 3.8-2.1 4.1 0 4.9 2.7 4.9 6.2V24h-4v-6.6c0-1.6 0-3.6-2.2-3.6s-2.6 1.7-2.6 3.5V24h-4V8.5z" />
									</svg>
									<span className="text-sm">LinkedIn</span>
								</div>
								<button className="text-xs px-2 py-1 rounded bg-gray-800 hover:bg-gray-700">Connect</button>
							</li>
						</ul>
					</aside>
				</div>
			</div>
		</div>
	);
}
