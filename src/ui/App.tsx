import { Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from '../utils/AppContext';
import Navbar from './components/Navbar';
import HomePage from '../pages/HomePage';
import MarketsPage from '../pages/MarketsPage';
import ProfilePage from '../pages/ProfilePage';
import BlogPage from '../pages/BlogPage';

export default function App() {
	return (
		<AppProvider>
			<div className="min-h-screen flex flex-col">
				<Navbar />
				<main className="flex-1 container-responsive py-6">
					<Routes>
						<Route path="/" element={<HomePage />} />
						<Route path="/markets" element={<MarketsPage />} />
						<Route path="/profile" element={<ProfilePage />} />
						<Route path="/blog" element={<BlogPage />} />
						<Route path="*" element={<Navigate to="/" replace />} />
					</Routes>
				</main>
			</div>
		</AppProvider>
	);
}
