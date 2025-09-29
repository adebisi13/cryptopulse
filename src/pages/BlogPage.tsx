import { useState } from 'react';
import { useApp } from '../utils/AppContext';

export default function BlogPage() {
	const { posts, createPost } = useApp();
	const [title, setTitle] = useState('');
	const [content, setContent] = useState('');

	const onSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (!title.trim() || !content.trim()) return;
		createPost(title.trim(), content.trim());
		setTitle('');
		setContent('');
	};

	return (
		<div className="grid gap-6 md:grid-cols-2">
			<section>
				<h2 className="text-xl font-semibold mb-3">Create Post</h2>
				<form onSubmit={onSubmit} className="space-y-3">
					<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full bg-gray-900 border border-gray-800 rounded px-3 py-2" />
					<textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your post..." className="w-full bg-gray-900 border border-gray-800 rounded px-3 py-2 min-h-[140px]" />
					<button type="submit" className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-500">Publish</button>
				</form>
			</section>
			<section>
				<h2 className="text-xl font-semibold mb-3">Posts</h2>
				<ul className="space-y-3">
					{posts.map((p) => (
						<li key={p.id} className="bg-gray-900 border border-gray-800 rounded p-4">
							<h3 className="font-medium">{p.title}</h3>
							<p className="text-sm text-gray-300 whitespace-pre-wrap">{p.content}</p>
							<p className="text-xs text-gray-500 mt-2">{new Date(p.createdAt).toLocaleString()}</p>
						</li>
					))}
					{posts.length === 0 && <p className="text-gray-400">No posts yet.</p>}
				</ul>
			</section>
		</div>
	);
}
