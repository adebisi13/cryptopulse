import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type UserProfile = {
	name: string;
	email: string;
	bio?: string;
};

export type BlogPost = {
	id: string;
	title: string;
	content: string;
	createdAt: string;
};

type AppState = {
	user: UserProfile;
	setUser: (u: UserProfile) => void;
	favorites: string[]; // coin ids
	setFavorites: (ids: string[]) => void;
	posts: BlogPost[];
	createPost: (title: string, content: string) => void;
};

const defaultUser: UserProfile = {
	name: 'Satoshi',
	email: 'satoshi@example.com',
	bio: 'Crypto enthusiast',
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<UserProfile>(() => {
		const saved = localStorage.getItem('cp_user');
		return saved ? JSON.parse(saved) : defaultUser;
	});
	const [favorites, setFavorites] = useState<string[]>(() => {
		const saved = localStorage.getItem('cp_favorites');
		return saved ? JSON.parse(saved) : [];
	});
	const [posts, setPosts] = useState<BlogPost[]>(() => {
		const saved = localStorage.getItem('cp_posts');
		return saved ? JSON.parse(saved) : [];
	});

	useEffect(() => {
		localStorage.setItem('cp_user', JSON.stringify(user));
	}, [user]);

	useEffect(() => {
		localStorage.setItem('cp_favorites', JSON.stringify(favorites));
	}, [favorites]);

	useEffect(() => {
		localStorage.setItem('cp_posts', JSON.stringify(posts));
	}, [posts]);

	const createPost = (title: string, content: string) => {
		const newPost: BlogPost = {
			id: crypto.randomUUID(),
			title,
			content,
			createdAt: new Date().toISOString(),
		};
		setPosts((prev) => [newPost, ...prev]);
	};

	const value = useMemo<AppState>(() => ({
		user,
		setUser,
		favorites,
		setFavorites,
		posts,
		createPost,
	}), [user, favorites, posts]);

	return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
	const ctx = useContext(AppContext);
	if (!ctx) throw new Error('useApp must be used within AppProvider');
	return ctx;
}
